import { RateLimiterMemory, RateLimiterRedis } from 'rate-limiter-flexible';
import { createClient } from 'redis';
import crypto from 'crypto';
import { SettingsService } from '../services/SettingsService.js';
import { errorLogFields } from './session-log-id.js';

// Internal reset hook (will be set when middleware initializes)
let internalResetFn = async () => { };

// Exported helper to force a reset from other modules (admin endpoint/tests)
export async function resetRateLimiters() {
  return internalResetFn();
}

function normalizePersistence(value) {
  const norm = (String(value || '')).toLowerCase();
  if (norm === 'redis') return 'redis';
  return 'memory';
}

function toBoolean(value, defaultValue = true) {
  if (value === undefined || value === null || value === '') return defaultValue;
  if (typeof value === 'boolean') return value;
  const norm = String(value).trim().toLowerCase();
  if (['true', '1', 'yes', 'on'].includes(norm)) return true;
  if (['false', '0', 'no', 'off'].includes(norm)) return false;
  return defaultValue;
}

// AIA-003: one budget that every anonymous chat run on the site draws from.
// The per-browser bucket below is keyed on a cookie and a fingerprint the
// client chooses, and many visitors can share one network address, so no
// per-visitor limit can cap the total. The defaults leave room for a demo or
// training session (30 people asking 3 questions in 10 minutes is 90). Tighten
// them in Settings once real traffic is known. Signed-in users are exempt.
export const DEFAULT_ANONYMOUS_CHAT_RUN_BUDGET = 300;
export const DEFAULT_ANONYMOUS_CHAT_RUN_BUDGET_WINDOW_MINUTES = 10;
const ANONYMOUS_CHAT_RUN_BUDGET_KEY = 'anonymous-chat-runs';

