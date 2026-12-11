import { beforeEach, describe, expect, it, vi } from 'vitest';
import { EventEmitter } from 'events';
import util from 'util';

const ALLOWED = {
  remainingPoints: 59,
  consumedPoints: 1,
  msBeforeNext: 1000
};

const {
  consume,
  consumed,
  limiterOptions,
  mockGetSetting,
  mockRedisConnect,
  mockRedisSet,
  mockRedisEval,
  mockBudgetAlert,
  redisHandlers,
} = vi.hoisted(() => ({
  consume: vi.fn(),
  // Keys in the order the middleware charged them, across every limiter.
  consumed: [],
  // Options each limiter was built with, newest last.
  limiterOptions: [],
  mockRedisConnect: vi.fn().mockResolvedValue(undefined),
  mockRedisSet: vi.fn().mockResolvedValue('OK'),
  mockRedisEval: vi.fn().mockResolvedValue(1),
  mockGetSetting: vi.fn(),
  mockBudgetAlert: vi.fn().mockResolvedValue(true),
  redisHandlers: {},
}));

vi.mock('rate-limiter-flexible', () => {
  class MockLimiter {
    constructor(options) {
      this.points = options.points;
      this.duration = options.duration;
      limiterOptions.push(options);
      this.consume = (key) => {
        consumed.push(key);
        return consume(key);
      };
    }
  }
  return {
    RateLimiterMemory: class MockRateLimiterMemory extends MockLimiter {},
    RateLimiterRedis: class MockRateLimiterRedis extends MockLimiter {},
  };
});

vi.mock('redis', () => ({
  createClient: vi.fn(() => ({
    connect: mockRedisConnect,
    on: vi.fn((event, handler) => {
      redisHandlers[event] = handler;
    }),
    set: mockRedisSet,
    eval: mockRedisEval,
  })),
}));

vi.mock('../../services/SettingsService.js', () => ({
  SettingsService: {
    get: mockGetSetting,
  },
}));

vi.mock('../../services/SystemHealthMonitor.js', () => ({
  default: {
    sendAnonymousChatBudgetAlert: mockBudgetAlert,
  },
}));

import { buildRateLimiterIdentity, initializeRateLimiter, rateLimiterMiddleware, rateLimiters } from '../rate-limiter.js';

const BUDGET_KEY = 'anonymous-chat-runs';

function useSettings(overrides = {}) {
  const values = {
    'session.rateLimitPersistence': 'memory',
    'session.rateLimitCapacity': '60',
    'session.rateLimitRefillPerSec': '60',
    'session.singleAnonymousChatRunEnabled': 'true',
    ...overrides,
  };
  mockGetSetting.mockImplementation((key) => {
    const settingKey = Array.isArray(key) ? key[0] : key;
    return values[settingKey];
  });
}

function createResponse() {
  const res = new EventEmitter();
  res.setHeader = vi.fn();
  res.status = vi.fn().mockReturnValue(res);
  res.send = vi.fn();
  res.json = vi.fn();
  return res;
}

function anonymousChatRun(overrides = {}) {
  return {
    method: 'POST',
    originalUrl: '/api/chat/chat-graph-run',
    ip: '203.0.113.10',
    sessionID: 'session-chat',
    session: { visitorId: 'visitor-hash-chat' },
    ...overrides,
  };
}

