// Security review theme 3 / AIA-004: a logged session ID plus a known or leaked
// session secret is enough to forge a session cookie. This guard fails if any
// server-side log call passes a session ID. If a log ever needs to correlate
// requests, use sessionLogId() from middleware/session-log-id.js, never the
// raw ID, the cookie, or an unkeyed hash.
//
// It matches names only and does not follow data flow: a variable that holds
// the ID under another name (e.g. the rate limiter's `key`, which is
// `session:<id>`) gets past it.
import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DIRS = ['api', 'middleware', 'services', 'server', 'agents'];
const SKIP_DIRS = new Set(['node_modules', '__tests__']);
const LOG_CALL = /\b(?:console|ServerLoggingService)\.\w+\s*\(/g;
const SESSION_ID = /sessionID|sessionId|session\.id\b|connect\.sid/;

function listJsFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) out.push(...listJsFiles(full));
    } else if (entry.name.endsWith('.js') && !entry.name.endsWith('.test.js')) {
      out.push(full);
    }
  }
  return out;
}

// The text from the opening paren to its matching close paren, so multi-line
// object literals are included. Parens inside quotes and template literals are
// skipped, so `console.log("done :)", { sessionId })` is still caught. Good
// enough for a guard; not a JS parser (`${...}` and regex literals are not
// handled).
export function callArgs(source, openParenIndex) {
  let depth = 0;
  let quote = null;
  for (let i = openParenIndex; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'" || ch === '`') {
      quote = ch;
    } else if (ch === '(') {
      depth++;
    } else if (ch === ')' && --depth === 0) {
      return source.slice(openParenIndex, i + 1);
    }
  }
  return source.slice(openParenIndex);
}

describe('callArgs', () => {
  it('ignores parens inside strings', () => {
    const src = 'console.log("done :)", { sessionId }); next();';
    expect(callArgs(src, src.indexOf('('))).toBe('("done :)", { sessionId })');
  });

  it('does not run past an unbalanced paren in a string', () => {
    const src = "console.warn('retry (attempt', n); other(sessionId);";
    expect(callArgs(src, src.indexOf('('))).toBe("('retry (attempt', n)");
  });
});

describe('server-side logs never include a session ID', () => {
  it('no console.* or ServerLoggingService call references a session ID', () => {
    const offenders = [];
    for (const dir of DIRS) {
      for (const file of listJsFiles(path.join(ROOT, dir))) {
        const source = fs.readFileSync(file, 'utf8');
        for (const match of source.matchAll(LOG_CALL)) {
          const args = callArgs(source, match.index + match[0].length - 1);
          if (SESSION_ID.test(args)) {
            const line = source.slice(0, match.index).split('\n').length;
            offenders.push(`${path.relative(ROOT, file)}:${line}`);
          }
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});