function positiveNumber(value, fallback) {
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

// Exported helper to read the current limiter-related settings from cache/env
export function getRateLimiterConfig() {
  const persistenceNow = normalizePersistence(_getSetting(['session.rateLimitPersistence', 'SESSION_RATE_LIMIT_PERSISTENCE']) || process.env.SESSION_RATE_LIMIT_PERSISTENCE || 'memory');
  const publicCapacityNow = Number(_getSetting(['session.rateLimitCapacity', 'SESSION_RATE_LIMIT_CAPACITY']) || process.env.SESSION_RATE_LIMIT_CAPACITY || '60');
  const authenticatedCapacityNow = Number(_getSetting(['session.authenticatedRateLimitCapacity', 'SESSION_AUTHENTICATED_RATE_LIMIT_CAPACITY']) || process.env.SESSION_AUTHENTICATED_RATE_LIMIT_CAPACITY || '300');

  // Read refill rates (tokens per minute)
  const publicRefillNow = Number(_getSetting(['session.rateLimitRefillPerSec', 'SESSION_RATE_LIMIT_REFILL']) || process.env.SESSION_RATE_LIMIT_REFILL || '60');
  const authenticatedRefillNow = Number(_getSetting(['session.authenticatedRateLimitRefillPerSec', 'SESSION_AUTHENTICATED_RATE_LIMIT_REFILL']) || process.env.SESSION_AUTHENTICATED_RATE_LIMIT_REFILL || '300');
  const singleAnonymousChatRunEnabled = toBoolean(_getSetting(['session.singleAnonymousChatRunEnabled', 'SESSION_SINGLE_ANONYMOUS_CHAT_RUN_ENABLED']) || process.env.SESSION_SINGLE_ANONYMOUS_CHAT_RUN_ENABLED, true);
  const anonymousChatRunBudget = Number(_getSetting(['session.anonymousChatRunBudget', 'SESSION_ANONYMOUS_CHAT_RUN_BUDGET']) || process.env.SESSION_ANONYMOUS_CHAT_RUN_BUDGET || DEFAULT_ANONYMOUS_CHAT_RUN_BUDGET);
  const anonymousChatRunBudgetWindowMinutes = Number(_getSetting(['session.anonymousChatRunBudgetWindowMinutes', 'SESSION_ANONYMOUS_CHAT_RUN_BUDGET_WINDOW_MINUTES']) || process.env.SESSION_ANONYMOUS_CHAT_RUN_BUDGET_WINDOW_MINUTES || DEFAULT_ANONYMOUS_CHAT_RUN_BUDGET_WINDOW_MINUTES);

  return {
    persistence: persistenceNow,
    publicCapacity: publicCapacityNow,
    publicRefill: publicRefillNow,
    authenticatedCapacity: authenticatedCapacityNow,
    authenticatedRefill: authenticatedRefillNow,
    singleAnonymousChatRunEnabled,
    anonymousChatRunBudget,
    anonymousChatRunBudgetWindowMinutes
  };
}

const _getSetting = (keys) => {
  for (const k of keys) {
    const v = SettingsService.get(k);
    if (typeof v !== 'undefined' && v !== null && v !== '') return v;
  }
  return undefined;
};

// Expose limiters logic/state for monitoring
export const rateLimiters = { public: null, authenticated: null, anonymousBudget: null };

// Internal promise identifying if the middleware is ready
let middlewarePromise = null;
const activeAnonymousChatRuns = new Set();

// Passport sets req.user only after deserializeUser accepts an active account
// (config/passport.js). A passport blob left on the session is not enough:
// counting it would grant the signed-in quota and skip the anonymous limits.
function accountId(user) {
  const id = user?.userId;
  if (typeof id !== 'string') return null;
  const trimmed = id.trim();
  if (!trimmed || trimmed.length > 128) return null;
  return trimmed;
}

/**
 * The bucket one request is charged to.
 * Signed in: the account, so a new session for the same account stays in the
 * same bucket. Anonymous: the browser (hashed fingerprint, else session id).
 * The client chooses both, so that bucket only shares capacity fairly between
 * well-behaved browsers. An anonymous chat run is also charged to the
 * site-wide budget (chargesAnonymousBudget), which no client can reset.
 */
export function buildRateLimiterIdentity(req) {
  const userId = accountId(req?.user);
  if (userId) {
    return { key: `user:${userId}`, keyType: 'auth', authenticated: true, chargesAnonymousBudget: false };
  }

  const anonymous = { authenticated: false, chargesAnonymousBudget: isChatGraphRun(req) };

  const visitorId = req?.session?.visitorId;
  if (visitorId) {
    return { ...anonymous, key: `visitor:${visitorId}`, keyType: 'visitor' };
  }

  if (req && req.sessionID) {
    return { ...anonymous, key: `session:${req.sessionID}`, keyType: 'session' };
  }

  if (req && req.ip) {
    return { ...anonymous, key: `ip:${req.ip}`, keyType: 'ip' };
  }

  return { ...anonymous, key: 'unknown', keyType: 'unknown' };
}

// Exactly one refused request per window sees the count at budget + 1: Redis
// increments atomically, and in memory each server task keeps its own count.
// So this logs and alerts once per window with no extra state. Fire and
// forget: the refusal must not wait on, or fail because of, the email.
function reportFirstAnonymousBudgetRefusal(rej, limiter) {
  if (typeof rej?.consumedPoints !== 'number' || rej.consumedPoints !== limiter.points + 1) return;
  const details = { budget: limiter.points, windowMinutes: limiter.duration / 60 };
  console.warn('[RateLimiter] Anonymous chat budget used up; anonymous chat runs are refused until the window resets', details);
  import('../services/SystemHealthMonitor.js')
    .then(({ default: monitor }) => monitor.sendAnonymousChatBudgetAlert(details))
    .catch((err) => {
      console.error('[RateLimiter] Anonymous chat budget alert failed', { message: err?.message });
    });
}

// Lower-cased because Express routes are case-insensitive by default: without
// it, /API/CHAT/CHAT-GRAPH-RUN reached the chat handler with no run lock and no
// budget charge. server/server.js also turns on case-sensitive routing; this
// check must not depend on that (AIA-003).
function isChatGraphRun(req) {
  return req?.method === 'POST'
    && String(req.originalUrl || req.url || '').toLowerCase().includes('/api/chat/chat-graph-run');
}

async function acquireAnonymousChatRun({ req, key, persistence, redisClient }) {
  if (!isChatGraphRun(req)) return () => {};

  const lockKey = `aianswers:chat-run:${key}`;
  if (persistence === 'redis') {
    const lockToken = crypto.randomUUID();
    const acquired = await redisClient.set(lockKey, lockToken, { NX: true, EX: 300 });
    if (acquired !== 'OK') return null;
    return () => {
      redisClient.eval(
        'if redis.call("get", KEYS[1]) == ARGV[1] then return redis.call("del", KEYS[1]) else return 0 end',
        { keys: [lockKey], arguments: [lockToken] },
      ).catch((err) => {
        // The reply can quote the lock key, and that key contains the session ID.
        console.error('[RateLimiter] Failed to release Redis chat-run lock', errorLogFields(err));
      });
    };
  }

  if (activeAnonymousChatRuns.has(lockKey)) return null;
  activeAnonymousChatRuns.add(lockKey);
  return () => {
    activeAnonymousChatRuns.delete(lockKey);
  };
}

/**
 * Core function to build the actual rate limiter middleware function.
 * This is now internal and called by verify/init logic.
 */
async function buildMiddlewareInternal() {
  const persistence = normalizePersistence(_getSetting(['session.rateLimitPersistence', 'SESSION_RATE_LIMIT_PERSISTENCE']) || process.env.SESSION_RATE_LIMIT_PERSISTENCE || 'memory');

  const publicCapacity = Number(_getSetting(['session.rateLimitCapacity', 'SESSION_RATE_LIMIT_CAPACITY']) || process.env.SESSION_RATE_LIMIT_CAPACITY || '60');
  const publicRefill = Number(_getSetting(['session.rateLimitRefillPerSec', 'SESSION_RATE_LIMIT_REFILL']) || process.env.SESSION_RATE_LIMIT_REFILL || '60');
  const authenticatedCapacity = Number(_getSetting(['session.authenticatedRateLimitCapacity', 'SESSION_AUTHENTICATED_RATE_LIMIT_CAPACITY']) || process.env.SESSION_AUTHENTICATED_RATE_LIMIT_CAPACITY || '300');
  const authenticatedRefill = Number(_getSetting(['session.authenticatedRateLimitRefillPerSec', 'SESSION_AUTHENTICATED_RATE_LIMIT_REFILL']) || process.env.SESSION_AUTHENTICATED_RATE_LIMIT_REFILL || '300');

  let publicLimiter;
  let authenticatedLimiter;
  let anonymousBudgetLimiter;
  let redisClient;

  // Track current configuration so we can hot-swap when settings change
  const initialConfig = getRateLimiterConfig();
  let currentConfig = {
    persistence,
    publicCapacity,
    publicRefill,
    authenticatedCapacity,
    authenticatedRefill,
    singleAnonymousChatRunEnabled: initialConfig.singleAnonymousChatRunEnabled,
    anonymousChatRunBudget: initialConfig.anonymousChatRunBudget,
    anonymousChatRunBudgetWindowMinutes: initialConfig.anonymousChatRunBudgetWindowMinutes
  };

  // Helper to calculate duration based on capacity and refill rate (tokens/min)
  const calculateDuration = (capacity, refill) => {
    if (!refill || refill <= 0) return 60; // Default to 1 minute if refill is invalid
    return Math.ceil((capacity / refill) * 60);
  };

  // Build / rebuild the limiters. Safe to call multiple times.
  const buildLimiters = async () => {
    // local references for this build
    let newRedisClient = redisClient;
    let newPublicLimiter;
    let newAuthenticatedLimiter;
    let newAnonymousBudgetLimiter;

    const publicDuration = calculateDuration(currentConfig.publicCapacity, currentConfig.publicRefill);
    const authenticatedDuration = calculateDuration(currentConfig.authenticatedCapacity, currentConfig.authenticatedRefill);
    const anonymousBudgetPoints = positiveNumber(currentConfig.anonymousChatRunBudget, DEFAULT_ANONYMOUS_CHAT_RUN_BUDGET);
    const anonymousBudgetDuration = positiveNumber(currentConfig.anonymousChatRunBudgetWindowMinutes, DEFAULT_ANONYMOUS_CHAT_RUN_BUDGET_WINDOW_MINUTES) * 60;

    if (currentConfig.persistence === 'redis') {
      const redisUrl = _getSetting(['redis.url', 'REDIS_URL']) || process.env.REDIS_URL || 'redis://127.0.0.1:6379';

      if (!newRedisClient) {
        newRedisClient = createClient({ url: redisUrl });
        // A client error can quote the command key, which contains the session ID.
        newRedisClient.on('error', (err) => console.error('[RateLimiter] Redis error:', errorLogFields(err)));
        await newRedisClient.connect();
      }

      newPublicLimiter = new RateLimiterRedis({
        storeClient: newRedisClient,
        points: Number.isFinite(currentConfig.publicCapacity) && currentConfig.publicCapacity > 0 ? currentConfig.publicCapacity : 60,
        duration: publicDuration,
        keyPrefix: 'aianswers:rl:public',
        useRedisPackage: true,
      });
      newAuthenticatedLimiter = new RateLimiterRedis({
        storeClient: newRedisClient,
        points: Number.isFinite(currentConfig.authenticatedCapacity) && currentConfig.authenticatedCapacity > 0 ? currentConfig.authenticatedCapacity : 300,
        duration: authenticatedDuration,
        keyPrefix: 'aianswers:rl:authenticated',
        useRedisPackage: true,
      });
      newAnonymousBudgetLimiter = new RateLimiterRedis({
        storeClient: newRedisClient,
        points: anonymousBudgetPoints,
        duration: anonymousBudgetDuration,
        keyPrefix: 'aianswers:rl:anon-budget',
        useRedisPackage: true,
      });
    } else {
      newPublicLimiter = new RateLimiterMemory({
        points: Number.isFinite(currentConfig.publicCapacity) && currentConfig.publicCapacity > 0 ? currentConfig.publicCapacity : 60,
        duration: publicDuration
      });
      newAuthenticatedLimiter = new RateLimiterMemory({
        points: Number.isFinite(currentConfig.authenticatedCapacity) && currentConfig.authenticatedCapacity > 0 ? currentConfig.authenticatedCapacity : 300,
        duration: authenticatedDuration
      });
      // In memory each server task has its own budget, so the site-wide
      // total is this times the number of tasks. Use Redis in production.
      newAnonymousBudgetLimiter = new RateLimiterMemory({
        points: anonymousBudgetPoints,
        duration: anonymousBudgetDuration
      });
    }

    // Atomically swap in new limiters and client reference
    publicLimiter = newPublicLimiter;
    authenticatedLimiter = newAuthenticatedLimiter;
    anonymousBudgetLimiter = newAnonymousBudgetLimiter;
    redisClient = newRedisClient;

    // Expose for monitoring
    rateLimiters.public = publicLimiter;
    rateLimiters.authenticated = authenticatedLimiter;
    rateLimiters.anonymousBudget = anonymousBudgetLimiter;
  };

  // Assign internal reset hook so other modules can trigger rebuilds
  internalResetFn = async () => {
    // Re-read settings into currentConfig before rebuild using exported getter
    const cfg = getRateLimiterConfig();
    currentConfig.persistence = cfg.persistence;
    currentConfig.publicCapacity = cfg.publicCapacity;
    currentConfig.publicRefill = cfg.publicRefill;
    currentConfig.authenticatedCapacity = cfg.authenticatedCapacity;
    currentConfig.authenticatedRefill = cfg.authenticatedRefill;
    currentConfig.singleAnonymousChatRunEnabled = cfg.singleAnonymousChatRunEnabled;
    currentConfig.anonymousChatRunBudget = cfg.anonymousChatRunBudget;
    currentConfig.anonymousChatRunBudgetWindowMinutes = cfg.anonymousChatRunBudgetWindowMinutes;
    await buildLimiters();
  };

  // Initialize once
  await internalResetFn();

  // Helper: check current settings and reset limiters if they changed
  const ensureLimitersUpToDate = async () => {
    try {
      const cfg = getRateLimiterConfig();
      if (
        cfg.persistence !== currentConfig.persistence ||
        cfg.publicCapacity !== currentConfig.publicCapacity ||
        cfg.publicRefill !== currentConfig.publicRefill ||
        cfg.authenticatedCapacity !== currentConfig.authenticatedCapacity ||
        cfg.authenticatedRefill !== currentConfig.authenticatedRefill ||
        cfg.singleAnonymousChatRunEnabled !== currentConfig.singleAnonymousChatRunEnabled ||
        cfg.anonymousChatRunBudget !== currentConfig.anonymousChatRunBudget ||
        cfg.anonymousChatRunBudgetWindowMinutes !== currentConfig.anonymousChatRunBudgetWindowMinutes
      ) {
        // Update config and rebuild.
        currentConfig.persistence = cfg.persistence;
        currentConfig.publicCapacity = cfg.publicCapacity;
        currentConfig.publicRefill = cfg.publicRefill;
        currentConfig.authenticatedCapacity = cfg.authenticatedCapacity;
        currentConfig.authenticatedRefill = cfg.authenticatedRefill;
        currentConfig.singleAnonymousChatRunEnabled = cfg.singleAnonymousChatRunEnabled;
        currentConfig.anonymousChatRunBudget = cfg.anonymousChatRunBudget;
        currentConfig.anonymousChatRunBudgetWindowMinutes = cfg.anonymousChatRunBudgetWindowMinutes;
        await internalResetFn();
      }
    } catch (e) {
      // Don't block requests if the dynamic check fails; proceed with existing limiters
    }
  };

  // Actual middleware function logic
  return async function rateLimit(req, res, next) {
    await ensureLimitersUpToDate();
    const { key, keyType, authenticated: isAuthenticated, chargesAnonymousBudget } = buildRateLimiterIdentity(req);
    const limiter = isAuthenticated ? authenticatedLimiter : publicLimiter;

    let releaseChatRun = () => {};
    let refusedByAnonymousBudget = false;
    try {
      if (!isAuthenticated && currentConfig.singleAnonymousChatRunEnabled) {
        const acquired = await acquireAnonymousChatRun({
          req,
          key,
          persistence: currentConfig.persistence,
          redisClient,
        });
        if (!acquired) {
          return res.status(429).json({
            error: 'chat_run_in_progress',
            message: 'A chat response is already in progress for this session',
          });
        }
        releaseChatRun = acquired;
      }

      // consume 1 point per request
      const reward = await limiter.consume(key);

      // AIA-003: charged after the caller's own bucket. A point is counted
      // even when a limiter refuses, so this order keeps a client that is
      // already over its own limit from draining the shared budget.
      if (chargesAnonymousBudget) {
        try {
          await anonymousBudgetLimiter.consume(ANONYMOUS_CHAT_RUN_BUDGET_KEY);
        } catch (rej) {
          refusedByAnonymousBudget = true;
          reportFirstAnonymousBudgetRefusal(rej, anonymousBudgetLimiter);
          throw rej;
        }
      }

      const points = typeof limiter.points === 'number' ? limiter.points : null;
      const duration = typeof limiter.duration === 'number' ? limiter.duration : null;
      const rateLimiterSnapshot = {
        remainingPoints: reward.remainingPoints,
        consumedPoints: reward.consumedPoints,
        points,
        duration,
        msBeforeNext: reward.msBeforeNext,
        lastUpdated: new Date().toISOString(),
        authenticated: isAuthenticated,
        keyType
      };
      // Attach to request for potential handler use
      req.rateLimiterSnapshot = rateLimiterSnapshot;

      let released = false;
      const releaseOnce = () => {
        if (released) return;
        released = true;
        releaseChatRun();
      };
      res.on?.('finish', releaseOnce);
      res.on?.('close', releaseOnce);

      // Never log `key`: it contains the raw session ID (security review theme 3, AIA-004).
      // console.log(`RateLimiter: allowed request keyType=${keyType} (auth=${isAuthenticated}) remaining=${reward.remainingPoints}`);
      return next();
    } catch (rej) {
      releaseChatRun();
      // RateLimiter throws when points exhausted
      res.setHeader('Retry-After', String(Math.ceil((rej?.msBeforeNext || 1000) / 1000)));
      return res.status(429).json({
        success: false,
        code: 'RATE_LIMITED',
        message: "Looks like you're using the system a lot. Please wait a few minutes for more capacity.",
        // The site-wide anonymous count is not this caller's to see.
        currentCount: !refusedByAnonymousBudget && typeof rej?.consumedPoints === 'number' ? rej.consumedPoints : null,
        retryAfterSeconds: Math.ceil((rej?.msBeforeNext || 1000) / 1000)
      });
    }
  };
}

/**
 * Initializes the rate limiter middleware asynchronously.
 */
export function initializeRateLimiter() {
  middlewarePromise = buildMiddlewareInternal();
  return middlewarePromise;
}

/**
 * The unified middleware to usage in express.
 * It waits for initialization or skips if not ready (though typically it will be awaited in server start).
 */
export async function rateLimiterMiddleware(req, res, next) {
  if (!middlewarePromise) {
    return next();
  }
  try {
    const mw = await middlewarePromise;
    return mw(req, res, next);
  } catch (e) {
    console.error('Rate limiter middleware fatal error', e);
    return next();
  }
}