describe('rate limiter key selection', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    consumed.length = 0;
    limiterOptions.length = 0;
    consume.mockReset();
    consume.mockResolvedValue(ALLOWED);
    mockRedisEval.mockReset();
    mockRedisEval.mockResolvedValue(1);
    mockBudgetAlert.mockResolvedValue(true);
    useSettings();
  });

  it('uses the hashed visitor fingerprint for anonymous requests when available', async () => {
    await initializeRateLimiter();

    const req = {
      ip: '203.0.113.10',
      sessionID: 'session-123',
      session: {
        visitorId: 'visitor-hash-abc'
      }
    };
    const res = createResponse();
    const next = vi.fn();

    await rateLimiterMiddleware(req, res, next);

    expect(consumed).toEqual(['visitor:visitor-hash-abc']);
    expect(next).toHaveBeenCalledTimes(1);
    expect(req.rateLimiterSnapshot).toMatchObject({ authenticated: false, keyType: 'visitor' });
  });

  it('rate limits signed-in requests by account, so a new session stays in the same bucket', async () => {
    await initializeRateLimiter();

    const signedIn = (sessionID) => ({
      ip: '203.0.113.11',
      sessionID,
      user: { userId: 'user-1', role: 'admin' },
      session: {
        passport: { user: { userId: 'user-1' } },
        visitorId: 'visitor-hash-def'
      }
    });
    const req = signedIn('session-456');
    const next = vi.fn();

    await rateLimiterMiddleware(req, createResponse(), next);
    await rateLimiterMiddleware(signedIn('session-789'), createResponse(), vi.fn());

    expect(consumed).toEqual(['user:user-1', 'user:user-1']);
    expect(next).toHaveBeenCalledTimes(1);
    expect(req.rateLimiterSnapshot).toMatchObject({ authenticated: true, keyType: 'auth' });
    expect(rateLimiters.authenticated).toMatchObject({ points: 300, duration: 60 });
  });

  it('does not grant the signed-in quota for a passport blob without req.user', async () => {
    await initializeRateLimiter();

    const req = {
      ip: '203.0.113.11',
      sessionID: 'session-stale',
      session: {
        passport: { user: { userId: 'user-1' } },
        visitorId: 'visitor-stale',
      },
    };

    await rateLimiterMiddleware(req, createResponse(), vi.fn());

    expect(consumed).toEqual(['visitor:visitor-stale']);
    expect(req.rateLimiterSnapshot).toMatchObject({ authenticated: false, keyType: 'visitor' });
  });

  it('treats a user without a usable account id as anonymous', () => {
    const identity = buildRateLimiterIdentity({
      user: { userId: 15 },
      sessionID: 'session-a',
      session: {},
    });

    expect(identity).toMatchObject({ authenticated: false, key: 'session:session-a', keyType: 'session' });
  });

  it('can initialize Redis-backed limiters', async () => {
    useSettings({ 'session.rateLimitPersistence': 'redis' });

    await initializeRateLimiter();

    const req = {
      ip: '203.0.113.12',
      sessionID: 'session-789',
      session: {
        visitorId: 'visitor-hash-redis'
      }
    };
    const res = createResponse();
    const next = vi.fn();

    await rateLimiterMiddleware(req, res, next);

    expect(mockRedisConnect).toHaveBeenCalled();
    expect(consumed).toEqual(['visitor:visitor-hash-redis']);
    expect(next).toHaveBeenCalledTimes(1);
    expect(limiterOptions).toContainEqual(expect.objectContaining({
      keyPrefix: 'aianswers:rl:anon-budget',
      points: 300,
      duration: 600,
    }));
  });

  it('rejects a second anonymous chat graph run until the first response finishes', async () => {
    await initializeRateLimiter();

    const makeReq = () => ({
      method: 'POST',
      originalUrl: '/api/chat/chat-graph-run',
      ip: '203.0.113.13',
      sessionID: 'session-abc',
      session: {
        visitorId: 'visitor-hash-lock'
      }
    });

    const firstRes = createResponse();
    const firstNext = vi.fn();
    await rateLimiterMiddleware(makeReq(), firstRes, firstNext);
    expect(firstNext).toHaveBeenCalledTimes(1);

    const secondRes = createResponse();
    const secondNext = vi.fn();
    await rateLimiterMiddleware(makeReq(), secondRes, secondNext);
    expect(secondRes.status).toHaveBeenCalledWith(429);
    expect(secondRes.json).toHaveBeenCalledWith(expect.objectContaining({ error: 'chat_run_in_progress' }));
    expect(secondNext).not.toHaveBeenCalled();

    firstRes.emit('finish');

    const thirdRes = createResponse();
    const thirdNext = vi.fn();
    await rateLimiterMiddleware(makeReq(), thirdRes, thirdNext);
    expect(thirdNext).toHaveBeenCalledTimes(1);
    thirdRes.emit('finish');
  });

  it('uses Redis for the anonymous single-run guard when Redis persistence is selected', async () => {
    useSettings({ 'session.rateLimitPersistence': 'redis' });
    mockRedisSet
      .mockResolvedValueOnce('OK')
      .mockResolvedValueOnce(null);

    await initializeRateLimiter();

    const makeReq = () => ({
      method: 'POST',
      originalUrl: '/api/chat/chat-graph-run',
      ip: '203.0.113.15',
      sessionID: 'session-redis-lock',
      session: {
        visitorId: 'visitor-hash-redis-lock'
      }
    });

    const firstRes = createResponse();
    const firstNext = vi.fn();
    await rateLimiterMiddleware(makeReq(), firstRes, firstNext);
    expect(firstNext).toHaveBeenCalledTimes(1);
    expect(mockRedisSet).toHaveBeenCalledWith(
      'aianswers:chat-run:visitor:visitor-hash-redis-lock',
      expect.any(String),
      { NX: true, EX: 300 }
    );

    const secondRes = createResponse();
    const secondNext = vi.fn();
    await rateLimiterMiddleware(makeReq(), secondRes, secondNext);
    expect(secondRes.status).toHaveBeenCalledWith(429);
    expect(secondNext).not.toHaveBeenCalled();

    firstRes.emit('finish');
    expect(mockRedisEval).toHaveBeenCalledWith(
      expect.stringContaining('redis.call("get"'),
      expect.objectContaining({
        keys: ['aianswers:chat-run:visitor:visitor-hash-redis-lock'],
        arguments: expect.any(Array),
      }),
    );
  });

  it('does not log the session ID when a Redis client error quotes the key', async () => {
    const rawSessionId = 'raw-sid-9f8e7d6c5b4a3f2e1d0c';
    useSettings({ 'session.rateLimitPersistence': 'redis' });
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    await initializeRateLimiter();

    redisHandlers.error(Object.assign(
      new Error(`NOSCRIPT session:${rawSessionId}`),
      { code: 'NOSCRIPT' },
    ));

    const output = util.inspect(error.mock.calls, { depth: Infinity });
    expect(output).not.toContain(rawSessionId);
    expect(error).toHaveBeenCalledWith('[RateLimiter] Redis error:', { name: 'Error', code: 'NOSCRIPT' });
  });

  it('does not log the session ID when releasing the Redis chat-run lock fails', async () => {
    const rawSessionId = 'raw-sid-9f8e7d6c5b4a3f2e1d0c';
    useSettings({ 'session.rateLimitPersistence': 'redis' });
    mockRedisSet.mockResolvedValue('OK');
    mockRedisEval.mockRejectedValueOnce(new Error(`ERR aianswers:chat-run:session:${rawSessionId}`));
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    await initializeRateLimiter();

    const res = createResponse();
    await rateLimiterMiddleware({
      method: 'POST',
      originalUrl: '/api/chat/chat-graph-run',
      ip: '203.0.113.15',
      sessionID: rawSessionId,
      session: {},
    }, res, vi.fn());
    res.emit('finish');

    await vi.waitFor(() => {
      expect(error).toHaveBeenCalled();
    });
    const output = util.inspect(error.mock.calls, { depth: Infinity });
    expect(output).not.toContain(rawSessionId);
    expect(error).toHaveBeenCalledWith(
      '[RateLimiter] Failed to release Redis chat-run lock',
      { name: 'Error' },
    );
  });

  it('does not apply the anonymous single-run guard when disabled', async () => {
    useSettings({ 'session.singleAnonymousChatRunEnabled': 'false' });
    await initializeRateLimiter();

    const req = {
      method: 'POST',
      originalUrl: '/api/chat/chat-graph-run',
      ip: '203.0.113.14',
      sessionID: 'session-disabled',
      session: {
        visitorId: 'visitor-hash-disabled'
      }
    };

    const firstNext = vi.fn();
    await rateLimiterMiddleware(req, createResponse(), firstNext);
    const secondNext = vi.fn();
    await rateLimiterMiddleware(req, createResponse(), secondNext);

    expect(firstNext).toHaveBeenCalledTimes(1);
    expect(secondNext).toHaveBeenCalledTimes(1);
  });
});

