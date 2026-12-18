import { describe, expect, it, vi } from 'vitest';

const mockGetUsage = vi.hoisted(() => vi.fn());

vi.mock('../../../services/CoveoQuotaService.js', () => ({
  default: { getUsage: mockGetUsage },
}));
vi.mock('../../../middleware/auth.js', () => ({
  authMiddleware: vi.fn(),
  adminMiddleware: vi.fn(),
  withProtection: (fn) => fn,
}));

import handler from '../setting-search-usage.js';

const makeResponse = () => ({
  status: vi.fn().mockReturnThis(),
  json: vi.fn().mockReturnThis(),
  setHeader: vi.fn(),
});

describe('setting-search-usage handler', () => {
  it('returns today\'s Canada.ca request count and limit', async () => {
    mockGetUsage.mockResolvedValue({ used: 42, limit: 10000, exhausted: false });
    const res = makeResponse();

    await handler({ method: 'GET' }, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ used: 42, limit: 10000 });
  });

  it('returns 500 without the error text when the count cannot be read', async () => {
    mockGetUsage.mockRejectedValue(new Error('db down: secret host'));
    const res = makeResponse();

    await handler({ method: 'GET' }, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: 'Failed to read search usage' });
  });

  it('rejects other methods', async () => {
    const res = makeResponse();
    await handler({ method: 'POST' }, res);
    expect(res.status).toHaveBeenCalledWith(405);
  });
});
