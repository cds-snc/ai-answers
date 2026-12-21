import { beforeEach, describe, expect, it, vi } from 'vitest';

const dbConnectMock = vi.fn();
const findOneAndUpdateMock = vi.fn();
const findOneMock = vi.fn();
const updateOneMock = vi.fn();
const sendAlertMock = vi.fn();
const settingsCache = {};

vi.mock('../../api/db/db-connect.js', () => ({
  __esModule: true,
  default: dbConnectMock,
}));

vi.mock('../../models/serviceCallErrorCounter.js', () => ({
  __esModule: true,
  ServiceCallMetricCounter: {
    findOneAndUpdate: (...args) => findOneAndUpdateMock(...args),
    findOne: (...args) => findOneMock(...args),
    updateOne: (...args) => updateOneMock(...args),
  },
  default: {},
}));

vi.mock('../SettingsService.js', () => ({
  __esModule: true,
  SettingsService: { get: (key) => (key in settingsCache ? settingsCache[key] : null) },
}));

vi.mock('../ServerLoggingService.js', () => ({
  __esModule: true,
  default: { warn: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

vi.mock('../SystemHealthMonitor.js', () => ({
  __esModule: true,
  default: { sendCoveoDailyLimitAlert: (...args) => sendAlertMock(...args) },
}));

const duplicateKeyError = () => Object.assign(new Error('E11000 duplicate key'), { code: 11000 });

let CoveoQuotaService;

beforeEach(async () => {
  vi.clearAllMocks();
  for (const key of Object.keys(settingsCache)) delete settingsCache[key];
  settingsCache['search.canadaca.dailyLimit'] = '3';
  sendAlertMock.mockResolvedValue(true);
  ({ default: CoveoQuotaService } = await import('../CoveoQuotaService.js'));
});

const counter = (count) => ({ lean: async () => (count === null ? null : { count }) });

describe('CoveoQuotaService.tryConsume', () => {
  it('increments today\'s counter only while it is under the limit, without upserting', async () => {
    findOneAndUpdateMock.mockResolvedValue({ count: 1 });
    const now = new Date('2026-12-09T23:30:00Z');

    await expect(CoveoQuotaService.tryConsume(now)).resolves.toBe(true);

    const [filter, update, options] = findOneAndUpdateMock.mock.calls[0];
    expect(filter).toEqual({
      date: new Date('2026-12-09T00:00:00Z'),
      service: 'search',
      type: 'canadaca',
      event: 'request',
      count: { $lt: 3 },
    });
    expect(update).toEqual({ $inc: { count: 1 } });
    expect(options).toMatchObject({ returnDocument: 'after', lean: true });
    expect(options.upsert).toBeUndefined();
    expect(updateOneMock).not.toHaveBeenCalled();
  });

  it('refuses once today\'s counter is full, without creating another one', async () => {
    findOneAndUpdateMock.mockResolvedValue(null);
    findOneMock.mockReturnValue(counter(3));

    await expect(CoveoQuotaService.tryConsume()).resolves.toBe(false);
    expect(updateOneMock).not.toHaveBeenCalled();
  });

  it('creates the day\'s counter on the first request, then counts it', async () => {
    findOneAndUpdateMock.mockResolvedValueOnce(null).mockResolvedValueOnce({ count: 1 });
    findOneMock.mockReturnValue(counter(null));
    updateOneMock.mockResolvedValue({});

    await expect(CoveoQuotaService.tryConsume()).resolves.toBe(true);

    const [filter, update, options] = updateOneMock.mock.calls[0];
    expect(filter).toMatchObject({ service: 'search', type: 'canadaca', event: 'request' });
    expect(filter.count).toBeUndefined();
    expect(update).toEqual({ $setOnInsert: { count: 0 } });
    expect(options).toEqual({ upsert: true });
    expect(findOneAndUpdateMock).toHaveBeenCalledTimes(2);
  });

  it('counts against the winner\'s counter when another server created it first', async () => {
    findOneAndUpdateMock.mockResolvedValueOnce(null).mockResolvedValueOnce({ count: 2 });
    findOneMock.mockReturnValue(counter(null));
    updateOneMock.mockRejectedValue(duplicateKeyError());

    await expect(CoveoQuotaService.tryConsume()).resolves.toBe(true);
  });

  it('allows the request rather than refuse one while the count is under the limit', async () => {
    findOneAndUpdateMock.mockResolvedValue(null);
    findOneMock.mockReturnValue(counter(1));

    await expect(CoveoQuotaService.tryConsume()).resolves.toBe(true);
  });

  it('sends one alert from the request that uses the last unit', async () => {
    findOneAndUpdateMock.mockResolvedValueOnce({ count: 2 }).mockResolvedValueOnce({ count: 3 });

    await CoveoQuotaService.tryConsume();
    expect(sendAlertMock).not.toHaveBeenCalled();

    await CoveoQuotaService.tryConsume();
    await vi.waitFor(() => expect(sendAlertMock).toHaveBeenCalledWith({ limit: 3 }));
  });

  it('allows the request when the counter cannot be written (database outage)', async () => {
    findOneAndUpdateMock.mockRejectedValue(new Error('connection refused'));

    await expect(CoveoQuotaService.tryConsume()).resolves.toBe(true);
  });

  it('uses the 10,000 default when the setting is missing or not a positive whole number', async () => {
    findOneAndUpdateMock.mockResolvedValue({ count: 1 });
    for (const value of [null, '0', '-5', '2.5', 'abc']) {
      if (value === null) delete settingsCache['search.canadaca.dailyLimit'];
      else settingsCache['search.canadaca.dailyLimit'] = value;
      await CoveoQuotaService.tryConsume();
      expect(findOneAndUpdateMock.mock.lastCall[0].count).toEqual({ $lt: 10000 });
    }
  });
});

describe('CoveoQuotaService.getUsage', () => {
  it('reports today\'s count against the limit', async () => {
    findOneMock.mockReturnValue({ lean: async () => ({ count: 2 }) });
    await expect(CoveoQuotaService.getUsage()).resolves.toEqual({ used: 2, limit: 3, exhausted: false });

    findOneMock.mockReturnValue({ lean: async () => ({ count: 3 }) });
    await expect(CoveoQuotaService.getUsage()).resolves.toEqual({ used: 3, limit: 3, exhausted: true });
  });

  it('reports zero before the first request of the day', async () => {
    findOneMock.mockReturnValue({ lean: async () => null });
    await expect(CoveoQuotaService.getUsage()).resolves.toEqual({ used: 0, limit: 3, exhausted: false });
  });

});
