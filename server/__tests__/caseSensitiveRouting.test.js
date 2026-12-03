import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import botFingerprintPresence from '../../middleware/bot-fingerprint-presence.js';

// AIA-003: Express matches routes case-insensitively by default, so
// POST /API/CHAT/CHAT-GRAPH-RUN used to reach the chat handler while the
// middleware that looks for the lower-case path (fingerprint check, run lock,
// anonymous budget) let it through. server.js turns on case-sensitive routing
// to close that. server.js can't be imported in a test (it connects to the
// database and listens on start-up), so this file checks the setting in its
// source and then runs a real Express app with the same setting and the real
// fingerprint middleware.

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const serverSource = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf8');

describe('server.js routing setup', () => {
  it('turns on case-sensitive routing before the first app.use', () => {
    const settingIndex = serverSource.indexOf("app.set('case sensitive routing', true)");
    const firstUseIndex = serverSource.indexOf('app.use(');
    expect(settingIndex).toBeGreaterThan(-1);
    expect(firstUseIndex).toBeGreaterThan(-1);
    // The router is created on the first app.use; a setting made after that is ignored.
    expect(settingIndex).toBeLessThan(firstUseIndex);
  });
});

describe('case-sensitive routing with the real fingerprint middleware', () => {
  let server;
  let baseUrl;
  let handlerCalls = 0;

  beforeAll(async () => {
    const app = express();
    app.set('case sensitive routing', true);
    app.use('/api', botFingerprintPresence);
    app.post('/api/chat/chat-graph-run', (req, res) => {
      handlerCalls += 1;
      res.status(200).send('handler');
    });
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  afterAll(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  const post = (urlPath) => fetch(`${baseUrl}${urlPath}`, { method: 'POST' });

  it('refuses the lower-case path without a session at the fingerprint check', async () => {
    handlerCalls = 0;
    const res = await post('/api/chat/chat-graph-run');
    expect(res.status).toBe(403);
    expect(handlerCalls).toBe(0);
  });

  it('returns 404 for an upper-case /API path, which skips every /api middleware', async () => {
    handlerCalls = 0;
    const res = await post('/API/CHAT/CHAT-GRAPH-RUN');
    expect(res.status).toBe(404);
    expect(handlerCalls).toBe(0);
  });

  // These still match the /api mount, so the fingerprint check refuses them
  // (403) before routing would return 404. Either way the handler never runs.
  it.each([
    '/api/CHAT/chat-graph-run',
    '/api/chat/Chat-Graph-Run',
  ])('never reaches the chat handler for %s', async (urlPath) => {
    handlerCalls = 0;
    const res = await post(urlPath);
    expect([403, 404]).toContain(res.status);
    expect(handlerCalls).toBe(0);
  });
});

describe('fingerprint check without case-sensitive routing', () => {
  // Defence in depth: if the routing setting is ever removed, the fingerprint
  // check still has to catch a mixed-case path.
  it('blocks a mixed-case chat path that has no session', async () => {
    const res = {
      statusCode: 200,
      headers: {},
      setHeader(name, value) { this.headers[name] = value; },
      end(body) { this.body = body; },
    };
    let nextCalled = false;
    await botFingerprintPresence(
      { originalUrl: '/API/Chat/CHAT-GRAPH-RUN', url: '/API/Chat/CHAT-GRAPH-RUN', headers: {} },
      res,
      () => { nextCalled = true; }
    );
    expect(nextCalled).toBe(false);
    expect(res.statusCode).toBe(403);
  });
});
