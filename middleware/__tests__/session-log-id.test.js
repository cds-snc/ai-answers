import { describe, it, expect } from 'vitest';
import crypto from 'crypto';
import { sessionLogId } from '../session-log-id.js';
import { resolveSessionSecret } from '../express-session.js';

describe('sessionLogId', () => {
  const rawId = 'raw-sid-9f8e7d6c5b4a3f2e1d0c';

  it('is deterministic for the same session', () => {
    expect(sessionLogId(rawId)).toBe(sessionLogId(rawId));
  });

  it('is a 12-character hex string that does not contain the raw ID', () => {
    const label = sessionLogId(rawId);
    expect(label).toMatch(/^[0-9a-f]{12}$/);
    expect(label).not.toContain(rawId);
    expect(rawId).not.toContain(label);
  });

  it('differs between sessions', () => {
    expect(sessionLogId(rawId)).not.toBe(sessionLogId(`${rawId}x`));
  });

  it('is not a prefix of the cookie signature, HMAC(secret, id)', () => {
    const secret = resolveSessionSecret();
    const signatureHex = crypto.createHmac('sha256', secret).update(rawId).digest('hex');
    expect(signatureHex.startsWith(sessionLogId(rawId))).toBe(false);
  });

  it('returns null for a missing ID', () => {
    expect(sessionLogId(undefined)).toBeNull();
  });
});
