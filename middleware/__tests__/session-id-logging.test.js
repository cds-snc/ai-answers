// Security review theme 3 / AIA-004: a logged session ID plus a known or leaked
// session secret is enough to forge a session cookie. Session saves must never
// write the raw ID to the logs, on success or on failure.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import util from 'util';
import botFingerprintPresence from '../bot-fingerprint-presence.js';
import sessionMiddleware from '../chat-session.js';
import { hashVisitorId } from '../fingerprint-pepper.js';

vi.mock('../../services/ChatSessionService.js', () => ({
  default: {
    isManagementEnabled: vi.fn(() => true),
    sessionsAvailable: vi.fn(() => true),
  },
}));

vi.mock('../../services/ChatSessionMetricsService.js', () => ({
  default: {
    recordRateLimiterSnapshot: vi.fn(),
    registerChat: vi.fn(),
    markSessionAuth: vi.fn(),
  },
}));

const RAW_SESSION_ID = 'raw-sid-9f8e7d6c5b4a3f2e1d0c';

const spies = {};
const logged = () =>
  Object.values(spies)
    .flatMap((spy) => spy.mock.calls)
    .map((args) => util.inspect(args, { depth: Infinity }))
    .join('\n');

function makeReq({ saveError = null, body = {} } = {}) {
  return {
    url: '/api/chat/chat-graph-run',
    originalUrl: '/api/chat/chat-graph-run',
    body,
    sessionID: RAW_SESSION_ID,
    session: {
      id: RAW_SESSION_ID,
      save: vi.fn((cb) => cb(saveError)),
    },
    headers: {},
  };
}

function makeRes() {
  return {
    statusCode: 200,
    headersSent: false,
    setHeader: vi.fn(),
    end: vi.fn(),
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };
}

beforeEach(() => {
  for (const level of ['log', 'info', 'warn', 'error', 'debug']) {
    spies[level] = vi.spyOn(console, level).mockImplementation(() => {});
  }
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('chat-session saveSession logging', () => {
  it('does not log the session ID when the save succeeds', async () => {
    const req = makeReq();
    const next = vi.fn();
    await sessionMiddleware()(req, makeRes(), next);

    expect(req.session.save).toHaveBeenCalled();
    expect(next).toHaveBeenCalled();
    expect(logged()).not.toContain(RAW_SESSION_ID);
  });

  it('does not log the session ID when the save fails', async () => {
    const req = makeReq({ saveError: new Error('store down') });
    await sessionMiddleware()(req, makeRes(), vi.fn());

    expect(spies.error).toHaveBeenCalledWith(
      '[session] failed to save session',
      expect.objectContaining({ reason: 'chatId', message: 'store down' }),
    );
    expect(logged()).not.toContain(RAW_SESSION_ID);
  });
});

describe('bot-fingerprint-presence saveSession logging', () => {
  it('does not log the session ID when the save succeeds', async () => {
    const req = makeReq({ body: { visitorId: 'browser123' } });
    const next = vi.fn();
    await botFingerprintPresence(req, makeRes(), next);

    expect(req.session.save).toHaveBeenCalled();
    expect(next).toHaveBeenCalled();
    expect(logged()).not.toContain(RAW_SESSION_ID);
  });

  it('does not log the session ID when the save fails', async () => {
    const req = makeReq({ saveError: new Error('store down'), body: { visitorId: 'browser123' } });
    await botFingerprintPresence(req, makeRes(), vi.fn());

    expect(spies.error).toHaveBeenCalled();
    expect(logged()).not.toContain(RAW_SESSION_ID);
  });

  it('does not log the session ID on a visitorId mismatch', async () => {
    const req = makeReq({ body: { visitorId: 'other-browser' } });
    req.session.visitorId = hashVisitorId('browser123');
    await botFingerprintPresence(req, makeRes(), vi.fn());

    expect(spies.warn).toHaveBeenCalled();
    expect(logged()).not.toContain(RAW_SESSION_ID);
  });
});
