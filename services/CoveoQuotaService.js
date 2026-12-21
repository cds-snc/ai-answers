import dbConnect from '../api/db/db-connect.js';
import { ServiceCallMetricCounter } from '../models/serviceCallErrorCounter.js';
import { SettingsService } from './SettingsService.js';
import ServerLoggingService from './ServerLoggingService.js';

// Daily cap on requests to the Canada.ca (Coveo) search API (issue #2026).
// Coveo only throttles per second (5 queries a second since December 2026),
// so the daily quota agreed with the Canada.ca search team is enforced here
// until Coveo offers its own. Once it is used up, no request reaches Coveo:
// SearchContextService sends the search to the other provider instead.
//
// Every real HTTP request counts: searches, each retry attempt, and health
// probes. Cache hits never reach Coveo, so they don't count. Days are UTC,
// the same buckets as the technical metrics dashboard.
export const COVEO_DAILY_LIMIT_SETTING = 'search.canadaca.dailyLimit';
export const DEFAULT_COVEO_DAILY_LIMIT = 10000;

const COUNTER = { service: 'search', type: 'canadaca', event: 'request' };
const DUPLICATE_KEY = 11000;

function startOfUtcDay(date) {
  const d = new Date(date);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

function getDailyLimit() {
  const limit = Number(SettingsService.get(COVEO_DAILY_LIMIT_SETTING));
  return Number.isInteger(limit) && limit >= 1 ? limit : DEFAULT_COVEO_DAILY_LIMIT;
}

async function readCount(date) {
  await dbConnect();
  const doc = await ServiceCallMetricCounter.findOne({ date, ...COUNTER }).lean();
  return doc?.count || 0;
}

async function logWarning(message, error) {
  try {
    await ServerLoggingService.warn(message, 'system', error ? { error: error?.message || String(error) } : {});
  } catch (_e) {
    // logging must not throw
  }
}

// Fire and forget: the request that brought the count to the limit must not
// wait on, or fail because of, the email.
function reportLimitReached(limit) {
  console.warn('[CoveoQuota] Daily Canada.ca search limit reached; searches use the other provider until midnight UTC', { limit });
  import('./SystemHealthMonitor.js')
    .then(({ default: monitor }) => monitor.sendCoveoDailyLimitAlert({ limit }))
    .catch((error) => {
      console.error('[CoveoQuota] Daily limit alert failed', { message: error?.message });
    });
}

/**
 * Takes one unit of today's quota. Call it right before each HTTP request to
 * Coveo, and skip the request when it returns false.
 *
 * The increment only matches an existing counter that is under the limit, so
 * the count stops at the limit exactly, across every server. It never upserts:
 * a full counter can't be replaced by a fresh one, whether or not the unique
 * index on (date, service, type, event) exists in the deployed database.
 *
 * The index still matters for one thing: without it, servers racing to create
 * the day's counter could each create one, and the day would allow up to one
 * limit per counter. Check it exists in DocumentDB.
 */
async function tryConsume(now = new Date()) {
  const limit = getDailyLimit();
  const filter = { date: startOfUtcDay(now), ...COUNTER };
  try {
    await dbConnect();
    // Two passes: the first may find no counter for today yet and create it.
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      const doc = await ServiceCallMetricCounter.findOneAndUpdate(
        { ...filter, count: { $lt: limit } },
        { $inc: { count: 1 } },
        { returnDocument: 'after', lean: true }
      );
      if (doc) {
        if (doc.count === limit) reportLimitReached(limit);
        return true;
      }

      // Nothing matched: today's counter is full, or doesn't exist yet.
      const existing = await ServiceCallMetricCounter.findOne(filter).lean();
      if (existing && existing.count >= limit) return false;
      if (!existing) {
        // $setOnInsert never touches an existing counter, so a server that
        // loses this race just increments the winner's on the next pass.
        try {
          await ServiceCallMetricCounter.updateOne(filter, { $setOnInsert: { count: 0 } }, { upsert: true });
        } catch (error) {
          if (error?.code !== DUPLICATE_KEY) throw error;
        }
      }
    }
    // Still not counted after creating the counter: allow the request rather
    // than refuse one while today's count is under the limit.
    await logWarning('Coveo quota counter could not be incremented; allowing request', null);
    return true;
  } catch (error) {
    // Fails open: with the database down the chat can't run anyway, and a
    // counter outage must not be what takes search offline.
    await logWarning('Coveo quota counter failed; allowing request', error);
    return true;
  }
}

async function getUsage(now = new Date()) {
  const limit = getDailyLimit();
  const used = await readCount(startOfUtcDay(now));
  return { used, limit, exhausted: used >= limit };
}

export class CoveoDailyLimitError extends Error {
  constructor() {
    super('Daily Canada.ca search limit reached');
    this.name = 'CoveoDailyLimitError';
    this.code = 'COVEO_DAILY_LIMIT';
  }
}

const CoveoQuotaService = { tryConsume, getUsage, getDailyLimit };
export default CoveoQuotaService;
