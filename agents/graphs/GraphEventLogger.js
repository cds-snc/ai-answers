import ServerLoggingService from '../../services/ServerLoggingService.js';
import { graphRequestContext } from './requestContext.js';

function omitConfidenceRating(value) {
  if (Array.isArray(value)) return value.map(omitConfidenceRating);
  if (!value || typeof value !== 'object') return value;
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== Object.prototype && prototype !== null) return value;

  const safe = {};
  for (const [key, nestedValue] of Object.entries(value)) {
    if (key !== 'confidenceRating') safe[key] = omitConfidenceRating(nestedValue);
  }
  return safe;
}

function sanitizeData(data) {
  if (!data || typeof data !== 'object') return data;
  if (Array.isArray(data)) return omitConfidenceRating(data);
  const prototype = Object.getPrototypeOf(data);
  if (prototype !== Object.prototype && prototype !== null) return data;
  const safe = omitConfidenceRating(data);
  // remove common sensitive header keys if present
  delete safe.authorization;
  delete safe.Authorization;
  delete safe.cookie;
  delete safe.Cookie;
  return safe;
}

export async function logGraphEvent(level, message, chatId = 'system', data = {}, opts = {}) {
  const safeData = sanitizeData(data);
  // Preserve existing server logging behavior first
  try {
    if (level === 'error') {
      // ServerLoggingService.error signature: (message, chatId, error)
      await ServerLoggingService.error(message, chatId, safeData);
    } else if (typeof ServerLoggingService[level] === 'function') {
      await ServerLoggingService[level](message, chatId, safeData);
    } else {
      // fallback to info
      await ServerLoggingService.info(message, chatId, safeData);
    }
  } catch (e) {
    // Do not let server logging failures break graph execution
    try { console.error('ServerLoggingService logging failure', e); } catch (_) {}
  }

  // Now forward to graph SSE writer if present in the async context
  try {
    const store = graphRequestContext.getStore && graphRequestContext.getStore();
    const writer = store && store.graphEventWriter;
    if (typeof writer === 'function') {
      const payload = {
        level,
        chatId,
        message: typeof message === 'object' ? String(message) : message,
        data: safeData
      };
      try {
        writer('log', payload);
      } catch (err) {
        // swallow writer errors; logging must not break graph run
      }
    }
  } catch (err) {
    // swallow
  }
}

export default { logGraphEvent };
