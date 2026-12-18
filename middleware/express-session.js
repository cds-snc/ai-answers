import crypto from 'crypto';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import { RedisStore } from 'connect-redis';
import { createClient } from 'redis';
import { SettingsService } from '../services/SettingsService.js';
import { getParentDomain } from '../api/util/cookie-utils.js';
import dbConnect from '../api/db/db-connect.js';
import { errorLogFields } from './session-log-id.js';

const _getSetting = (keys) => {
  for (const k of keys) {
    const v = SettingsService.get(k);
    if (typeof v !== 'undefined' && v !== null && v !== '') return v;
  }
  return undefined;
};

// Session cookie lifetime in ms. Signed-in sessions get
// session.authenticatedTTLMinutes, others session.defaultTTLMinutes (default 60).
// The sign-in handlers call this after req.login, because the regenerated
// session would otherwise keep the anonymous default.
export const getSessionTtlMs = (req) => {
  const defaultMinutes = Number(_getSetting(['session.defaultTTLMinutes', 'SESSION_TTL_MINUTES']) || process.env.SESSION_TTL_MINUTES || '60');
  const authenticatedMinutes = Number(_getSetting(['session.authenticatedTTLMinutes', 'SESSION_AUTH_TTL_MINUTES']) || process.env.SESSION_AUTH_TTL_MINUTES || defaultMinutes);

  const isAuthenticatedSession = !!(req && req.session && req.session.passport && req.session.passport.user);
  const minutes = isAuthenticatedSession ? authenticatedMinutes : defaultMinutes;
  return (Number.isFinite(minutes) && minutes > 0 ? minutes : 60) * 60 * 1000;
};

// AIA-004: there is no hardcoded fallback secret. A known secret lets anyone
// forge a session cookie, so a missing one must fail closed. Same rule as
// ConversationIntegrityService: only development and test get a throwaway
// secret, and an unset NODE_ENV counts as deployed.
//
// The env variable wins over the database setting, so someone who can edit
// settings cannot replace the deployed secret with a weak one. server.js calls
// this after SettingsService.loadAll(), so a server with no secret refuses to
// start instead of failing every request.
let devSecret = null;
export const resolveSessionSecret = () => {
  const configured = process.env.SESSION_SECRET || _getSetting(['session.secret', 'SESSION_SECRET']);
  if (configured) return configured;

  if (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test') {
    if (!devSecret) {
      devSecret = crypto.randomBytes(32).toString('hex');
      if (process.env.NODE_ENV === 'development') {
        console.warn('[SESSION] SESSION_SECRET is not set: using a temporary secret. Sessions end when the server restarts.');
      }
    }
    return devSecret;
  }

  throw new Error('SESSION_SECRET is not set. Refusing to sign session cookies without it.');
};

// Singleton session middleware instance
let instance = null;

const buildSessionMiddleware = (app) => {
  const sessionType = (String(_getSetting(['session.type', 'SESSION_TYPE']) || process.env.SESSION_TYPE || process.env.SESSION_STORE || 'mongo')).toLowerCase();
  const sessionSecret = resolveSessionSecret();

  let sessionStore = null;

  if (sessionType === 'redis') {
    const redisUrl = _getSetting(['redis.url', 'REDIS_URL']) || process.env.REDIS_URL || 'redis://127.0.0.1:6379';
    console.log(`[SESSION] Connecting to Redis at: ${redisUrl}`);
    const redisClient = createClient({ url: redisUrl });
    // A client error or a failed connect can quote the key, which contains the session ID.
    const logRedisError = (err) => console.error('[SESSION] Redis error:', errorLogFields(err));
    redisClient.on('error', logRedisError);
    redisClient.connect().catch(logRedisError);

    sessionStore = new RedisStore({
      client: redisClient,
      prefix: 'aianswers:sess:',
      disableTouch: false,
    });
  } else if (sessionType === 'mongodb' || sessionType === 'mongo') {
    sessionStore = MongoStore.create({
      clientPromise: dbConnect().then((m) => m.connection.getClient()),
      collectionName: 'sessions',
      touchAfter: 0,
    });
  } else {
    sessionStore = new session.MemoryStore();
  }

  app.set('trust proxy', 1);

  const isSecure = (process.env.NODE_ENV !== 'development' && process.env.NODE_ENV !== 'test');

  return session({
    name: 'aianswers.sid',
    secret: sessionSecret,
    resave: false,
    saveUninitialized: true,
    store: sessionStore,
    cookie: {
      httpOnly: true,
      secure: isSecure,
      sameSite: isSecure ? 'strict' : 'lax',
      maxAge: getSessionTtlMs(),
      path: '/'
    },
    rolling: true
  });
};

export default function createSessionMiddleware(app) {
  const applyParentDomainToCookieHeaders = (res, parentDomain) => {
    if (!parentDomain || typeof res.writeHead !== 'function' || res.__parentDomainCookieNormalized) return;
    res.__parentDomainCookieNormalized = true;
    const origWriteHead = res.writeHead.bind(res);

    const rewriteSetCookie = () => {
      try {
        const setCookieHeader = res.getHeader('Set-Cookie');
        if (!setCookieHeader) return;
        const cookies = Array.isArray(setCookieHeader) ? setCookieHeader.slice() : [String(setCookieHeader)];
        const lastIndexByName = {};
        cookies.forEach((cookie, index) => {
          const nameMatch = cookie.match(/^([^=;]+)=/);
          if (nameMatch) lastIndexByName[nameMatch[1]] = index;
        });
        const updated = cookies.map((cookie, index) => {
          if (!cookie.startsWith('aianswers.sid=')) return cookie;
          if (lastIndexByName['aianswers.sid'] !== index) return null;
          const withoutDomain = cookie.replace(/; *Domain=[^;]+/i, '');
          return withoutDomain + `; Domain=${parentDomain}`;
        }).filter(Boolean);
        if (updated.length) res.setHeader('Set-Cookie', updated);
      } catch (e) {
        // ignore normalization failures
      }
    };

    res.writeHead = function (...args) {
      rewriteSetCookie();
      return origWriteHead(...args);
    };
  };

  return (req, res, next) => {
    if (!instance) {
      instance = buildSessionMiddleware(app);
    }

    const parentDomain = getParentDomain(req && req.get ? req.get('host') : undefined);
    applyParentDomainToCookieHeaders(res, parentDomain);

    instance(req, res, () => {
      if (req.session && req.session.cookie) {
        req.session.cookie.maxAge = getSessionTtlMs(req);

        if (parentDomain) {
          req.session.cookie.domain = parentDomain;
        }
      }
      next();
    });
  };
}
