import { describe, it, expect, vi } from 'vitest';
import util from 'util';
import mongoose from 'mongoose';
import handler from '../db-integrity-checks.js';
import dbConnect from '../db-connect.js';
import { sessionLogId } from '../../../middleware/session-log-id.js';
import { Interaction } from '../../../models/interaction.js';
import { Question } from '../../../models/question.js';
import { Answer } from '../../../models/answer.js';
import { Context } from '../../../models/context.js';
import { SessionState } from '../../../models/sessionState.js';

function createReq(query, method = 'GET') {
  return {
    method,
    query,
    path: '/api/db-integrity-checks',
    user: { role: 'admin', userId: 'admin-test' },
    isAuthenticated: () => true
  };
}

function createRes() {
  return {
    statusCode: 200,
    payload: null,
    setHeader: () => {},
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.payload = payload;
      return this;
    }
  };
}

async function runGet(query) {
  const res = createRes();
  await handler(createReq(query), res);
  return res;
}

describe('db-integrity-checks interactionMissingChildren', () => {
  it('ignores optional null feedback refs and still flags missing required refs', async () => {
    await dbConnect();

    const question = await Question.create({ redactedQuestion: 'Interaction integrity question' });
    const answer = await Answer.create({ content: 'Interaction integrity answer' });
    const context = await Context.create({ department: 'test-department' });
    const missingAnswerId = new mongoose.Types.ObjectId();

    const validInteraction = await Interaction.create({
      question: question._id,
      answer: answer._id,
      context: context._id,
      expertFeedback: null,
      publicFeedback: null,
      autoEval: null
    });

    const missingAnswerInteraction = await Interaction.create({
      question: question._id,
      answer: missingAnswerId,
      context: context._id,
      expertFeedback: null,
      publicFeedback: null,
      autoEval: null
    });

    try {
      const res = await runGet({
        check: 'interactionMissingChildren',
        limit: '10'
      });

      expect(res.statusCode).toBe(200);
      expect(res.payload.check).toBe('interactionMissingChildren');
      expect(res.payload.count).toBeGreaterThan(0);
      expect(res.payload.samples.some(sample => String(sample._id) === String(validInteraction._id))).toBe(false);
    } finally {
      await Interaction.deleteMany({ _id: { $in: [validInteraction._id, missingAnswerInteraction._id] } });
      await Question.deleteMany({ _id: question._id });
      await Answer.deleteMany({ _id: answer._id });
      await Context.deleteMany({ _id: context._id });
    }
  });
});

describe('db-integrity-checks duplicateKeys', () => {
  const rawSessionId = 'raw-sid-9f8e7d6c5b4a3f2e1d0c';

  async function insertDuplicateSessions() {
    await dbConnect();
    await SessionState.init();
    const indexes = await SessionState.collection.indexes();
    const sessionIndex = indexes.find((idx) => idx.key && idx.key.sessionId === 1);
    if (sessionIndex) await SessionState.collection.dropIndex(sessionIndex.name);
    await SessionState.collection.insertMany([
      { sessionId: rawSessionId, status: 'active', chatIds: [], createdAt: new Date(1), lastSeen: new Date(1) },
      { sessionId: rawSessionId, status: 'active', chatIds: [], createdAt: new Date(2), lastSeen: new Date(2) },
    ]);
  }

  async function cleanup() {
    await SessionState.deleteMany({ sessionId: rawSessionId });
    await SessionState.syncIndexes();
  }

  it('does not return the raw session ID in duplicate samples', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    await insertDuplicateSessions();
    try {
      const res = await runGet({ check: 'duplicateKeys', limit: '10' });
      const body = JSON.stringify(res.payload);

      expect(res.statusCode).toBe(200);
      expect(body).not.toContain(rawSessionId);
      expect(body).toContain(sessionLogId(rawSessionId));
      expect(body).toContain('SessionState sessionId');
      expect(util.inspect(error.mock.calls, { depth: Infinity })).not.toContain(rawSessionId);
    } finally {
      error.mockRestore();
      await cleanup();
    }
  });

  it('does not return the raw session ID when reporting removed duplicates', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    await insertDuplicateSessions();
    try {
      const res = createRes();
      await handler(createReq({ action: 'removeDuplicates' }, 'DELETE'), res);
      const body = JSON.stringify(res.payload);

      expect(res.statusCode).toBe(200);
      expect(res.payload.deletedCount).toBeGreaterThanOrEqual(1);
      expect(res.payload.details.join('\n')).toContain(`SessionState sessionId: "${sessionLogId(rawSessionId)}"`);
      expect(body).not.toContain(rawSessionId);
      expect(body).toContain(sessionLogId(rawSessionId));
      expect(util.inspect(error.mock.calls, { depth: Infinity })).not.toContain(rawSessionId);
    } finally {
      error.mockRestore();
      await cleanup();
    }
  });

  // A Mongo error message quotes the stored key. The 500 must keep that text
  // out of the response; the admin page only reads the static message.
  function rejectAggregateWithSessionId(sessionId) {
    const driverError = Object.assign(
      new Error(`E11000 duplicate key error collection: test.sessionstates index: sessionId_1 dup key: { sessionId: "${sessionId}" }`),
      { code: 11000 },
    );
    const aggregate = vi.spyOn(SessionState, 'aggregate').mockReturnValue({
      allowDiskUse() { return this; },
      exec: () => Promise.reject(driverError),
    });
    return aggregate;
  }

  it('does not send the driver message when a check fails', async () => {
    const aggregate = rejectAggregateWithSessionId(rawSessionId);
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const res = await runGet({ check: 'duplicateKeys', limit: '10' });

      expect(res.statusCode).toBe(500);
      expect(res.payload).toEqual({ message: 'Integrity check failed' });
      expect(JSON.stringify(res.payload)).not.toContain(rawSessionId);
      expect(error).toHaveBeenCalledWith('Integrity checks error:', { name: 'Error', code: 11000 });
      expect(util.inspect(error.mock.calls, { depth: Infinity })).not.toContain(rawSessionId);
    } finally {
      aggregate.mockRestore();
      error.mockRestore();
    }
  });

  it('does not send the driver message when removing duplicates fails', async () => {
    const aggregate = rejectAggregateWithSessionId(rawSessionId);
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const res = createRes();
      await handler(createReq({ action: 'removeDuplicates' }, 'DELETE'), res);

      expect(res.statusCode).toBe(500);
      expect(res.payload).toEqual({ message: 'Remove duplicates failed' });
      expect(JSON.stringify(res.payload)).not.toContain(rawSessionId);
      expect(error).toHaveBeenCalledWith('Remove duplicates error:', { name: 'Error', code: 11000 });
      expect(util.inspect(error.mock.calls, { depth: Infinity })).not.toContain(rawSessionId);
    } finally {
      aggregate.mockRestore();
      error.mockRestore();
    }
  });
});
