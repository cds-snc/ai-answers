// Coverage test for /api access control (security review theme 2, phase 1).
//
// Every /api route registered in server.js must either be in PUBLIC_API_ROUTES
// below (with a reason) or turn away a signed-out caller with the 401 that
// middleware/auth.js's authMiddleware sends. A new route that forgets
// withProtection(...) fails here, by name. AIA-001/008/012/023 were all
// handlers that forgot it.
//
// server.js can't be imported (it starts the server), so registrations and
// their handler imports are read from its source. The handlers themselves are
// imported and called for real: most wrap withProtection at call time, so
// calling them is the only way to see the gate.

import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SERVER_DIR = path.resolve(__dirname, '..');
const SERVER_SOURCE = fs.readFileSync(path.join(SERVER_DIR, 'server.js'), 'utf8');

// An ungated handler runs for real here, which is the case this test exists to
// catch. Keep it away from real services: several imported modules load .env,
// and the timeout settles the probe but doesn't stop the handler.
// - The database can't be reached: dbConnect throws, so the probe fails loudly.
// - Outbound keys are placeholders. Set before the handler imports, so dotenv
//   (which never overrides a set variable) can't load the real ones.
//   GCNotifyService also throws on import without a key.
vi.mock('../../api/db/db-connect.js', () => ({
  default: async () => { throw new Error('apiRouteProtection.test: handler reached the database'); },
}));
for (const key of [
  'GC_NOTIFY_API_KEY', 'OPENAI_API_KEY', 'AZURE_OPENAI_API_KEY', 'AZURE_OPENAI_ENDPOINT',
  'ANTHROPIC_API_KEY', 'GOOGLE_API_KEY', 'GOOGLE_SEARCH_ENGINE_ID',
]) {
  vi.stubEnv(key, 'test-placeholder-key');
}
vi.stubEnv('MONGODB_URI', 'mongodb://127.0.0.1:1/apiRouteProtection-test');
vi.stubEnv('DOCDB_URI', '');
afterAll(() => vi.unstubAllEnvs());

// Routes a signed-out caller is allowed to reach. Adding one is a security
// decision: it needs a reason and a reviewer who agrees.
const PUBLIC_API_ROUTES = {
  'GET /api/auth/auth-me': 'AuthContext calls it on every page load; returns 200 {success:false} when signed out',
  'POST /api/auth/auth-login': 'sign-in',
  'POST /api/auth/auth-logout': 'sign-out',
  'POST /api/auth/auth-signup': 'self sign-up, step 1; emails the address, creates no account, same response whether or not one exists',
  'POST /api/auth/auth-signup-complete': 'self sign-up, step 2, from the emailed link; creates an inactive partner (only the very first user becomes an active admin)',
  'POST /api/auth/auth-send-2fa': 'mid-login; acts only on session.pending2FA set by a correct password, takes no email',
  'POST /api/auth/auth-verify-2fa': 'mid-login; acts only on session.pending2FA set by a correct password',
  'POST /api/auth/auth-send-reset': 'forgot-password email',
  'POST /api/auth/auth-reset-password': 'password reset from the emailed link',
  'POST /api/chat/chat-graph-run': 'anonymous public chat (chat session + fingerprint + rate limit)',
  'GET /api/chat/chat-session-availability': 'read cross-origin by the canada.ca banner, no credentials',
  'GET /api/setting/setting-public-handler': 'PUBLIC_SETTING_KEYS only',
  'POST /api/feedback/feedback-persist-public': 'public feedback, bound to the caller\'s chat session (AIA-023)',
};

// Methods each registration is probed with. Express also routes HEAD to
// app.get handlers, and app.all handlers receive every method.
const PROBE_METHODS = {
  GET: ['GET', 'HEAD'],
  ALL: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
};

// import fooHandler from '../api/x/y.js';
function parseHandlerImports(source) {
  const imports = new Map();
  for (const m of source.matchAll(/^import\s+(\w+)\s+from\s+'(\.\.\/api\/[^']+)';/gm)) {
    imports.set(m[1], path.resolve(SERVER_DIR, m[2]));
  }
  return imports;
}

// Removes // and /* */ comments so a path mentioned in a comment isn't counted.
// Naive about // inside strings, which is fine for server.js's route section.
function stripComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

