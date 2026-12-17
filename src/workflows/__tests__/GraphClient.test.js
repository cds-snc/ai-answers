import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
// Test-only exception to the "src/ imports only from src/" rule: vitest runs
// this file, the React build never bundles it. It checks the browser's payload
// against the server's graph input allowlist.
import { GRAPH_INPUT_FIELDS } from '../../../agents/graphs/graphInput.js';

const mockFetch = vi.fn();
const mockGetVisitorId = vi.fn();
const mockSendStatusUpdate = vi.fn();

vi.mock('../../utils/apiToUrl.js', () => ({
  getApiUrl: vi.fn(() => '/api/chat/chat-graph-run'),
}));

vi.mock('../../services/AuthService.js', () => ({
  default: {
    fetch: mockFetch,
  },
}));

vi.mock('../../services/SessionService.js', () => ({
  default: {
    getVisitorId: mockGetVisitorId,
  },
}));

vi.mock('../../services/ChatWorkflowService.js', () => ({
  ChatWorkflowService: {
    sendStatusUpdate: mockSendStatusUpdate,
  },
  ShortQueryValidation: class ShortQueryValidation extends Error {},
  RedactionError: class RedactionError extends Error {},
  ChatRunInProgressError: class ChatRunInProgressError extends Error {},
}));

describe('GraphClient', () => {
  let GraphClient;
  let consoleDebugSpy;

  beforeEach(async () => {
    vi.resetModules();
    mockFetch.mockReset();
    mockGetVisitorId.mockReset().mockResolvedValue('visitor-1');
    mockSendStatusUpdate.mockReset();
    consoleDebugSpy = vi.spyOn(console, 'debug').mockImplementation(() => {});
    ({ GraphClient } = await import('../GraphClient.js'));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('logs status payload metadata and still resolves the final result', async () => {
    const encoded = new TextEncoder();
    const bodyText = [
      'event: status',
      'data: {"status":"searching","graph":"GenericGraph","serverSentAt":123,"sequence":1}',
      '',
      'event: result',
      'data: {"answer":{"answerType":"normal","content":"done"}}',
      '',
    ].join('\n');

    const reader = {
      read: vi
        .fn()
        .mockResolvedValueOnce({ done: false, value: encoded.encode(bodyText) })
        .mockResolvedValueOnce({ done: true, value: undefined }),
      cancel: vi.fn().mockResolvedValue(undefined),
    };

    mockFetch.mockResolvedValue({
      ok: true,
      headers: {
        get: vi.fn(() => 'text/event-stream; charset=utf-8'),
      },
      body: {
        getReader: () => reader,
      },
    });

    const client = new GraphClient('GenericGraph');
    const result = await client.processResponse(
      'chat-1',
      'question',
      'message-1',
      [],
      'en',
      '',
      '',
      'gpt-5',
      () => {},
      () => {},
      'google'
    );

    expect(result).toMatchObject({
      answer: {
        answerType: 'normal',
        content: 'done',
      },
    });
    expect(mockSendStatusUpdate).toHaveBeenCalled();

    // The server passes the graph only GRAPH_INPUT_FIELDS
    // (agents/graphs/graphInput.js) and silently drops anything else.
    // historySignature and visitorId are read by the session middleware, and
    // requestedServiceProfile by chat-graph-run, not the graph.
    const sentInput = JSON.parse(mockFetch.mock.calls[0][1].body).input;
    const readBeforeGraph = ['historySignature', 'visitorId', 'requestedServiceProfile'];
    for (const key of Object.keys(sentInput).filter((k) => !readBeforeGraph.includes(k))) {
      expect(GRAPH_INPUT_FIELDS, `input field "${key}"`).toContain(key);
    }

    expect(consoleDebugSpy).toHaveBeenCalledWith(
      '[chat-graph-run status]',
      expect.objectContaining({
        status: 'searching',
        graph: 'GenericGraph',
        serverSentAt: 123,
        sequence: 1,
      })
    );
  });

  it('sends the requested service profile for the server to check', async () => {
    const encoded = new TextEncoder();
    const reader = {
      read: vi
        .fn()
        .mockResolvedValueOnce({ done: false, value: encoded.encode('event: result\ndata: {"answer":{"answerType":"normal","content":"done"}}\n\n') })
        .mockResolvedValueOnce({ done: true, value: undefined }),
      cancel: vi.fn().mockResolvedValue(undefined),
    };
    mockFetch.mockResolvedValue({
      ok: true,
      headers: { get: vi.fn(() => 'text/event-stream; charset=utf-8') },
      body: { getReader: () => reader },
    });

    const client = new GraphClient('GenericGraph');
    await client.processResponse(
      'chat-1', 'question', 'message-1', [], 'en', '', '', 'gpt-5',
      () => {}, () => {}, 'google', null, null, 'canadalogin'
    );

    const sentInput = JSON.parse(mockFetch.mock.calls[0][1].body).input;
    expect(sentInput.requestedServiceProfile).toBe('canadalogin');
  });

  it('parses NDJSON status events and resolves the final result', async () => {
    const encoded = new TextEncoder();
    const bodyText = [
      JSON.stringify({ event: 'status', data: { status: 'buildingContext', graph: 'GenericGraph', sequence: 1 } }),
      JSON.stringify({ event: 'result', data: { answer: { answerType: 'normal', content: 'done' } } }),
      '',
    ].join('\n');

    const reader = {
      read: vi
        .fn()
        .mockResolvedValueOnce({ done: false, value: encoded.encode(bodyText) })
        .mockResolvedValueOnce({ done: true, value: undefined }),
      cancel: vi.fn().mockResolvedValue(undefined),
    };

    mockFetch.mockResolvedValue({
      ok: true,
      headers: {
        get: vi.fn(() => 'application/x-ndjson; charset=utf-8'),
      },
      body: {
        getReader: () => reader,
      },
    });

    const client = new GraphClient('GenericGraph');
    const result = await client.processResponse(
      'chat-1',
      'question',
      'message-1',
      [],
      'en',
      '',
      '',
      'gpt-5',
      () => {},
      () => {},
      'google'
    );

    expect(result).toMatchObject({
      answer: {
        answerType: 'normal',
        content: 'done',
      },
    });
    expect(mockSendStatusUpdate).toHaveBeenCalledWith(expect.any(Function), 'buildingContext');
    expect(consoleDebugSpy).toHaveBeenCalledWith(
      '[chat-graph-run status]',
      expect.objectContaining({
        status: 'buildingContext',
        graph: 'GenericGraph',
        sequence: 1,
      })
    );
  });
});
