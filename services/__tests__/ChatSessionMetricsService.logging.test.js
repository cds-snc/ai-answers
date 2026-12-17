// Security review theme 3 / AIA-004: never log the raw session ID.
import { describe, it, expect, vi, afterEach } from 'vitest';
import util from 'util';

vi.mock('../../api/db/db-connect.js', () => ({ default: vi.fn() }));
vi.mock('../../models/sessionState.js', () => ({ SessionState: {} }));

const { default: ChatSessionMetricsService } = await import('../ChatSessionMetricsService.js');
const { SessionState } = await import('../../models/sessionState.js');

const RAW_SESSION_ID = 'raw-sid-9f8e7d6c5b4a3f2e1d0c';

// A duplicate-key error's message includes the stored session ID. A plain
// Error does not, so it would not catch a log that prints err.message.
function duplicateKeyError(sessionId) {
  const err = new Error(
    `E11000 duplicate key error collection: sessionstates index: sessionId_1 dup key: { sessionId: "${sessionId}" }`,
  );
  err.name = 'MongoServerError';
  err.code = 11000;
  return err;
}

function logged(spy) {
  return spy.mock.calls.map((args) => util.inspect(args, { depth: Infinity })).join('\n');
}

async function withMongoMetrics(run) {
  const previous = process.env.METRICS_TYPE;
  process.env.METRICS_TYPE = 'mongodb';
  ChatSessionMetricsService.metricsBuffer.clear();
  ChatSessionMetricsService.chatToSession.clear();
  try {
    await run();
  } finally {
    if (previous === undefined) delete process.env.METRICS_TYPE;
    else process.env.METRICS_TYPE = previous;
  }
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('ChatSessionMetricsService.registerChat logging', () => {
  it('does not log the session ID', () => {
    const debug = vi.spyOn(console, 'debug').mockImplementation(() => {});
    ChatSessionMetricsService.registerChat(RAW_SESSION_ID, 'chat-1');

    expect(debug).toHaveBeenCalled();
    const output = logged(debug);
    expect(output).not.toContain(RAW_SESSION_ID);
    expect(output).toContain('chat-1');
  });
});

describe('ChatSessionMetricsService error logging', () => {
  it('does not log the session ID when flushing metrics fails', async () => {
    SessionState.findOneAndUpdate = vi.fn().mockRejectedValue(duplicateKeyError(RAW_SESSION_ID));
    SessionState.updateMany = vi.fn().mockResolvedValue({});
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});

    await withMongoMetrics(async () => {
      ChatSessionMetricsService.registerChat(RAW_SESSION_ID, 'chat-flush');
      await ChatSessionMetricsService.flushMetrics();
    });

    expect(error).toHaveBeenCalledWith('Error flushing metrics', { name: 'MongoServerError', code: 11000 });
    expect(logged(error)).not.toContain(RAW_SESSION_ID);
  });

  it('does not log the session ID when session cleanup fails', async () => {
    SessionState.updateMany = vi.fn().mockRejectedValue(duplicateKeyError(RAW_SESSION_ID));
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});

    await withMongoMetrics(async () => {
      ChatSessionMetricsService.registerChat(RAW_SESSION_ID, 'chat-prune');
      ChatSessionMetricsService.metricsBuffer.get(RAW_SESSION_ID).lastSeen = 0;
      await ChatSessionMetricsService.pruneStaleSessions();
    });

    expect(error).toHaveBeenCalledWith(
      'Error in session archival/cleanup (mongo)',
      { name: 'MongoServerError', code: 11000 },
    );
    expect(logged(error)).not.toContain(RAW_SESSION_ID);
  });

  it('does not log the session ID when loading session documents fails', async () => {
    SessionState.find = vi.fn(() => {
      throw duplicateKeyError(RAW_SESSION_ID);
    });
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});

    await withMongoMetrics(async () => {
      ChatSessionMetricsService.registerChat(RAW_SESSION_ID, 'chat-summary');
      const summary = await ChatSessionMetricsService.getSummary();
      expect(JSON.stringify(summary)).not.toContain(RAW_SESSION_ID);
    });

    expect(error).toHaveBeenCalledWith(
      '[ChatSessionMetricsService] getSummary - failed to load session documents',
      { name: 'MongoServerError', code: 11000 },
    );
    expect(logged(error)).not.toContain(RAW_SESSION_ID);
  });
});