// A route whose path isn't a plain quoted string (a regex, a variable, a
// template literal) can't be read or probed, so it must not exist.
// app.use is checked only for regex and template paths: its first argument is
// usually middleware, which can't be told apart from a path variable.
// NON_STRING_PATH_ALLOWED lists reviewed lines that don't serve /api.
const NON_STRING_PATH_ALLOWED = [
  'app.get(/.*/, (req, res, next) => {', // SPA fallback; calls next() for /api paths
];
function findNonStringPaths(source) {
  const found = [];
  for (const line of source.split('\n')) {
    const m = line.match(/^\s*app\.(get|post|put|patch|delete|all|use|route)\(\s*(.)/);
    if (!m || m[2] === "'" || m[2] === '"') continue;
    if (m[1] === 'use' && m[2] !== '/' && m[2] !== '`') continue;
    if (NON_STRING_PATH_ALLOWED.includes(line.trim())) continue;
    found.push(line.trim());
  }
  return found;
}

// app.get('/api/...', fooHandler);
function parseApiRegistrations(source) {
  const registrations = [];
  const unparsed = [];
  for (const line of source.split('\n')) {
    if (!/^\s*app\.(get|post|put|patch|delete|all)\(\s*['"`]\/api/.test(line)) continue;
    const m = line.match(/^\s*app\.(get|post|put|patch|delete|all)\(\s*'(\/api\/[^']+)'\s*,\s*(\w+)\s*\)\s*;/);
    if (m) {
      registrations.push({ method: m[1].toUpperCase(), path: m[2], handlerName: m[3] });
    } else {
      unparsed.push(line.trim());
    }
  }
  return { registrations, unparsed };
}

function makeSignedOutReq(method, routePath) {
  return {
    method,
    path: routePath,
    url: routePath,
    originalUrl: routePath,
    query: {},
    params: { id: '000000000000000000000000' },
    body: {},
    headers: {},
    cookies: {},
    session: {},
    user: undefined,
    isAuthenticated: () => false,
    get: () => undefined,
    header: () => undefined,
  };
}

// Resolves with { status, body } when the handler ends the response, or with
// { timedOut: true } if it doesn't within the limit (it is probably running
// the real handler against a mock request, which means it isn't gated).
function callHandler(handler, req, timeoutMs = 2000) {
  return new Promise((resolve) => {
    let timer;
    // The timer is cleared only once there is a result, so a handler that
    // returns without responding still times out.
    const done = (result) => {
      clearTimeout(timer);
      resolve(result);
    };
    const res = {
      statusCode: 200,
      headersSent: false,
      status(code) { this.statusCode = code; return this; },
      setHeader() { return this; },
      set() { return this; },
      json(body) { this.headersSent = true; done({ status: this.statusCode, body }); return this; },
      send(body) { this.headersSent = true; done({ status: this.statusCode, body }); return this; },
      end(body) { this.headersSent = true; done({ status: this.statusCode, body }); return this; },
    };
    timer = setTimeout(() => resolve({ timedOut: true }), timeoutMs);
    Promise.resolve()
      .then(() => handler(req, res))
      .catch((error) => done({ threw: error?.message || String(error) }));
  });
}

const handlerImports = parseHandlerImports(SERVER_SOURCE);
const { registrations, unparsed } = parseApiRegistrations(SERVER_SOURCE);
const routeKey = (method, routePath) => `${method} ${routePath}`;

describe('/api route protection coverage', () => {
  it('parses every /api registration in server.js', () => {
    expect(unparsed, 'server.js has /api registrations this test cannot read; keep them as app.<method>(\'/api/...\', importedHandler);').toEqual([]);
    expect(registrations.length).toBeGreaterThan(0);
    // Every '/api/...' path string in server.js must be a registration this
    // test parsed. Catches registrations split across lines, app.use('/api/x', h),
    // app.route('/api/x'), and anything else the line parser would skip silently.
    // (Mount-wide middleware uses '/api' with no trailing slash, so isn't counted.)
    const apiPathStrings = stripComments(SERVER_SOURCE).match(/['"`]\/api\//g) || [];
    expect(
      apiPathStrings.length,
      'server.js mentions more /api/ paths than this test parsed as registrations. '
        + 'Keep each route as one line: app.<method>(\'/api/...\', importedHandler);',
    ).toBe(registrations.length);
  });

  it('has no route registered with a regex, variable or template path', () => {
    expect(
      findNonStringPaths(stripComments(SERVER_SOURCE)),
      'This test can only read quoted paths. Use app.<method>(\'/api/...\', importedHandler); '
        + 'or, for a route that never serves /api, add the line to NON_STRING_PATH_ALLOWED with a reason.',
    ).toEqual([]);
  });

  it('maps every registration to a handler imported from ../api', () => {
    const missing = registrations
      .filter((r) => !handlerImports.has(r.handlerName))
      .map((r) => `${routeKey(r.method, r.path)} -> ${r.handlerName}`);
    expect(missing).toEqual([]);
  });

  it('has no duplicate registrations', () => {
    const keys = registrations.map((r) => routeKey(r.method, r.path));
    const dupes = keys.filter((k, i) => keys.indexOf(k) !== i);
    expect(dupes).toEqual([]);
  });

  it('has no stale public allowlist entries', () => {
    const registered = new Set(registrations.map((r) => routeKey(r.method, r.path)));
    const stale = Object.keys(PUBLIC_API_ROUTES).filter((key) => !registered.has(key));
    expect(stale, 'PUBLIC_API_ROUTES entries that match no route in server.js').toEqual([]);
  });

  it('gives every public allowlist entry a reason', () => {
    const noReason = Object.entries(PUBLIC_API_ROUTES)
      .filter(([, reason]) => typeof reason !== 'string' || reason.trim() === '')
      .map(([key]) => key);
    expect(noReason).toEqual([]);
  });

  describe('every non-public route rejects a signed-out caller', () => {
    const probes = [];
    for (const r of registrations) {
      const methods = PROBE_METHODS[r.method] || [r.method];
      for (const method of methods) {
        const allowlistKey = routeKey(r.method, r.path);
        if (PUBLIC_API_ROUTES[allowlistKey]) continue;
        probes.push({ ...r, probeMethod: method });
      }
    }

    const modules = new Map();
    beforeAll(async () => {
      for (const file of new Set(registrations.map((r) => handlerImports.get(r.handlerName)))) {
        if (!file) continue;
        modules.set(file, (await import(pathToFileURL(file).href)).default);
      }
    }, 60000);

    it.each(probes.map((p) => [`${p.probeMethod} ${p.path}${p.method === 'ALL' ? ' (app.all)' : ''}`, p]))(
      '%s',
      async (_label, probe) => {
        const handler = modules.get(handlerImports.get(probe.handlerName));
        expect(typeof handler, `${probe.handlerName} default export is not a function`).toBe('function');

        const result = await callHandler(handler, makeSignedOutReq(probe.probeMethod, probe.path));
        const failure = `${probe.probeMethod} ${probe.path} is reachable signed out. Wrap its handler in `
          + `withProtection(..., authMiddleware, ...) or, if it really must be public, add it to `
          + `PUBLIC_API_ROUTES with a reason. Got ${JSON.stringify(result)}`;

        // 405 is fine for a method the route wasn't registered for (an app.all
        // handler refusing POST, a GET handler refusing HEAD): the handler stopped
        // before doing any work. For the registered method itself, a 405 means
        // the gate was never exercised, so it fails.
        // An app.all route ('ALL') has no single registered method, so any 405
        // passes here; the test below makes sure at least one method reaches the gate.
        if (result.status === 405 && probe.probeMethod !== probe.method) return;
        expect(result.status, failure).toBe(401);
        expect(result.body, failure).toEqual({ message: 'Authentication required' });
      },
    );

    // Without this, an app.all handler that answers 405 to everything would
    // pass every probe without its gate ever being exercised.
    const allRoutes = registrations.filter(
      (r) => r.method === 'ALL' && !PUBLIC_API_ROUTES[routeKey(r.method, r.path)],
    );
    it.each(allRoutes.map((r) => [r.path, r]))(
      '%s (app.all) answers 401 to at least one method',
      async (_label, route) => {
        const handler = modules.get(handlerImports.get(route.handlerName));
        const results = {};
        for (const method of PROBE_METHODS.ALL) {
          results[method] = await callHandler(handler, makeSignedOutReq(method, route.path));
        }
        const gated = Object.values(results).some(
          (r) => r.status === 401 && r.body?.message === 'Authentication required',
        );
        expect(gated, `${route.path} answered no method with 401. Got ${JSON.stringify(results)}`).toBe(true);
      },
    );
  });
});
