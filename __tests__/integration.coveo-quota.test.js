import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { ServiceCallMetricCounter } from '../models/serviceCallErrorCounter.js';

vi.mock('../api/db/db-connect.js', () => ({ default: async () => { } }));
vi.mock('../services/SettingsService.js', () => ({
    SettingsService: { get: (key) => (key === 'search.canadaca.dailyLimit' ? '3' : null) },
}));
vi.mock('../services/SystemHealthMonitor.js', () => ({
    default: { sendCoveoDailyLimitAlert: vi.fn(async () => true) },
}));

const { default: CoveoQuotaService } = await import('../services/CoveoQuotaService.js');

// Issue #2026: the daily cap against a real database, with and without the
// unique index (AGENTS.md: a schema index may not exist in production).
describe('Integration: Coveo daily quota', () => {
    let mongoServer;

    beforeAll(async () => {
        mongoServer = await MongoMemoryServer.create();
        await mongoose.connect(mongoServer.getUri());
    }, 60000);

    afterAll(async () => {
        await mongoose.disconnect();
        await mongoServer.stop();
    });

    async function consumeFiveTimes() {
        const results = [];
        for (let i = 0; i < 5; i += 1) results.push(await CoveoQuotaService.tryConsume());
        return results;
    }

    it('allows exactly the limit, then refuses, with one counter for the day', async () => {
        await ServiceCallMetricCounter.syncIndexes();

        expect(await consumeFiveTimes()).toEqual([true, true, true, false, false]);
        const docs = await ServiceCallMetricCounter.find({ event: 'request' }).lean();
        expect(docs).toHaveLength(1);
        expect(docs[0].count).toBe(3);
        await expect(CoveoQuotaService.getUsage()).resolves.toMatchObject({ used: 3, limit: 3, exhausted: true });
    });

    it('still stops at the limit when the unique index is missing', async () => {
        await ServiceCallMetricCounter.collection.dropIndexes();

        expect(await consumeFiveTimes()).toEqual([true, true, true, false, false]);
        const docs = await ServiceCallMetricCounter.find({ event: 'request' }).lean();
        expect(docs).toHaveLength(1);
        expect(docs[0].count).toBe(3);
    });
});
