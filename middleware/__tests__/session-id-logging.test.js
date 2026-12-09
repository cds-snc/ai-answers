// Security review theme 3 / AIA-004: a logged session ID plus a known or leaked
// session secret is enough to forge a session cookie. Session saves must never
// write the raw ID to the logs, on success or on failure.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import util from 'util';
import botFingerprintPresence from '../bot-fingerprint-presence.js';
import sessionMiddleware, { withChatSession } from '../chat-session.js';
import { hashVisitorId } from '../fingerprint-pepper.js';
import ChatSessionService from '../../services/ChatSessionService.js';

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

// connect-mongo reports a concurrent save as a duplicate-key error whose
// message includes the stored _id. `new Error('store down')` does not.
function duplicateKeyError(sessionId) {
  const err = new Error(
    `E11000 duplicate key error collection: sessions index: _id_ dup key: { _id: "${sessionId}" }`,
  );
  err.name = 'MongoServerError';
  err.code = 11000;
  return err;
}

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
  ChatSessionService.isManagementEnabled.mockReturnValue(true);
  ChatSessionService.sessionsAvailable.mockReturnValue(true);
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
      expect.objectContaining({ reason: 'chatId', name: 'Error' }),
    );
    expect(logged()).not.toContain('store down');
    expect(logged()).not.toContain(RAW_SESSION_ID);
  });

  it('does not log or return the session ID from a duplicate-key error', async () => {
    const req = makeReq({ saveError: duplicateKeyError(RAW_SESSION_ID) });
    const res = makeRes();
    await sessionMiddleware()(req, res, vi.fn());

    expect(spies.error).toHaveBeenCalledWith(
      '[session] failed to save session',
      expect.objectContaining({ reason: 'chatId', name: 'MongoServerError', code: 11000 }),
    );
    expect(logged()).not.toContain(RAW_SESSION_ID);
    expect(res.end.mock.calls.map((call) => call[0]).join('\n')).not.toContain(RAW_SESSION_ID);
  });

  it('does not log the session ID when the chat id save is best-effort', async () => {
    ChatSessionService.isManagementEnabled.mockReturnValue(false);
    const req = makeReq({ saveError: duplicateKeyError(RAW_SESSION_ID) });
    const next = vi.fn();
    await sessionMiddleware()(req, makeRes(), next);

    expect(next).toHaveBeenCalled();
    expect(spies.error).toHaveBeenCalledWith(
      '[session] Failed to save chatId but continuing',
      { name: 'MongoServerError', code: 11000 },
    );
    expect(logged()).not.toContain(RAW_SESSION_ID);
  });

  it('does not log the session ID when a later step throws', async () => {
    ChatSessionService.sessionsAvailable.mockRejectedValue(duplicateKeyError(RAW_SESSION_ID));
    await sessionMiddleware()(makeReq(), makeRes(), vi.fn());

    expect(spies.error).toHaveBeenCalledWith(
      'sessionMiddleware error',
      { name: 'MongoServerError', code: 11000 },
    );
    expect(logged()).not.toContain(RAW_SESSION_ID);
  });

  it('does not log the session ID when the wrapped handler throws', async () => {
    const res = makeRes();
    await withChatSession(() => {
      throw duplicateKeyError(RAW_SESSION_ID);
    })(makeReq(), res);

    expect(spies.error).toHaveBeenCalledWith(
      'withChatSession error',
      { name: 'MongoServerError', code: 11000 },
    );
    expect(logged()).not.toContain(RAW_SESSION_ID);
    expect(res.status).toHaveBeenCalledWith(500);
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

    expect(spies.error).toHaveBeenCalledWith(
      '[botFingerprintPresence] failed to save session',
      expect.objectContaining({ reason: 'visitorId', name: 'Error' }),
    );
    expect(logged()).not.toContain('store down');
    expect(logged()).not.toContain(RAW_SESSION_ID);
  });

  it('does not log the session ID from a duplicate-key error', async () => {
    const req = makeReq({
      saveError: duplicateKeyError(RAW_SESSION_ID),
      body: { visitorId: 'browser123' },
    });
    await botFingerprintPresence(req, makeRes(), vi.fn());

    expect(spies.error).toHaveBeenCalledWith(
      '[botFingerprintPresence] failed to save session',
      { reason: 'visitorId', name: 'MongoServerError', code: 11000 },
    );
    expect(spies.error).toHaveBeenCalledWith(
      'botFingerprintPresence error',
      { name: 'MongoServerError', code: 11000 },
    );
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
