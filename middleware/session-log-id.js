// A short, stable label for a session that is safe to show or log.
//
// Security review theme 3 / AIA-004: a raw session ID plus a known or leaked
// session secret is enough to forge a session cookie, so the raw ID must never
// leave the server. This label is keyed (it cannot be reversed or matched
// against a cookie without the secret) and stable within a deployment, so it
// still groups rows by session.
//
// The 'session-label:' prefix matters: express-session signs the cookie with
// HMAC-SHA256(secret, id), so hashing the bare ID would show part of the real
// cookie signature.
import crypto from 'crypto';
import { resolveSessionSecret } from './express-session.js';

export function sessionLogId(sessionId) {
  if (!sessionId) return null;
  return crypto
    .createHmac('sha256', resolveSessionSecret())
    .update(`session-label:${sessionId}`)
    .digest('hex')
    .slice(0, 12);
}

// Name and code only. A Mongo duplicate-key error's message (and its stack,
// which starts with that message) includes the stored key. For a session row
// that key is the session ID, so the driver text must not be logged or sent
// to the client.
export function errorLogFields(err) {
  if (!err || typeof err !== 'object') return {};
  const fields = {};
  if (err.name) fields.name = err.name;
  if (err.code !== undefined && err.code !== null) fields.code = err.code;
  return fields;
}
