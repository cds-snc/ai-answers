import { SettingsService } from './SettingsService.js';
import GCNotifyService from './GCNotifyService.js';
import ServerLoggingService from './ServerLoggingService.js';
import { parseRecipients } from './parseRecipients.js';
import {
  testAzureOpenAI,
  testDocumentDB,
  testSearchProviders,
} from './ConnectivityService.js';

/*
 * System health strategy (plain-language version: docs/architecture/system-health-monitor.md):
 * - Normally, check every dependency on the slow interval to limit health-check traffic.
 * - A failed check switches to the fast interval to confirm it. A passing check clears that
 *   dependency's failures, so fast checking stops as soon as everything passes again.
 * - When one dependency fails `threshold` checks in a row inside the failure window, an
 *   incident opens. With auto-disable on, the site is set unavailable and the outage template
 *   is sent; with it off, the site stays up and the error template is sent. One email per
 *   incident, never one per failing check.
 * - During an incident, checks run on the fast interval for OUTAGE_FAST_CHECK_MS, then on the
 *   normal interval. After RECOVERY_PASSES cycles in a
 *   row where every enabled check passes, the incident closes: the site is set back to
 *   available (only if the monitor disabled it) and a "recovered" email goes out on the error
 *   template.
 * - Which outage the monitor caused is kept in memory. If the server restarts during an
 *   outage, or a person changes siteStatus, a person decides when the site comes back.
 */
const DEFAULT_THRESHOLD = 5;
const DEFAULT_WINDOW_MINUTES = 5;
const DEFAULT_INTERVAL_MINUTES = 30;
const DEFAULT_FAST_INTERVAL_SECONDS = 30;
const MS_PER_MINUTE = 60_000;
const DEFAULT_WINDOW_MS = DEFAULT_WINDOW_MINUTES * MS_PER_MINUTE;
const DEFAULT_INTERVAL_MS = DEFAULT_INTERVAL_MINUTES * MS_PER_MINUTE;
const RECOVERY_PASSES = 2;
// Check on the fast interval for this long after an outage starts, then on the normal
// interval. Short outages recover within minutes; a long one doesn't use up the
// Canada.ca daily search limit (every search check is a real search).
const OUTAGE_FAST_CHECK_MS = 30 * MS_PER_MINUTE;
const SITE_STATUS_KEY = 'siteStatus';
const AVAILABLE_STATUS = 'available';
const UNAVAILABLE_STATUS = 'unavailable';
// Sent as ((status)) to the error template, which serves both kinds of email.
const EMAIL_STATUS = { ERROR: 'error', RECOVERED: 'recovered' };

const HEALTH_SETTING_KEYS = {
  enabled: 'systemHealth.enabled',
  databaseEnabled: 'systemHealth.checks.database.enabled',
  searchEnabled: 'systemHealth.checks.search.enabled',
  llmEnabled: 'systemHealth.checks.llm.enabled',
  autoDisableOnError: 'systemHealth.autoDisableOnError',
  failureThreshold: 'systemHealth.failureThreshold',
  failureWindowMinutes: 'systemHealth.failureWindowMinutes',
  intervalMinutes: 'systemHealth.intervalMinutes',
  fastIntervalSeconds: 'systemHealth.fastIntervalSeconds',
  alertRecipients: 'systemHealth.alertRecipients',
  alertTemplateId: 'systemHealth.alertTemplateId',
  errorTemplateId: 'systemHealth.errorTemplateId',
};

const CATEGORY = {
  DATABASE: 'database',
  SEARCH: 'search',
  LLM: 'llm',
};

const CONNECTION_CODES = new Set([
  'ECONNRESET',
  'ECONNREFUSED',
  'ETIMEDOUT',
  'ENOTFOUND',
  'EAI_AGAIN',
  'ECONNABORTED',
  'UND_ERR_CONNECT_TIMEOUT',
  'UND_ERR_HEADERS_TIMEOUT',
  'UND_ERR_BODY_TIMEOUT',
]);

function toLower(value) {
  return String(value || '').toLowerCase();
}

