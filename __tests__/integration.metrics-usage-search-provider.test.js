import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import getUsageMetrics from '../api/metrics/metrics-usage.js';

import { Chat } from '../models/chat.js';
import { Interaction } from '../models/interaction.js';
import { Context } from '../models/context.js';
import { Answer } from '../models/answer.js';

vi.mock('../middleware/auth.js', async () => ({
    withProtection: (fn) => fn,
    authMiddleware: (req, res, next) => next(),
    adminMiddleware: (req, res, next) => next(),
    partnerOrAdminMiddleware: (req, res, next) => next()
}));

vi.mock('../api/db/db-connect.js', () => ({
    default: async () => { }
}));

const DAY = 24 * 60 * 60 * 1000;
const daysAgo = (n) => new Date(Date.now() - n * DAY);

let seq = 0;
// One chat per call. `used` is the provider that actually searched each
// question (context.searchProvider); `requested` is the chat's provider.
async function seedChat({ requested, used }) {
    const interactions = [];
    for (const provider of used) {
        const context = await Context.create(provider === undefined ? {} : { searchProvider: provider });
        const answer = await Answer.create({ content: 'answer', answerType: 'normal' });
        const interaction = await Interaction.create({
            context: context._id,
            answer: answer._id,
            question: new mongoose.Types.ObjectId(),
        });
        interactions.push(interaction._id);
    }
    seq += 1;
    await Chat.create({ chatId: `chat-${seq}`, interactions, searchProvider: requested, pageLanguage: 'en', createdAt: daysAgo(1) });
}

const call = () => new Promise((resolve) => {
    const res = { status: (code) => ({ json: (data) => resolve({ code, data }) }) };
    getUsageMetrics({ method: 'GET', query: { startDate: daysAgo(30).toISOString(), endDate: new Date().toISOString() } }, res);
});

// A failed search falls over to the other provider, so the
// dashboard counts the provider that actually searched each question.
describe('Integration: usage metrics count the search provider actually used', () => {
    let mongoServer;

    beforeAll(async () => {
        mongoServer = await MongoMemoryServer.create();
        await mongoose.connect(mongoServer.getUri());
    }, 60000);

    afterAll(async () => {
        await mongoose.disconnect();
        await mongoServer.stop();
    });

    it('counts Google searches per question from the context, falling back to the chat', async () => {
        // Canada.ca requested; the second question failed over to Google.
        await seedChat({ requested: 'canadaca', used: ['canadaca', 'google'] });
        // Google requested; the question failed over to Canada.ca.
        await seedChat({ requested: 'google', used: ['canadaca'] });
        // Older rows: a context without a provider uses the chat's.
        await seedChat({ requested: 'google', used: [undefined] });
        await seedChat({ requested: 'canadaca', used: ['', 'google'] });

        const { code, data } = await call();

        expect(code).toBe(200);
        expect(data.metrics.totalQuestions).toBe(6);
        // Per question, by the provider used: 1 + 0 + 1 + 1. Counting the
        // chat's requested provider instead would give 0 + 1 + 1 + 0 = 2.
        expect(data.metrics.totalGoogleSearches).toBe(3);
    });
});
