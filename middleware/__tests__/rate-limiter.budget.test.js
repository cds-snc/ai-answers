// AIA-003 outcome check with the real rate-limiter-flexible (memory store):
// rotating the cookie and fingerprint on every request must not get an
// anonymous client past the site-wide chat budget.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { EventEmitter } from 'events';

const { mockGetSetting, mockBudgetAlert } = vi.hoisted(() => ({
  mockGetSetting: vi.fn(),
  mockBudgetAlert: vi.fn().mockResolvedValue(true),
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

import { initializeRateLimiter, rateLimiterMiddleware } from '../rate-limiter.js';

const SETTINGS = {
  'session.rateLimitPersistence': 'memory',
  'session.singleAnonymousChatRunEnabled': 'true',
  'session.anonymousChatRunBudget': '5',
  'session.anonymousChatRunBudgetWindowMinutes': '10',
};

function createResponse() {
  const res = new EventEmitter();
  res.setHeader = vi.fn();
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn();
  return res;
}

let rotation = 0;
// What the AIA-003 repro does: no cookie and a new fingerprint every time.
function rotatedAnonymousChatRun() {
  rotation += 1;
  return {
    method: 'POST',
    originalUrl: '/api/chat/chat-graph-run',
    ip: '203.0.113.20',
    sessionID: `rotated-session-${rotation}`,
    session: { visitorId: `rotated-visitor-${rotation}` },
  };
}

async function send(req) {
  const res = createResponse();
  const next = vi.fn();
  await rateLimiterMiddleware(req, res, next);
  res.emit('finish');
  return { res, next };
}

describe('site-wide anonymous chat budget with the real limiter', () => {
  beforeEach(async () => {
    mockGetSetting.mockImplementation((key) => SETTINGS[key]);
    mockBudgetAlert.mockClear();
    // A fresh middleware, so every test starts with an unspent budget.
    await initializeRateLimiter();
  });

  it('refuses the 6th anonymous chat run with a budget of 5, however cookies and fingerprints rotate', async () => {
    for (let i = 0; i < 5; i += 1) {
      const { next } = await send(rotatedAnonymousChatRun());
      expect(next).toHaveBeenCalledTimes(1);
    }

    const { res, next } = await send(rotatedAnonymousChatRun());

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(429);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ code: 'RATE_LIMITED', currentCount: null }));
  });

  it('refuses the chat path in another letter case once the budget is spent', async () => {
    for (let i = 0; i < 5; i += 1) {
      await send(rotatedAnonymousChatRun());
    }

    // Express routes are case-insensitive by default, so this path can reach
    // the chat handler.
    const { res, next } = await send({ ...rotatedAnonymousChatRun(), originalUrl: '/API/CHAT/CHAT-GRAPH-RUN' });

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(429);
  });

  it('sends one alert when the budget runs out, not one per refusal', async () => {
    for (let i = 0; i < 8; i += 1) {
      await send(rotatedAnonymousChatRun());
    }

    await vi.waitFor(() => expect(mockBudgetAlert).toHaveBeenCalledTimes(1));
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(mockBudgetAlert).toHaveBeenCalledTimes(1);
    expect(mockBudgetAlert).toHaveBeenCalledWith({ budget: 5, windowMinutes: 10 });
  });

  it('keeps serving signed-in chat runs and other requests once the budget is spent', async () => {
    for (let i = 0; i < 6; i += 1) {
      await send(rotatedAnonymousChatRun());
    }

    const signedIn = await send({
      method: 'POST',
      originalUrl: '/api/chat/chat-graph-run',
      ip: '203.0.113.20',
      sessionID: 'admin-session',
      user: { userId: 'admin-1', role: 'admin' },
      session: {},
    });
    const otherCall = await send({
      method: 'GET',
      originalUrl: '/api/chat/chat-session-availability',
      ip: '203.0.113.20',
      sessionID: 'other-session',
      session: { visitorId: 'other-visitor' },
    });

    expect(signedIn.next).toHaveBeenCalledTimes(1);
    expect(otherCall.next).toHaveBeenCalledTimes(1);
  });
});