function getErrorStatus(error) {
  return error?.status || error?.statusCode || error?.response?.status || error?.response?.statusCode || null;
}

function isConnectionFailure(error) {
  const code = String(error?.code || error?.cause?.code || error?.errno || '').toUpperCase();
  if (CONNECTION_CODES.has(code)) return true;

  const status = getErrorStatus(error);
  if (status === 408 || status === 429 || status >= 500) return true;

  const text = `${error?.name || ''} ${error?.message || ''} ${error?.cause?.message || ''}`;
  return /timeout|timed out|network|connection|connect|socket hang up|service unavailable|temporarily unavailable|failed after retries/i.test(text);
}

function classifySystemFailure(error) {
  if (!error || error.blockType) return null;
  if (!isConnectionFailure(error)) return null;

  const text = toLower(`${error.name || ''} ${error.message || ''} ${error.stack || ''}`);
  if (/mongo|mongoose|documentdb|database|dbconnect|server selection/.test(text)) {
    return CATEGORY.DATABASE;
  }
  if (/search|google|coveo|canada\.ca/.test(text)) {
    return CATEGORY.SEARCH;
  }
  if (/openai|azure|llm|agent|model|chat invoke|failed after retries/.test(text)) {
    return CATEGORY.LLM;
  }
  return null;
}

