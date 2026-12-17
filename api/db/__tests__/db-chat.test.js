import { describe, it, expect, vi } from 'vitest';
import { getServiceProfile } from '../../../config/service-profiles.js';

vi.mock('../db-connect.js', () => ({ default: vi.fn() }));
vi.mock('../../../middleware/auth.js', () => ({
  authMiddleware: vi.fn(),
  partnerOrAdminMiddleware: vi.fn(),
  withProtection: (handler) => handler,
}));
const chatDoc = { chatId: 'chat-1', interactions: [], serviceProfileId: 'default' };
vi.mock('../../../models/chat.js', () => ({
  Chat: { findOne: vi.fn(() => ({ populate: vi.fn(() => Promise.resolve(chatDoc)) })) },
}));

const { default: handler } = await import('../db-chat.js');

const createResponse = () => {
  const res = {};
  res.status = vi.fn((code) => { res.statusCode = code; return res; });
  res.json = vi.fn((body) => { res.body = body; return res; });
  return res;
};

describe('db-chat', () => {
  // A ?chat= link reopens a chat live; the client has no copy of the cap.
  it('returns the chat\'s turn cap with the chat', async () => {
    const res = createResponse();

    await handler({ method: 'GET', query: { chatId: 'chat-1' } }, res);

    expect(res.statusCode).toBe(200);
    expect(res.body.chat).toBe(chatDoc);
    expect(res.body.maxTurns).toBe(getServiceProfile('default').maxTurns);
  });

  it('returns the cap of the profile the chat started with', async () => {
    chatDoc.serviceProfileId = 'canadalogin';
    const res = createResponse();

    await handler({ method: 'GET', query: { chatId: 'chat-1' } }, res);

    expect(res.body.maxTurns).toBe(getServiceProfile('canadalogin').maxTurns);
    chatDoc.serviceProfileId = 'default';
  });
});
