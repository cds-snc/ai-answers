// Security review theme 3 / AIA-004: never log the raw session ID.
import { describe, it, expect, vi, afterEach } from 'vitest';
import util from 'util';

vi.mock('../../api/db/db-connect.js', () => ({ default: vi.fn() }));
vi.mock('../../models/sessionState.js', () => ({ SessionState: {} }));

const { default: ChatSessionMetricsService } = await import('../ChatSessionMetricsService.js');

afterEach(() => {
  vi.restoreAllMocks();
});

describe('ChatSessionMetricsService.registerChat logging', () => {
  it('does not log the session ID', () => {
    const debug = vi.spyOn(console, 'debug').mockImplementation(() => {});
    const rawSessionId = 'raw-sid-9f8e7d6c5b4a3f2e1d0c';

    ChatSessionMetricsService.registerChat(rawSessionId, 'chat-1');

    expect(debug).toHaveBeenCalled();
    const output = debug.mock.calls.map((args) => util.inspect(args, { depth: Infinity })).join('\n');
    expect(output).not.toContain(rawSessionId);
    expect(output).toContain('chat-1');
  });
});