function parsePositiveInteger(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function getRuntimeEnvironment() {
  return process.env.NODE_ENV || process.env.APP_ENV || process.env.RUNTIME_ENV || 'unknown';
}

function isDevelopmentEnvironment() {
  return [process.env.NODE_ENV, process.env.APP_ENV, process.env.RUNTIME_ENV]
    .some((value) => String(value || '').trim().toLowerCase() === 'development');
}

class SystemHealthMonitor {
  constructor({
    threshold = parsePositiveInteger(process.env.SYSTEM_HEALTH_FAILURE_THRESHOLD, DEFAULT_THRESHOLD),
    windowMs = parsePositiveInteger(process.env.SYSTEM_HEALTH_FAILURE_WINDOW_MS, DEFAULT_WINDOW_MS),
    intervalMs = parsePositiveInteger(process.env.SYSTEM_HEALTH_INTERVAL_MS, DEFAULT_INTERVAL_MS),
    settingsService = SettingsService,
    notifyService = GCNotifyService,
    loggingService = ServerLoggingService,
    dependencyChecks = {
      [CATEGORY.DATABASE]: testDocumentDB,
      [CATEGORY.SEARCH]: testSearchProviders,
      [CATEGORY.LLM]: testAzureOpenAI,
    },
  } = {}) {
    this.defaultThreshold = threshold;
    this.defaultWindowMs = windowMs;
    this.defaultIntervalMs = intervalMs;
    this.settingsService = settingsService;
    this.notifyService = notifyService;
    this.loggingService = loggingService;
    this.dependencyChecks = dependencyChecks;
    this.failures = new Map();
    this.timer = null;
    // { category, siteDisabledByMonitor, passingCycles } while an outage is open.
    this.incident = null;
    this.confirmingOutageActive = false;
    this.isRunningCycle = false;
    this.stopped = false;
  }

  readSetting(key, fallback = null) {
    try {
      if (typeof this.settingsService?.get === 'function') {
        const value = this.settingsService.get(key);
        return value ?? fallback;
      }
      if (this.settingsService?.cache && Object.prototype.hasOwnProperty.call(this.settingsService.cache, key)) {
        return this.settingsService.cache[key];
      }
    } catch (_error) {
      // Best effort: use fallback when the settings cache is unavailable.
    }
    return fallback;
  }

  toBoolean(value, fallback = true) {
    if (typeof this.settingsService?.toBoolean === 'function') {
      return this.settingsService.toBoolean(value, fallback);
    }
    if (value === undefined || value === null || value === '') return fallback;
    const normalized = String(value).trim().toLowerCase();
    if (['true', '1', 'yes', 'on'].includes(normalized)) return true;
    if (['false', '0', 'no', 'off'].includes(normalized)) return false;
    return fallback;
  }

  getHealthConfig() {
    const failureWindowMinutes = parsePositiveInteger(
      this.readSetting(HEALTH_SETTING_KEYS.failureWindowMinutes, DEFAULT_WINDOW_MINUTES),
      DEFAULT_WINDOW_MINUTES
    );
    const intervalMinutes = parsePositiveInteger(
      this.readSetting(HEALTH_SETTING_KEYS.intervalMinutes, DEFAULT_INTERVAL_MINUTES),
      DEFAULT_INTERVAL_MINUTES
    );
    const fastIntervalSeconds = parsePositiveInteger(
      this.readSetting(HEALTH_SETTING_KEYS.fastIntervalSeconds, DEFAULT_FAST_INTERVAL_SECONDS),
      DEFAULT_FAST_INTERVAL_SECONDS
    );
    const threshold = parsePositiveInteger(
      this.readSetting(HEALTH_SETTING_KEYS.failureThreshold, this.defaultThreshold),
      this.defaultThreshold
    );

    const fastIntervalMs = fastIntervalSeconds * 1000;

    return {
      enabled: this.toBoolean(this.readSetting(HEALTH_SETTING_KEYS.enabled, 'false'), false),
      threshold,
      windowMinutes: failureWindowMinutes,
      // Never shorter than a full run of threshold fast checks, or failures would age out
      // before the count could reach the threshold and no outage would ever be detected.
      windowMs: Math.max(failureWindowMinutes * MS_PER_MINUTE, threshold * fastIntervalMs),
      intervalMinutes,
      intervalMs: intervalMinutes * MS_PER_MINUTE,
      fastIntervalSeconds,
      fastIntervalMs,
      checks: {
        [CATEGORY.DATABASE]: this.toBoolean(this.readSetting(HEALTH_SETTING_KEYS.databaseEnabled, 'true'), true),
        [CATEGORY.SEARCH]: this.toBoolean(this.readSetting(HEALTH_SETTING_KEYS.searchEnabled, 'true'), true),
        [CATEGORY.LLM]: this.toBoolean(this.readSetting(HEALTH_SETTING_KEYS.llmEnabled, 'true'), true),
      },
      autoDisableOnError: this.toBoolean(this.readSetting(HEALTH_SETTING_KEYS.autoDisableOnError, 'true'), true),
      alertRecipients: parseRecipients(this.readSetting(HEALTH_SETTING_KEYS.alertRecipients, '')),
      alertTemplateId: String(this.readSetting(HEALTH_SETTING_KEYS.alertTemplateId, '') || '').trim(),
      errorTemplateId: String(this.readSetting(HEALTH_SETTING_KEYS.errorTemplateId, '') || '').trim(),
    };
  }

  prune(entries, now = Date.now(), windowMs = this.defaultWindowMs) {
    const cutoff = now - windowMs;
    return entries.filter((entry) => entry.at >= cutoff);
  }

  getFailureCount(category, now = Date.now(), windowMs = this.defaultWindowMs) {
    const entries = this.prune(this.failures.get(category) || [], now, windowMs);
    this.failures.set(category, entries);
    return entries.length;
  }

  getFailureWindowState(category, now = Date.now(), windowMs = this.defaultWindowMs) {
    const entries = this.prune(this.failures.get(category) || [], now, windowMs);
    this.failures.set(category, entries);

    const agesSeconds = entries.map((entry) => Math.max(0, Math.round((now - entry.at) / 1000)));
    const oldestFailureAgeSeconds = agesSeconds.length ? Math.max(...agesSeconds) : null;
    const newestFailureAgeSeconds = agesSeconds.length ? Math.min(...agesSeconds) : null;
    const windowSeconds = Math.round(windowMs / 1000);

    return {
      count: entries.length,
      oldestFailureAgeSeconds,
      newestFailureAgeSeconds,
      failureWindowRemainingSeconds: oldestFailureAgeSeconds === null
        ? null
        : Math.max(0, windowSeconds - oldestFailureAgeSeconds),
    };
  }

  recordFailure(category, details = {}, windowMs = this.defaultWindowMs) {
    if (!category) return null;

    const now = details.now || Date.now();
    const entries = this.failures.get(category) || [];
    entries.push({
      at: now,
      message: details.message || '',
      workflow: details.workflow || null,
      chatId: details.chatId || null,
      source: details.source || 'probe',
    });
    this.failures.set(category, this.prune(entries, now, windowMs));
    return category;
  }

  async runCycle(now = Date.now()) {
    const config = this.getHealthConfig();
    if (!config.enabled) {
      return { statusChanged: false, skipped: true, reason: 'disabled' };
    }

    const siteStatus = String(this.readSetting(SITE_STATUS_KEY, AVAILABLE_STATUS));
    // A person turned the site back on during an outage the monitor caused: their decision.
    // Count from zero, so the site only goes down again after a new run of failures.
    if (this.incident?.siteDisabledByMonitor && siteStatus !== UNAVAILABLE_STATUS) {
      this.incident = null;
      this.failures.clear();
    }
    // An outage the monitor didn't act on (auto-disable was off, or the site was already
    // unavailable) must not stop auto-disable once it is on and the site is up again.
    if (this.incident && !this.incident.siteDisabledByMonitor
      && config.autoDisableOnError && siteStatus !== UNAVAILABLE_STATUS) {
      this.incident = null;
    }

    const checkResults = new Map();
    for (const category of Object.values(CATEGORY)) {
      if (!config.checks[category]) continue;
      const failure = await this.checkCategory(category);
      checkResults.set(category, failure);
      if (failure) {
        this.recordFailure(category, {
          now,
          message: failure.message || `${category} connectivity failure`,
          source: 'probe',
        }, config.windowMs);
      } else {
        // A passing check ends the confirmation: only failures in a row count.
        this.failures.delete(category);
      }
    }

    const failureWindowStates = new Map();
    const activeFailureCategories = [];
    for (const category of Object.values(CATEGORY)) {
      if (!config.checks[category]) continue;
      const failureWindowState = this.getFailureWindowState(category, now, config.windowMs);
      failureWindowStates.set(category, failureWindowState);
      if (failureWindowState.count > 0) {
        activeFailureCategories.push(category);
      }
    }
    this.confirmingOutageActive = activeFailureCategories.length > 0;
    this.logDevelopmentCheckStates(checkResults, failureWindowStates, activeFailureCategories, config, now);

    if (this.incident) {
      return this.advanceIncident(activeFailureCategories.length === 0, config);
    }

    for (const category of activeFailureCategories) {
      const { count } = failureWindowStates.get(category);
      if (count < config.threshold) continue;

      if (config.autoDisableOnError && siteStatus !== UNAVAILABLE_STATUS) {
        await this.markUnavailable(category, count, config, now);
        return { statusChanged: true, category, count };
      }

      // Auto-disable is off, or a person already set the site unavailable.
      this.incident = { category, siteDisabledByMonitor: false, passingCycles: 0, openedAt: now };
      await this.sendErrorEmail(category, count, this.getLatestFailure(category), config);
      await this.loggingService.error('System health monitor detected failure without disabling site', 'system', {
        category,
        count,
        windowMs: config.windowMs,
      });
      return { statusChanged: false };
    }
    return { statusChanged: false };
  }

  async advanceIncident(allChecksPassed, config) {
    if (!allChecksPassed) {
      this.incident.passingCycles = 0;
      return { statusChanged: false };
    }

    this.incident.passingCycles += 1;
    if (this.incident.passingCycles < RECOVERY_PASSES) {
      return { statusChanged: false };
    }

    const { category, siteDisabledByMonitor } = this.incident;
    this.incident = null;
    if (siteDisabledByMonitor) {
      await this.markAvailable(category);
    }
    await this.sendRecoveredEmail(category, siteDisabledByMonitor, config);
    return { statusChanged: siteDisabledByMonitor, recovered: true, category };
  }

  getNextRunDelay(config = this.getHealthConfig(), now = Date.now()) {
    const baseDelay = Number.isFinite(config.intervalMs) && config.intervalMs > 0
      ? config.intervalMs
      : this.defaultIntervalMs;
    const inEarlyOutage = this.incident && now - this.incident.openedAt < OUTAGE_FAST_CHECK_MS;
    // Once an outage is open, only its age decides: failing checks don't keep it on fast.
    const useFast = this.incident ? inEarlyOutage : this.confirmingOutageActive;
    return useFast && Number.isFinite(config.fastIntervalMs) && config.fastIntervalMs > 0
      ? config.fastIntervalMs
      : baseDelay;
  }

  async evaluate(now = Date.now()) {
    return this.runCycle(now);
  }

  logDevelopmentCheckStates(
    checkResults,
    failureWindowStates,
    activeFailureCategories,
    config,
    now = Date.now()
  ) {
    if (!isDevelopmentEnvironment()) return;

    for (const [category, failure] of checkResults) {
      this.logDevelopmentCheckState(
        category,
        failure,
        failureWindowStates.get(category),
        activeFailureCategories,
        config,
        now
      );
    }
  }

  logDevelopmentCheckState(
    category,
    failure,
    failureWindowState,
    activeFailureCategories,
    config,
    now = Date.now()
  ) {
    const siteStatus = String(this.readSetting(SITE_STATUS_KEY, AVAILABLE_STATUS));
    const categoryFailureWindowState = failureWindowState || this.getFailureWindowState(category, now, config.windowMs);
    const nextPollingTier = this.incident
      ? 'outage'
      : activeFailureCategories.length > 0 ? 'fast' : 'slow';

    console.log('[SystemHealthMonitor] dependency check', {
      category,
      status: failure ? 'error' : 'connected',
      siteStatus,
      pollingTier: nextPollingTier,
      confirmingOutageActive: activeFailureCategories.length > 0,
      incidentCategory: this.incident?.category || null,
      categoryHasOpenFailures: categoryFailureWindowState.count > 0,
      activeFailureCategories,
      failureCount: categoryFailureWindowState.count,
      oldestFailureAgeSeconds: categoryFailureWindowState.oldestFailureAgeSeconds,
      newestFailureAgeSeconds: categoryFailureWindowState.newestFailureAgeSeconds,
      failureWindowRemainingSeconds: categoryFailureWindowState.failureWindowRemainingSeconds,
      threshold: config.threshold,
      windowMinutes: config.windowMinutes,
      intervalMinutes: config.intervalMinutes,
      fastIntervalSeconds: config.fastIntervalSeconds,
      autoDisableOnError: config.autoDisableOnError,
    });
  }

  async checkCategory(category) {
    const check = this.dependencyChecks[category];
    if (typeof check !== 'function') return null;

    try {
      const result = await check();
      if (result?.status === 'error') {
        return {
          category,
          message: result.message || `${category} connectivity failure`,
        };
      }
      return null;
    } catch (error) {
      await this.loggingService.warn('System health probe failed', 'system', {
        category,
        error: error?.message || String(error),
      });
      return {
        category,
        message: error?.message || `${category} connectivity failure`,
      };
    }
  }

  async markUnavailable(category, count, config = this.getHealthConfig(), now = Date.now()) {
    const previousSiteStatus = this.readSetting(SITE_STATUS_KEY, AVAILABLE_STATUS);
    this.incident = { category, siteDisabledByMonitor: true, passingCycles: 0, openedAt: now };
    this.confirmingOutageActive = false;
    this.settingsService.cache[SITE_STATUS_KEY] = UNAVAILABLE_STATUS;

    try {
      await this.settingsService.set(SITE_STATUS_KEY, UNAVAILABLE_STATUS, {
        actorEmail: 'System health monitor',
        source: 'system',
        previousValue: previousSiteStatus,
        metadata: { category, count, windowMs: config.windowMs },
      });
    } catch (error) {
      await this.loggingService.error('Failed to persist siteStatus unavailable', 'system', error);
    }

    await this.loggingService.error('System health monitor set site unavailable', 'system', {
      category,
      count,
      windowMs: config.windowMs,
    });

    await this.sendOutageEmail(category, count, this.getLatestFailure(category), config);
  }

  async markAvailable(category) {
    this.settingsService.cache[SITE_STATUS_KEY] = AVAILABLE_STATUS;

    try {
      await this.settingsService.set(SITE_STATUS_KEY, AVAILABLE_STATUS, {
        actorEmail: 'System health monitor',
        source: 'system',
        previousValue: UNAVAILABLE_STATUS,
        metadata: { category, recovered: true, passingCycles: RECOVERY_PASSES },
      });
    } catch (error) {
      await this.loggingService.error('Failed to persist siteStatus available', 'system', error);
    }

    await this.loggingService.info('System health monitor set site available after recovery', 'system', { category });
  }

  getLatestFailure(category) {
    const entries = this.failures.get(category) || [];
    return entries.length ? entries[entries.length - 1] : null;
  }

  async sendOutageEmail(category, count, failure = null, config = this.getHealthConfig()) {
    if (!config.alertRecipients.length || !config.alertTemplateId) return;

    const payload = {
      templateId: config.alertTemplateId,
      reference: `system-health-${category}-${Date.now()}`,
      personalisation: {
        environment: getRuntimeEnvironment(),
        service: category,
        serviceName: 'AI Answers',
        cause: category,
        errorMessage: failure?.message || `${category} connectivity failure`,
        count: String(count),
        windowSeconds: String(Math.round(config.windowMs / 1000)),
        siteStatus: UNAVAILABLE_STATUS,
      },
    };

    try {
      await Promise.all(config.alertRecipients.map((email) => this.notifyService.sendEmail({
        ...payload,
        email,
      })));
    } catch (error) {
      await this.loggingService.error('System health outage email failed', 'system', error);
    }
  }

  async sendErrorEmail(category, count, failure = null, config = this.getHealthConfig()) {
    if (!config.alertRecipients.length || !config.errorTemplateId) return;

    const payload = {
      templateId: config.errorTemplateId,
      reference: `system-health-error-${category}-${Date.now()}`,
      personalisation: {
        environment: getRuntimeEnvironment(),
        service: category,
        serviceName: 'AI Answers',
        cause: category,
        count: String(count),
        interval: String(Math.round(config.windowMs / 1000)),
        errorMessage: failure?.message || `${category} connectivity failure`,
        status: EMAIL_STATUS.ERROR,
      },
    };

    try {
      await Promise.all(config.alertRecipients.map((email) => this.notifyService.sendEmail({
        ...payload,
        email,
      })));
    } catch (error) {
      await this.loggingService.error('System health error email failed', 'system', error);
    }
  }

  async sendRecoveredEmail(category, siteWasDisabled, config = this.getHealthConfig()) {
    if (!config.alertRecipients.length || !config.errorTemplateId) return;

    const siteNote = siteWasDisabled
      ? 'The site has been set back to available.'
      : 'The site status was not changed.';
    const payload = {
      templateId: config.errorTemplateId,
      reference: `system-health-recovered-${category}-${Date.now()}`,
      personalisation: {
        environment: getRuntimeEnvironment(),
        service: category,
        serviceName: 'AI Answers',
        cause: category,
        count: String(RECOVERY_PASSES),
        interval: String(Math.round(config.fastIntervalMs / 1000)),
        errorMessage: `The ${category} check has passed ${RECOVERY_PASSES} times in a row. ${siteNote}`,
        status: EMAIL_STATUS.RECOVERED,
      },
    };

    try {
      await Promise.all(config.alertRecipients.map((email) => this.notifyService.sendEmail({
        ...payload,
        email,
      })));
    } catch (error) {
      await this.loggingService.error('System health recovered email failed', 'system', error);
    }
  }

  // AIA-003: the site-wide anonymous chat budget (middleware/rate-limiter.js)
  // is used up, so every anonymous chat run is refused until the window resets.
  // That is either abuse or real demand outgrowing the setting; either way
  // someone should know now. Same recipients and error template as the health
  // alerts. The rate limiter calls this at most once per window.
  async sendAnonymousChatBudgetAlert({ budget, windowMinutes }, config = this.getHealthConfig()) {
    if (!config.alertRecipients.length || !config.errorTemplateId) return false;

    const payload = {
      templateId: config.errorTemplateId,
      reference: `rate-limit-anonymous-chat-budget-${Date.now()}`,
      personalisation: {
        environment: getRuntimeEnvironment(),
        service: 'anonymous-chat-budget',
        serviceName: 'AI Answers',
        cause: 'anonymous-chat-budget',
        count: String(budget),
        interval: String(Math.round(windowMinutes * 60)),
        errorMessage: `All ${budget} anonymous answers allowed per ${windowMinutes} minutes have been used. Anonymous users are refused until the window resets. Signed-in users are not affected.`,
        status: EMAIL_STATUS.ERROR,
      },
    };

    try {
      await Promise.all(config.alertRecipients.map((email) => this.notifyService.sendEmail({
        ...payload,
        email,
      })));
      return true;
    } catch (error) {
      await this.loggingService.error('Anonymous chat budget alert email failed', 'system', error);
      return false;
    }
  }

  // Issue #2026: today's Canada.ca (Coveo) request quota is used up, so every
  // search goes to the other provider until midnight UTC. Same recipients and
  // error template as the anonymous budget alert. CoveoQuotaService calls this
  // once a day, from the request that uses the last unit.
  async sendCoveoDailyLimitAlert({ limit }, config = this.getHealthConfig()) {
    if (!config.alertRecipients.length || !config.errorTemplateId) return false;

    const payload = {
      templateId: config.errorTemplateId,
      reference: `coveo-daily-limit-${Date.now()}`,
      personalisation: {
        environment: getRuntimeEnvironment(),
        service: 'canada-ca-search-daily-limit',
        serviceName: 'AI Answers',
        cause: 'canada-ca-search-daily-limit',
        count: String(limit),
        interval: String(24 * 60 * 60),
        errorMessage: `All ${limit} Canada.ca search requests allowed today have been used. Until midnight UTC, searches go to the other search provider instead. If that provider also fails, questions are not answered. Raise search.canadaca.dailyLimit to send searches to Canada.ca again.`,
        status: EMAIL_STATUS.ERROR,
      },
    };

    try {
      await Promise.all(config.alertRecipients.map((email) => this.notifyService.sendEmail({
        ...payload,
        email,
      })));
      return true;
    } catch (error) {
      await this.loggingService.error('Coveo daily limit alert email failed', 'system', error);
      return false;
    }
  }

  start() {
    if (this.timer) return;
    this.stopped = false;
    this.scheduleNextRun(0);
  }

  scheduleNextRun(delayMs = this.getHealthConfig().intervalMs) {
    if (this.stopped) return;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    const delay = Number.isFinite(delayMs) && delayMs > 0 ? delayMs : this.defaultIntervalMs;
    this.timer = setTimeout(() => {
      if (this.isRunningCycle) {
        this.scheduleNextRun(this.getNextRunDelay());
        return;
      }

      this.isRunningCycle = true;
      this.runCycle().catch((error) => {
        this.loggingService.error('System health monitor interval failed', 'system', error);
      }).finally(() => {
        this.isRunningCycle = false;
        this.scheduleNextRun(this.getNextRunDelay());
      });
    }, delay);
    this.timer.unref?.();
  }

  stop() {
    this.stopped = true;
    if (!this.timer) return;
    clearTimeout(this.timer);
    this.timer = null;
  }

  reset() {
    this.failures.clear();
    this.incident = null;
    this.confirmingOutageActive = false;
  }
}

const systemHealthMonitor = new SystemHealthMonitor();

export {
  CATEGORY as SYSTEM_HEALTH_CATEGORY,
  SystemHealthMonitor,
  classifySystemFailure,
  isConnectionFailure,
  systemHealthMonitor,
  parseRecipients,
};

export default systemHealthMonitor;