describe('site-wide anonymous chat budget (AIA-003)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    consumed.length = 0;
    limiterOptions.length = 0;
    consume.mockReset();
    consume.mockResolvedValue(ALLOWED);
    mockBudgetAlert.mockResolvedValue(true);
    useSettings();
  });

  it('charges an anonymous chat run to the browser bucket first, then the shared budget', async () => {
    await initializeRateLimiter();

    const req = anonymousChatRun();
    const res = createResponse();
    const next = vi.fn();
    await rateLimiterMiddleware(req, res, next);
    res.emit('finish');

    expect(consumed).toEqual(['visitor:visitor-hash-chat', BUDGET_KEY]);
    expect(next).toHaveBeenCalledTimes(1);
    // The snapshot still describes the browser's own bucket.
    expect(req.rateLimiterSnapshot).toMatchObject({ keyType: 'visitor', points: 60, remainingPoints: 59 });
  });

  it('charges the budget and holds the run lock for the chat path in any letter case', async () => {
    await initializeRateLimiter();

    // Express routes are case-insensitive by default, so this path can reach
    // the chat handler.
    const mixedCase = () => anonymousChatRun({ originalUrl: '/API/Chat/CHAT-GRAPH-RUN' });
    const firstRes = createResponse();
    await rateLimiterMiddleware(mixedCase(), firstRes, vi.fn());
    const secondRes = createResponse();
    const secondNext = vi.fn();
    await rateLimiterMiddleware(mixedCase(), secondRes, secondNext);
    firstRes.emit('finish');

    expect(consumed).toEqual(['visitor:visitor-hash-chat', BUDGET_KEY]);
    expect(secondRes.json).toHaveBeenCalledWith(expect.objectContaining({ error: 'chat_run_in_progress' }));
    expect(secondNext).not.toHaveBeenCalled();
  });

  it('does not spend the shared budget when the browser bucket refuses the request', async () => {
    consume.mockImplementation((key) => (
      key === BUDGET_KEY
        ? Promise.resolve(ALLOWED)
        : Promise.reject({ msBeforeNext: 2000, consumedPoints: 61 })
    ));
    await initializeRateLimiter();

    const res = createResponse();
    const next = vi.fn();
    await rateLimiterMiddleware(anonymousChatRun(), res, next);

    expect(consumed).toEqual(['visitor:visitor-hash-chat']);
    expect(res.status).toHaveBeenCalledWith(429);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ code: 'RATE_LIMITED', currentCount: 61 }));
    expect(next).not.toHaveBeenCalled();
  });

  it('does not charge the budget for other anonymous requests or signed-in chat runs', async () => {
    await initializeRateLimiter();

    await rateLimiterMiddleware({
      method: 'GET',
      originalUrl: '/api/chat/chat-session-availability',
      sessionID: 'session-other',
      session: { visitorId: 'visitor-other' },
    }, createResponse(), vi.fn());
    const signedInRes = createResponse();
    await rateLimiterMiddleware(anonymousChatRun({
      user: { userId: 'admin-1', role: 'admin' },
    }), signedInRes, vi.fn());
    signedInRes.emit('finish');

    expect(consumed).toEqual(['visitor:visitor-other', 'user:admin-1']);
  });

  it('refuses an anonymous chat run once the budget is spent, without showing the site-wide count', async () => {
    consume.mockImplementation((key) => (
      key === BUDGET_KEY
        ? Promise.reject({ msBeforeNext: 4500, consumedPoints: 302 })
        : Promise.resolve(ALLOWED)
    ));
    await initializeRateLimiter();

    const res = createResponse();
    const next = vi.fn();
    await rateLimiterMiddleware(anonymousChatRun(), res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.setHeader).toHaveBeenCalledWith('Retry-After', '5');
    expect(res.status).toHaveBeenCalledWith(429);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      code: 'RATE_LIMITED',
      message: "Looks like you're using the system a lot. Please wait a few minutes for more capacity.",
      currentCount: null,
      retryAfterSeconds: 5,
    });

    // The single-run lock was released: the next try is refused by the
    // budget again, not reported as an answer already in progress.
    const retryRes = createResponse();
    await rateLimiterMiddleware(anonymousChatRun(), retryRes, vi.fn());
    expect(retryRes.json).toHaveBeenCalledWith(expect.objectContaining({ code: 'RATE_LIMITED' }));
  });

  it('alerts once, on the first refusal in a window', async () => {
    useSettings({
      'session.anonymousChatRunBudget': '5',
      'session.anonymousChatRunBudgetWindowMinutes': '10',
    });
    let count = 5;
    consume.mockImplementation((key) => {
      if (key !== BUDGET_KEY) return Promise.resolve(ALLOWED);
      count += 1;
      return Promise.reject({ msBeforeNext: 1000, consumedPoints: count });
    });
    await initializeRateLimiter();

    for (let i = 0; i < 3; i += 1) {
      await rateLimiterMiddleware(anonymousChatRun({ sessionID: `s-${i}`, session: { visitorId: `v-${i}` } }), createResponse(), vi.fn());
    }

    await vi.waitFor(() => expect(mockBudgetAlert).toHaveBeenCalledTimes(1));
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(mockBudgetAlert).toHaveBeenCalledTimes(1);
    expect(mockBudgetAlert).toHaveBeenCalledWith({ budget: 5, windowMinutes: 10 });
  });

  it('still refuses the request when the alert fails', async () => {
    useSettings({ 'session.anonymousChatRunBudget': '5' });
    mockBudgetAlert.mockRejectedValue(new Error('notify down'));
    consume.mockImplementation((key) => (
      key === BUDGET_KEY
        ? Promise.reject({ msBeforeNext: 1000, consumedPoints: 6 })
        : Promise.resolve(ALLOWED)
    ));
    await initializeRateLimiter();

    const res = createResponse();
    await rateLimiterMiddleware(anonymousChatRun(), res, vi.fn());

    expect(res.status).toHaveBeenCalledWith(429);
    await vi.waitFor(() => expect(mockBudgetAlert).toHaveBeenCalledTimes(1));
  });

  it('builds the budget from settings and rebuilds it when they change', async () => {
    useSettings({
      'session.anonymousChatRunBudget': '50',
      'session.anonymousChatRunBudgetWindowMinutes': '2',
    });
    await initializeRateLimiter();
    expect(rateLimiters.anonymousBudget).toMatchObject({ points: 50, duration: 120 });

    useSettings({
      'session.anonymousChatRunBudget': '80',
      'session.anonymousChatRunBudgetWindowMinutes': '2',
    });
    await rateLimiterMiddleware({ sessionID: 'session-x', session: {} }, createResponse(), vi.fn());

    expect(rateLimiters.anonymousBudget).toMatchObject({ points: 80, duration: 120 });
  });

  it('falls back to the default budget when a stored value is not a positive number', async () => {
    useSettings({
      'session.anonymousChatRunBudget': '0',
      'session.anonymousChatRunBudgetWindowMinutes': '-1',
    });
    await initializeRateLimiter();

    expect(rateLimiters.anonymousBudget).toMatchObject({ points: 300, duration: 600 });
  });
});
