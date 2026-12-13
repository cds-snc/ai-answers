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
 * System health strategy:
 * - While the site is available, poll on the slower interval to limit health-check traffic.
 * - The first failed dependency probe opens a confirmation window and switches future polls
 *   to the fast interval. Successful probes do not clear that window; failures age out only
 *   when they leave the configured rolling failure window.
 * - If failures for a dependency reach the threshold inside the window, auto-disable mode
 *   marks the site unavailable and sends the outage template. When auto-disable is off, the
 *   site stays available and the error template is sent instead.
 * - While the site is unavailable, polling uses the existing exponential backoff. Once the
 *   site is available again and the failure window has cooled off, polling returns to slow.
 */
const DEFAULT_THRESHOLD = 5;
const DEFAULT_WINDOW_MINUTES = 5;
const DEFAULT_INTERVAL_MINUTES = 30;
const DEFAULT_FAST_INTERVAL_SECONDS = 30;
const MS_PER_MINUTE = 60_000;
const DEFAULT_WINDOW_MS = DEFAULT_WINDOW_MINUTES * MS_PER_MINUTE;
const DEFAULT_INTERVAL_MS = DEFAULT_INTERVAL_MINUTES * MS_PER_MINUTE;
const SITE_STATUS_KEY = 'siteStatus';
const UNAVAILABLE_STATUS = 'unavailable';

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
    this.activeOutageCategory = null;
    this.unavailableBackoffExponent = 0;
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

    return {
      enabled: this.toBoolean(this.readSetting(HEALTH_SETTING_KEYS.enabled, 'false'), false),
      threshold,
      windowMinutes: failureWindowMinutes,
      windowMs: failureWindowMinutes * MS_PER_MINUTE,
      intervalMinutes,
      intervalMs: intervalMinutes * MS_PER_MINUTE,
      fastIntervalSeconds,
      fastIntervalMs: fastIntervalSeconds * 1000,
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

    if (this.readSetting(SITE_STATUS_KEY, 'available') === 'available') {
      this.activeOutageCategory = null;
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
      if (failureWindowState.count < config.threshold) continue;
      if (config.autoDisableOnError) {
        this.confirmingOutageActive = false;
        this.logDevelopmentCheckStates(checkResults, failureWindowStates, activeFailureCategories, config, now);
        await this.markUnavailable(category, failureWindowState.count, config);
        return { statusChanged: true, category, count: failureWindowState.count };
      }

      this.confirmingOutageActive = true;
      this.logDevelopmentCheckStates(checkResults, failureWindowStates, activeFailureCategories, config, now);
      await this.sendErrorEmail(category, failureWindowState.count, this.getLatestFailure(category), config);
      await this.loggingService.error('System health monitor detected failure without disabling site', 'system', {
        category,
        count: failureWindowState.count,
        windowMs: config.windowMs,
      });
      return { statusChanged: false };
    }
    this.confirmingOutageActive = activeFailureCategories.length > 0;
    this.logDevelopmentCheckStates(checkResults, failureWindowStates, activeFailureCategories, config, now);
    return { statusChanged: false };
  }

  getNextRunDelay(config = this.getHealthConfig()) {
    const baseDelay = Number.isFinite(config.intervalMs) && config.intervalMs > 0
      ? config.intervalMs
      : this.defaultIntervalMs;
    const siteStatus = String(this.readSetting(SITE_STATUS_KEY, 'available'));

    if (siteStatus !== UNAVAILABLE_STATUS) {
      this.unavailableBackoffExponent = 0;
      return this.confirmingOutageActive && Number.isFinite(config.fastIntervalMs) && config.fastIntervalMs > 0
        ? config.fastIntervalMs
        : baseDelay;
    }

    this.unavailableBackoffExponent = Math.min(this.unavailableBackoffExponent + 1, 8);
    return baseDelay * (2 ** this.unavailableBackoffExponent);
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
    const siteStatus = String(this.readSetting(SITE_STATUS_KEY, 'available'));
    const categoryFailureWindowState = failureWindowState || this.getFailureWindowState(category, now, config.windowMs);
    const nextPollingTier = siteStatus === UNAVAILABLE_STATUS
      ? 'unavailable-backoff'
      : activeFailureCategories.length > 0
        ? 'fast'
        : 'slow';

    console.log('[SystemHealthMonitor] dependency check', {
      category,
      status: failure ? 'error' : 'connected',
      siteStatus,
      pollingTier: nextPollingTier,
      confirmingOutageActive: activeFailureCategories.length > 0,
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

  async markUnavailable(category, count, config = this.getHealthConfig()) {
    const previousSiteStatus = this.readSetting(SITE_STATUS_KEY, 'available');
    const wasUnavailable = String(previousSiteStatus) === UNAVAILABLE_STATUS;
    if (!this.activeOutageCategory) {
      this.activeOutageCategory = category;
    }
    this.confirmingOutageActive = false;
    const outageCategory = this.activeOutageCategory || category;
    if (!wasUnavailable) {
      this.settingsService.cache[SITE_STATUS_KEY] = UNAVAILABLE_STATUS;

      try {
        await this.settingsService.set(SITE_STATUS_KEY, UNAVAILABLE_STATUS, {
          actorEmail: 'System health monitor',
          source: 'system',
          previousValue: previousSiteStatus,
          metadata: { category: outageCategory, count, windowMs: config.windowMs },
        });
      } catch (error) {
        await this.loggingService.error('Failed to persist siteStatus unavailable', 'system', error);
      }
    }

    await this.loggingService.error('System health monitor set site unavailable', 'system', {
      category: outageCategory,
      count,
      windowMs: config.windowMs,
    });

    const latestFailure = this.getLatestFailure(outageCategory) || this.getLatestFailure(category);
    await this.sendOutageEmail(outageCategory, count, latestFailure, config);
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
    this.activeOutageCategory = null;
    this.unavailableBackoffExponent = 0;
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
