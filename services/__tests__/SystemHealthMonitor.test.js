import { describe, expect, it, vi } from 'vitest';
import {
  SYSTEM_HEALTH_CATEGORY,
  SystemHealthMonitor,
  classifySystemFailure,
} from '../SystemHealthMonitor.js';

function createMonitor(overrides = {}) {
  const settingsService = {
    cache: {
      siteStatus: 'available',
      'systemHealth.enabled': 'true',
      'systemHealth.autoDisableOnError': 'true',
      'systemHealth.alertRecipients': 'ops@example.com;admin@example.com',
      'systemHealth.alertTemplateId': 'tpl-health',
      'systemHealth.errorTemplateId': 'tpl-error',
      'systemHealth.fastIntervalSeconds': '30',
    },
    set: vi.fn(async (key, value) => {
      settingsService.cache[key] = value;
    }),
  };
  const notifyService = {
    sendEmail: vi.fn(async () => ({ success: true })),
  };
  const loggingService = {
    info: vi.fn(async () => {}),
    warn: vi.fn(async () => {}),
    error: vi.fn(async () => {}),
  };
  const dependencyChecks = {
    [SYSTEM_HEALTH_CATEGORY.DATABASE]: vi.fn(async () => ({ status: 'connected' })),
    [SYSTEM_HEALTH_CATEGORY.SEARCH]: vi.fn(async () => ({ status: 'connected' })),
    [SYSTEM_HEALTH_CATEGORY.LLM]: vi.fn(async () => ({ status: 'connected' })),
  };

  const monitor = new SystemHealthMonitor({
    threshold: 2,
    windowMs: 60000,
    intervalMs: 0,
    settingsService,
    notifyService,
    loggingService,
    dependencyChecks,
    ...overrides,
  });

  return { monitor, settingsService, notifyService, loggingService, dependencyChecks };
}

