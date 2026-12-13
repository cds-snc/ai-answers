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

  it('logs the finalized polling state after the failure window clears', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    const consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { monitor, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    try {
      await monitor.runCycle(1000);
      consoleLog.mockClear();

      dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });
      await monitor.runCycle(301001);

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

  it('stays on the fast interval until the failure window expires without reaching the threshold', async () => {
    const { monitor, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    await monitor.runCycle(1000);
    expect(monitor.getNextRunDelay({ intervalMs: 1800000, fastIntervalMs: 30000 })).toBe(30000);

    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });
    await monitor.runCycle(2000);
    expect(monitor.getNextRunDelay({ intervalMs: 1800000, fastIntervalMs: 30000 })).toBe(30000);

    await monitor.runCycle(301000);
    expect(monitor.getNextRunDelay({ intervalMs: 1800000, fastIntervalMs: 30000 })).toBe(30000);

    await monitor.runCycle(301001);
    expect(monitor.getNextRunDelay({ intervalMs: 1800000, fastIntervalMs: 30000 })).toBe(1800000);
  });

  it('prunes threshold-level failures after the window expires once the service recovers', async () => {
    const { monitor, settingsService, dependencyChecks, notifyService } = createMonitor();
    settingsService.cache['systemHealth.autoDisableOnError'] = 'false';
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });

    await monitor.runCycle(1000);
    await monitor.runCycle(2000);

    expect(notifyService.sendEmail).toHaveBeenCalledTimes(2);
    expect(monitor.getFailureCount(SYSTEM_HEALTH_CATEGORY.LLM, 2000, 300000)).toBe(2);

    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'connected' });
    await monitor.runCycle(302001);

    expect(monitor.getFailureCount(SYSTEM_HEALTH_CATEGORY.LLM, 302001, 300000)).toBe(0);
    expect(monitor.getNextRunDelay({ intervalMs: 1800000, fastIntervalMs: 30000 })).toBe(1800000);
    expect(notifyService.sendEmail).toHaveBeenCalledTimes(2);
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

  it('sends an outage email on each failing cycle while the site remains unavailable', async () => {
    const { monitor, notifyService, dependencyChecks } = createMonitor();
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.SEARCH].mockResolvedValue({ status: 'error' });

    await monitor.runCycle(1000);
    await monitor.runCycle(2000);
    await monitor.runCycle(3000);

    expect(notifyService.sendEmail).toHaveBeenCalledTimes(4);
    expect(notifyService.sendEmail).toHaveBeenCalledWith(expect.objectContaining({
      email: 'ops@example.com',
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

  it('keeps the original outage category for repeated outage emails until recovery', async () => {
    const { monitor, notifyService, dependencyChecks } = createMonitor();

    dependencyChecks[SYSTEM_HEALTH_CATEGORY.LLM].mockResolvedValue({ status: 'error' });
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.DATABASE]
      .mockResolvedValueOnce({ status: 'connected' })
      .mockResolvedValueOnce({ status: 'error' })
      .mockResolvedValueOnce({ status: 'error' });
    dependencyChecks[SYSTEM_HEALTH_CATEGORY.SEARCH].mockResolvedValue({ status: 'connected' });

    await monitor.runCycle(1000);
    await monitor.runCycle(2000);
    await monitor.runCycle(3000);

    expect(notifyService.sendEmail).toHaveBeenCalledTimes(4);
    expect(notifyService.sendEmail).toHaveBeenNthCalledWith(1, expect.objectContaining({
      personalisation: expect.objectContaining({
        service: SYSTEM_HEALTH_CATEGORY.LLM,
        cause: SYSTEM_HEALTH_CATEGORY.LLM,
      }),
    }));
    expect(notifyService.sendEmail).toHaveBeenNthCalledWith(3, expect.objectContaining({
      personalisation: expect.objectContaining({
        service: SYSTEM_HEALTH_CATEGORY.LLM,
        cause: SYSTEM_HEALTH_CATEGORY.LLM,
      }),
    }));
  });

  it('backs off exponentially while unavailable and resets when available', () => {
    const { monitor, settingsService } = createMonitor();
    settingsService.cache.siteStatus = 'unavailable';

    expect(monitor.getNextRunDelay({ intervalMs: 1000 })).toBe(2000);
    expect(monitor.getNextRunDelay({ intervalMs: 1000 })).toBe(4000);

    settingsService.cache.siteStatus = 'available';
    expect(monitor.getNextRunDelay({ intervalMs: 1000 })).toBe(1000);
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
