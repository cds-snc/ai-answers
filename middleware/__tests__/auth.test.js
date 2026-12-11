import { afterEach, describe, expect, it, vi } from 'vitest';
import util from 'util';
import { authMiddleware, withProtection } from '../auth.js';

function createRes() {
  return {
    statusCode: 200,
    headersSent: false,
    payload: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.headersSent = true;
      this.payload = payload;
      return this;
    },
  };
}

function createReq({ isAuthenticated } = {}) {
  return {
    path: '/api/example',
    method: 'GET',
    isAuthenticated: isAuthenticated || (() => false),
  };
}

describe('withProtection', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('throws when no authentication or authorization middleware is supplied', () => {
    expect(() => withProtection(() => {})).toThrow(
      'withProtection requires at least one authentication or authorization middleware'
    );
  });

  it('returns 401 and skips the handler when the caller is signed out', async () => {
    const handler = vi.fn();
    const res = createRes();

    await withProtection(handler, authMiddleware)(createReq(), res);

    expect(res.statusCode).toBe(401);
    expect(res.payload).toEqual({ message: 'Authentication required' });
    expect(handler).not.toHaveBeenCalled();
  });

  it('runs the handler when every check passes', async () => {
    const handler = vi.fn();
    const res = createRes();

    await withProtection(handler, async () => true)(createReq(), res);

    expect(handler).toHaveBeenCalledOnce();
    expect(res.payload).toBeUndefined();
  });

  it('returns 500 when a sign-in check throws, without hanging or leaking the driver message', async () => {
    const sessionId = 'raw-sid-9f8e7d6c5b4a3f2e1d0c';
    const error = new Error(
      `E11000 duplicate key error collection: sessions index: _id_ dup key: { _id: "${sessionId}" }`
    );
    error.name = 'MongoServerError';
    error.code = 11000;
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {});
    const handler = vi.fn();
    const res = createRes();
    const unhandled = [];
    const onUnhandled = (reason) => unhandled.push(reason);
    process.on('unhandledRejection', onUnhandled);

    try {
      // Express 4 mounts the route without awaiting it. The wrapper has to
      // finish the response itself, or the request hangs.
      withProtection(handler, authMiddleware)(createReq({
        isAuthenticated: () => {
          throw error;
        },
      }), res);
      await new Promise((resolve) => setImmediate(resolve));

      expect(unhandled).toEqual([]);
      expect(res.statusCode).toBe(500);
      expect(res.payload).toEqual({ message: 'Server error' });
      expect(JSON.stringify(res.payload)).not.toContain(sessionId);
      expect(handler).not.toHaveBeenCalled();

      const logged = util.inspect(errorLog.mock.calls, { depth: Infinity });
      expect(logged).not.toContain(sessionId);
      expect(logged).toContain('MongoServerError');
      expect(logged).toContain('11000');
    } finally {
      process.off('unhandledRejection', onUnhandled);
    }
  });

  it('does not replace a response the sign-in check already sent', async () => {
    const handler = vi.fn();
    const res = createRes();

    await withProtection(handler, () => {
      res.status(401).json({ message: 'Authentication required' });
      throw new Error('session store exploded');
    })(createReq(), res);

    expect(res.statusCode).toBe(401);
    expect(res.payload).toEqual({ message: 'Authentication required' });
    expect(handler).not.toHaveBeenCalled();
  });
});