describe('SystemHealthMonitor', () => {
  it('classifies connection-style LLM errors but ignores parsing and blocked errors', () => {
    expect(classifySystemFailure(new Error('Failed after retries: Azure OpenAI request timed out')))
      .toBe(SYSTEM_HEALTH_CATEGORY.LLM);

    expect(classifySystemFailure(new Error('Could not parse model JSON response')))
      .toBeNull();

    expect(classifySystemFailure({ message: 'PII detected', blockType: 'piStage2' }))
      .toBeNull();
  });

  it('skips the entire cycle when health monitoring is disabled', async () => {
    const { monitor, dependencyChecks, settingsService } = createMonitor();
    settingsService.cache['systemHealth.enabled'] = 'false';

    await expect(monitor.runCycle(1000)).resolves.toMatchObject({
      statusChanged: false,
      skipped: true,
    });

    expect(dependencyChecks[SYSTEM_HEALTH_CATEGORY.DATABASE]).not.toHaveBeenCalled();
    expect(dependencyChecks[SYSTEM_HEALTH_CATEGORY.SEARCH]).not.toHaveBeenCalled();
    expect(dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM]).not.toHaveBeenCalled();
  });

  it('skips disabled dependency checks and keeps polling the enabled ones', async () => {
    const { monitor, dependencyChecks, settingsService } = createMonitor();
    settingsService.cache['systemHealth.checks.search.enabled'] = 'false';

    await monitor.runCycle(1000);

    expect(dependencyChecks[SYSTEM_HEALTH_CATEGORY.DATABASE]).toHaveBeenCalledTimes(1);
    expect(dependencyChecks[SYSTEM_HEALTH_CATEGORY.SEARCH]).not.toHaveBeenCalled();
    expect(dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM]).toHaveBeenCalledTimes(1);
  });

  it('logs dependency check state to the console in development', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    const consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { monitor, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    try {
      await monitor.runCycle(1000);

      expect(consoleLog).toHaveBeenCalledWith(
        '[SystemHealthMonitor] dependency check',
        expect.objectContaining({
          category: SYSTEM_HEALTH_CATEGORY.LLM,
          status: 'error',
          siteStatus: 'available',
          pollingTier: 'fast',
          failureCount: 1,
          threshold: 2,
          autoDisableOnError: true,
        })
      );
    } finally {
      consoleLog.mockRestore();
      vi.unstubAllEnvs();
    }
  });

  it('does not log dependency check state outside development', async () => {
    vi.stubEnv('NODE_ENV', 'test');
    const consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { monitor } = createMonitor();

    try {
      await monitor.runCycle(1000);

      expect(consoleLog).not.toHaveBeenCalled();
    } finally {
      consoleLog.mockRestore();
      vi.unstubAllEnvs();
    }
  });

  it('logs the slow polling state once a failing dependency passes again', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    const consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { monitor, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    try {
      await monitor.runCycle(1000);
      consoleLog.mockClear();

      dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });
      await monitor.runCycle(2000);

      const llmLog = consoleLog.mock.calls.find(([, state]) => (
        state?.category === SYSTEM_HEALTH_CATEGORY.LLM
      ));
      expect(llmLog?.[1]).toEqual(expect.objectContaining({
        category: SYSTEM_HEALTH_CATEGORY.LLM,
        status: 'connected',
        pollingTier: 'slow',
        confirmingOutageActive: false,
        failureCount: 0,
      }));
    } finally {
      consoleLog.mockRestore();
      vi.unstubAllEnvs();
    }
  });

  it('logs which dependency keeps the monitor on the fast polling tier', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    const consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { monitor, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.DATABASE].mockResolvedValue({ status: 'error' });
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });

    try {
      await monitor.runCycle(1000);

      const llmLog = consoleLog.mock.calls.find(([, state]) => (
        state?.category === SYSTEM_HEALTH_CATEGORY.LLM
      ));
      expect(llmLog?.[1]).toEqual(expect.objectContaining({
        category: SYSTEM_HEALTH_CATEGORY.LLM,
        status: 'connected',
        pollingTier: 'fast',
        confirmingOutageActive: true,
        categoryHasOpenFailures: false,
        activeFailureCategories: [SYSTEM_HEALTH_CATEGORY.DATABASE],
        failureCount: 0,
      }));
    } finally {
      consoleLog.mockRestore();
      vi.unstubAllEnvs();
    }
  });

  it('logs development check state before sending threshold error emails', async () => {
    vi.stubEnv('APP_ENV', 'development');
    const consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { monitor, settingsService, dependencyChecks } = createMonitor();
    settingsService.cache['systemHealth.autoDisableOnError'] = 'false';
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    try {
      await monitor.runCycle(1000);
      consoleLog.mockClear();

      await monitor.runCycle(2000);

      expect(consoleLog).toHaveBeenCalledWith(
        '[SystemHealthMonitor] dependency check',
        expect.objectContaining({
          category: SYSTEM_HEALTH_CATEGORY.LLM,
          status: 'error',
          pollingTier: 'fast',
          confirmingOutageActive: true,
          failureCount: 2,
        })
      );
    } finally {
      consoleLog.mockRestore();
      vi.unstubAllEnvs();
    }
  });

  it('does not disable the site until the threshold is reached and the dependency check fails', async () => {
    const { monitor, settingsService, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    await expect(monitor.runCycle(1000)).resolves.toEqual({ statusChanged: false });
    expect(settingsService.cache.siteStatus).toBe('available');

    await expect(monitor.runCycle(2000)).resolves.toMatchObject({
      statusChanged: true,
      category: SYSTEM_HEALTH_CATEGORY.LLM,
      count: 2,
    });
    expect(settingsService.cache.siteStatus).toBe('unavailable');
    expect(settingsService.set).toHaveBeenCalledWith('siteStatus', 'unavailable', expect.objectContaining({
      actorEmail: 'System health monitor',
      source: 'system',
    }));
  });

  it('sends outage emails without disabling the site when auto-disable is off', async () => {
    const { monitor, settingsService, dependencyChecks, notifyService } = createMonitor();
    settingsService.cache['systemHealth.autoDisableOnError'] = 'false';
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    await expect(monitor.runCycle(1000)).resolves.toEqual({ statusChanged: false });
    await expect(monitor.runCycle(2000)).resolves.toEqual({ statusChanged: false });

    expect(settingsService.cache.siteStatus).toBe('available');
    expect(settingsService.set).not.toHaveBeenCalledWith('siteStatus', 'unavailable');
    expect(notifyService.sendEmail).toHaveBeenCalledWith(expect.objectContaining({
      templateId: 'tpl-error',
      personalisation: expect.objectContaining({
        interval: '300',
        count: '2',
        serviceName: 'AI Answers',
        cause: SYSTEM_HEALTH_CATEGORY.LLM,
        status: 'error',
      }),
    }));
  });

  it('reads the check interval and failure window as minutes and the fast interval as seconds', () => {
    const { monitor, settingsService } = createMonitor();
    settingsService.cache['systemHealth.intervalMinutes'] = '30';
    settingsService.cache['systemHealth.failureWindowMinutes'] = '10';
    settingsService.cache['systemHealth.fastIntervalSeconds'] = '60';

    expect(monitor.getHealthConfig()).toEqual(expect.objectContaining({
      intervalMs: 30 * 60_000,
      windowMs: 10 * 60_000,
      fastIntervalMs: 60_000,
    }));
  });

  it('defaults to a 30-minute check interval and a 5-minute failure window when nothing is saved', () => {
    const { monitor } = createMonitor();

    expect(monitor.getHealthConfig()).toEqual(expect.objectContaining({
      intervalMs: 30 * 60_000,
      windowMs: 5 * 60_000,
      fastIntervalMs: 30_000,
    }));
  });

  it('stops fast checking as soon as the failing dependency passes again', async () => {
    const { monitor, dependencyChecks } = createMonitor();
    const config = { intervalMs: 1800000, fastIntervalMs: 30000 };
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    await monitor.runCycle(1000);
    expect(monitor.getNextRunDelay(config)).toBe(30000);

    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });
    await monitor.runCycle(31000);
    expect(monitor.getFailureCount(SYSTEM_HEALTH_CATEGORY.LLM, 31000)).toBe(0);
    expect(monitor.getNextRunDelay(config)).toBe(1800000);
  });

  it('only counts failures in a row toward the threshold', async () => {
    const { monitor, settingsService, dependencyChecks, notifyService } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM]
      .mockResolvedValueOnce({ status: 'error' })
      .mockResolvedValueOnce({ status: 'connected' })
      .mockResolvedValueOnce({ status: 'error' });

    await monitor.runCycle(1000);
    await monitor.runCycle(2000);
    await expect(monitor.runCycle(3000)).resolves.toEqual({ statusChanged: false });

    expect(settingsService.cache.siteStatus).toBe('available');
    expect(notifyService.sendEmail).not.toHaveBeenCalled();
  });

  it('clears stale failures for healthy categories so another category can trigger the outage', async () => {
    const { monitor, settingsService, dependencyChecks } = createMonitor();

    dependencyChecks[SYSTEM_HEALTH_CATEGORY.DATABASE].mockResolvedValueOnce({ status: 'error' });
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.DATABASE].mockResolvedValueOnce({ status: 'connected' });
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.SEARCH]
      .mockResolvedValueOnce({ status: 'connected' })
      .mockResolvedValueOnce({ status: 'connected' })
      .mockResolvedValueOnce({ status: 'error' })
      .mockResolvedValueOnce({ status: 'error' });
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });

    await expect(monitor.runCycle(1000)).resolves.toEqual({ statusChanged: false });
    await expect(monitor.runCycle(2000)).resolves.toEqual({ statusChanged: false });
    await expect(monitor.runCycle(3000)).resolves.toEqual({ statusChanged: false });
    await expect(monitor.runCycle(4000)).resolves.toMatchObject({
      statusChanged: true,
      category: SYSTEM_HEALTH_CATEGORY.SEARCH,
    });

    expect(settingsService.cache.siteStatus).toBe('unavailable');
    expect(settingsService.set).toHaveBeenCalledWith('siteStatus', 'unavailable', expect.objectContaining({
      actorEmail: 'System health monitor',
      source: 'system',
    }));
  });

  it('updates the cache even when siteStatus persistence fails', async () => {
    const settingsService = {
      cache: {
        siteStatus: 'available',
        'systemHealth.enabled': 'true',
      },
      set: vi.fn(async () => {
        throw new Error('Mongo server selection timed out');
      }),
    };
    const { monitor, loggingService } = createMonitor({
      settingsService,
      dependencyChecks: {
        [SYSTEM_HEALTH_CATEGORY.LLM]: vi.fn(async () => ({ status: 'error' })),
      },
    });

    await monitor.runCycle(1000);
    await monitor.runCycle(2000);

    expect(settingsService.cache.siteStatus).toBe('unavailable');
    expect(loggingService.error).toHaveBeenCalledWith(
      'Failed to persist siteStatus unavailable',
      'system',
      expect.any(Error)
    );
  });

  it('sends one outage email per incident, not one per failing check', async () => {
    const { monitor, notifyService, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.SEARCH].mockResolvedValue({ status: 'error' });

    await monitor.runCycle(1000);
    await monitor.runCycle(2000);
    await monitor.runCycle(3000);
    await monitor.runCycle(4000);

    // One email to each of the two recipients, sent when the site went down.
    expect(notifyService.sendEmail).toHaveBeenCalledTimes(2);
    expect(notifyService.sendEmail).toHaveBeenCalledWith(expect.objectContaining({
      email: 'ops@example.com',
      templateId: 'tpl-health',
      personalisation: expect.objectContaining({
        service: SYSTEM_HEALTH_CATEGORY.SEARCH,
        serviceName: 'AI Answers',
        cause: SYSTEM_HEALTH_CATEGORY.SEARCH,
        count: '2',
        windowSeconds: '300',
        environment: expect.any(String),
        errorMessage: expect.any(String),
      }),
    }));
    expect(notifyService.sendEmail).toHaveBeenCalledWith(expect.objectContaining({
      email: 'admin@example.com',
      personalisation: expect.objectContaining({
        service: SYSTEM_HEALTH_CATEGORY.SEARCH,
      }),
    }));
  });

  it('does not email again when another dependency fails during the same outage', async () => {
    const { monitor, notifyService, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    await monitor.runCycle(1000);
    await monitor.runCycle(2000);
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.DATABASE].mockResolvedValue({ status: 'error' });
    await monitor.runCycle(3000);
    await monitor.runCycle(4000);

    expect(notifyService.sendEmail).toHaveBeenCalledTimes(2);
    expect(notifyService.sendEmail).toHaveBeenNthCalledWith(1, expect.objectContaining({
      personalisation: expect.objectContaining({ cause: SYSTEM_HEALTH_CATEGORY.LLM }),
    }));
  });

  it('checks on the fast interval for the first 30 minutes of an outage, then the normal interval', async () => {
    const { monitor, dependencyChecks } = createMonitor();
    const config = { intervalMs: 1800000, fastIntervalMs: 60000 };
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    await monitor.runCycle(1000);
    await monitor.runCycle(2000);

    expect(monitor.getNextRunDelay(config, 2000)).toBe(60000);
    expect(monitor.getNextRunDelay(config, 2000 + 29 * 60_000)).toBe(60000);
    await monitor.runCycle(2000 + 30 * 60_000);
    expect(monitor.getNextRunDelay(config, 2000 + 30 * 60_000)).toBe(1800000);
  });

  it('never lets the failure window be too short to reach the threshold', () => {
    const { monitor, settingsService } = createMonitor();
    settingsService.cache['systemHealth.failureThreshold'] = '5';
    settingsService.cache['systemHealth.failureWindowMinutes'] = '5';
    settingsService.cache['systemHealth.fastIntervalSeconds'] = '120';

    // 5 checks 2 minutes apart need 10 minutes, not 5.
    expect(monitor.getHealthConfig().windowMs).toBe(10 * 60_000);
  });

  it('sets the site back to available after two passing cycles in a row and sends one recovered email', async () => {
    const { monitor, settingsService, notifyService, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.SEARCH].mockResolvedValue({ status: 'error' });
    await monitor.runCycle(1000);
    await monitor.runCycle(2000);
    expect(settingsService.cache.siteStatus).toBe('unavailable');
    notifyService.sendEmail.mockClear();

    dependencyChecks[SYSTEM_HEALTH_CATEGORY.SEARCH].mockResolvedValue({ status: 'connected' });
    await expect(monitor.runCycle(3000)).resolves.toEqual({ statusChanged: false });
    expect(settingsService.cache.siteStatus).toBe('unavailable');
    expect(notifyService.sendEmail).not.toHaveBeenCalled();

    await expect(monitor.runCycle(4000)).resolves.toEqual({
      statusChanged: true,
      recovered: true,
      category: SYSTEM_HEALTH_CATEGORY.SEARCH,
    });
    expect(settingsService.cache.siteStatus).toBe('available');
    expect(settingsService.set).toHaveBeenCalledWith('siteStatus', 'available', expect.objectContaining({
      actorEmail: 'System health monitor',
      source: 'system',
      previousValue: 'unavailable',
    }));
    expect(notifyService.sendEmail).toHaveBeenCalledTimes(2);
    expect(notifyService.sendEmail).toHaveBeenCalledWith(expect.objectContaining({
      email: 'ops@example.com',
      templateId: 'tpl-error',
      personalisation: expect.objectContaining({
        cause: SYSTEM_HEALTH_CATEGORY.SEARCH,
        status: 'recovered',
        errorMessage: expect.stringContaining('set back to available'),
      }),
    }));
    expect(monitor.getNextRunDelay({ intervalMs: 1800000, fastIntervalMs: 60000 })).toBe(1800000);
  });

  it('starts the recovery count again when a check fails between passes', async () => {
    const { monitor, settingsService, dependencyChecks } = createMonitor();
    const search = dependencyChecks[SYSTEM_HEALTH_CATEGORY.SEARCH];
    search.mockResolvedValue({ status: 'error' });
    await monitor.runCycle(1000);
    await monitor.runCycle(2000);

    search.mockResolvedValueOnce({ status: 'connected' })
      .mockResolvedValueOnce({ status: 'error' })
      .mockResolvedValueOnce({ status: 'connected' });
    await monitor.runCycle(3000);
    await monitor.runCycle(4000);
    await monitor.runCycle(5000);
    expect(settingsService.cache.siteStatus).toBe('unavailable');

    search.mockResolvedValue({ status: 'connected' });
    await monitor.runCycle(6000);
    expect(settingsService.cache.siteStatus).toBe('available');
  });

  it('waits for every enabled check to pass before recovering', async () => {
    const { monitor, settingsService, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });
    await monitor.runCycle(1000);
    await monitor.runCycle(2000);

    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.DATABASE].mockResolvedValue({ status: 'error' });
    await monitor.runCycle(3000);
    await monitor.runCycle(4000);

    expect(settingsService.cache.siteStatus).toBe('unavailable');
  });

  it('never turns on a site that a person set unavailable', async () => {
    const { monitor, settingsService, notifyService, dependencyChecks } = createMonitor();
    settingsService.cache.siteStatus = 'unavailable';
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });
    await monitor.runCycle(1000);
    await monitor.runCycle(2000);

    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });
    await expect(monitor.runCycle(3000)).resolves.toEqual({ statusChanged: false });
    await expect(monitor.runCycle(4000)).resolves.toEqual({
      statusChanged: false,
      recovered: true,
      category: SYSTEM_HEALTH_CATEGORY.LLM,
    });

    expect(settingsService.cache.siteStatus).toBe('unavailable');
    expect(settingsService.set).not.toHaveBeenCalledWith('siteStatus', expect.anything(), expect.anything());
    expect(notifyService.sendEmail).toHaveBeenCalledWith(expect.objectContaining({
      personalisation: expect.objectContaining({
        status: 'recovered',
        errorMessage: expect.stringContaining('site status was not changed'),
      }),
    }));
  });

  it('leaves the site alone once a person turns it back on during an outage', async () => {
    const { monitor, settingsService, notifyService, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });
    await monitor.runCycle(1000);
    await monitor.runCycle(2000);
    notifyService.sendEmail.mockClear();
    settingsService.set.mockClear();

    settingsService.cache.siteStatus = 'available';
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });
    await monitor.runCycle(3000);
    await monitor.runCycle(4000);

    expect(settingsService.set).not.toHaveBeenCalled();
    expect(notifyService.sendEmail).not.toHaveBeenCalled();
  });

  it('waits for a new run of failures before taking down a site a person turned back on', async () => {
    const { monitor, settingsService, notifyService, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });
    await monitor.runCycle(1000);
    await monitor.runCycle(2000);
    notifyService.sendEmail.mockClear();

    settingsService.cache.siteStatus = 'available';
    await expect(monitor.runCycle(3000)).resolves.toEqual({ statusChanged: false });
    expect(settingsService.cache.siteStatus).toBe('available');
    expect(notifyService.sendEmail).not.toHaveBeenCalled();

    await expect(monitor.runCycle(4000)).resolves.toMatchObject({ statusChanged: true });
    expect(settingsService.cache.siteStatus).toBe('unavailable');
  });

  it('disables the site when a person ends maintenance while a dependency is still failing', async () => {
    const { monitor, settingsService, dependencyChecks } = createMonitor();
    settingsService.cache.siteStatus = 'unavailable';
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.DATABASE].mockResolvedValue({ status: 'error' });
    await monitor.runCycle(1000);
    await monitor.runCycle(2000);

    settingsService.cache.siteStatus = 'available';
    await expect(monitor.runCycle(3000)).resolves.toMatchObject({
      statusChanged: true,
      category: SYSTEM_HEALTH_CATEGORY.DATABASE,
    });
    expect(settingsService.cache.siteStatus).toBe('unavailable');
  });

  it('disables the site when auto-disable is turned on during an outage it was ignoring', async () => {
    const { monitor, settingsService, dependencyChecks } = createMonitor();
    settingsService.cache['systemHealth.autoDisableOnError'] = 'false';
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });
    await monitor.runCycle(1000);
    await monitor.runCycle(2000);
    expect(settingsService.cache.siteStatus).toBe('available');

    settingsService.cache['systemHealth.autoDisableOnError'] = 'true';
    await expect(monitor.runCycle(3000)).resolves.toMatchObject({ statusChanged: true });
    expect(settingsService.cache.siteStatus).toBe('unavailable');
  });

  it('sends one error email and one recovered email when auto-disable is off', async () => {
    const { monitor, settingsService, notifyService, dependencyChecks } = createMonitor();
    settingsService.cache['systemHealth.autoDisableOnError'] = 'false';
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    for (const now of [1000, 2000, 3000, 4000]) await monitor.runCycle(now);
    expect(notifyService.sendEmail).toHaveBeenCalledTimes(2);

    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });
    await monitor.runCycle(5000);
    await monitor.runCycle(6000);

    expect(notifyService.sendEmail).toHaveBeenCalledTimes(4);
    expect(notifyService.sendEmail).toHaveBeenLastCalledWith(expect.objectContaining({
      templateId: 'tpl-error',
      personalisation: expect.objectContaining({ status: 'recovered' }),
    }));
    expect(settingsService.cache.siteStatus).toBe('available');
    expect(settingsService.set).not.toHaveBeenCalledWith('siteStatus', expect.anything(), expect.anything());
  });

  it('emails every alert recipient with the error template when the anonymous chat budget runs out', async () => {
    const { monitor, notifyService } = createMonitor();

    const sent = await monitor.sendAnonymousChatBudgetAlert({ budget: 300, windowMinutes: 10 });

    expect(sent).toBe(true);
    expect(notifyService.sendEmail).toHaveBeenCalledTimes(2);
    expect(notifyService.sendEmail).toHaveBeenCalledWith(expect.objectContaining({
      email: 'ops@example.com',
      templateId: 'tpl-error',
      personalisation: expect.objectContaining({
        service: 'anonymous-chat-budget',
        cause: 'anonymous-chat-budget',
        count: '300',
        interval: '600',
        status: 'error',
      }),
    }));
    expect(notifyService.sendEmail).toHaveBeenCalledWith(expect.objectContaining({ email: 'admin@example.com' }));
  });

  it('skips the anonymous chat budget alert when there is no error template', async () => {
    const { monitor, settingsService, notifyService } = createMonitor();
    settingsService.cache['systemHealth.errorTemplateId'] = '';

    const sent = await monitor.sendAnonymousChatBudgetAlert({ budget: 300, windowMinutes: 10 });

    expect(sent).toBe(false);
    expect(notifyService.sendEmail).not.toHaveBeenCalled();
  });

  it('logs instead of throwing when the anonymous chat budget alert fails', async () => {
    const { monitor, notifyService, loggingService } = createMonitor();
    notifyService.sendEmail.mockRejectedValueOnce(new Error('notify down'));

    const sent = await monitor.sendAnonymousChatBudgetAlert({ budget: 300, windowMinutes: 10 });

    expect(sent).toBe(false);
    expect(loggingService.error).toHaveBeenCalledWith(
      'Anonymous chat budget alert email failed',
      'system',
      expect.any(Error)
    );
  });

  it('sends the Coveo daily limit alert with the error template (#2026)', async () => {
    const { monitor, notifyService } = createMonitor();

    const sent = await monitor.sendCoveoDailyLimitAlert({ limit: 10000 });

    expect(sent).toBe(true);
    expect(notifyService.sendEmail).toHaveBeenCalledWith(expect.objectContaining({
      email: 'ops@example.com',
      templateId: 'tpl-error',
      personalisation: expect.objectContaining({
        service: 'canada-ca-search-daily-limit',
        count: '10000',
        interval: '86400',
        status: 'error',
      }),
    }));
  });

  it('skips the Coveo daily limit alert when there is no error template', async () => {
    const { monitor, settingsService, notifyService } = createMonitor();
    settingsService.cache['systemHealth.errorTemplateId'] = '';

    await expect(monitor.sendCoveoDailyLimitAlert({ limit: 10000 })).resolves.toBe(false);
    expect(notifyService.sendEmail).not.toHaveBeenCalled();
  });
});
