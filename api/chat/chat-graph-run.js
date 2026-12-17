import { SettingsService } from '../../services/SettingsService.js';
import { withChatSession } from '../../middleware/chat-session.js';
import { withOptionalUser } from '../../middleware/auth.js';
import { getGraphApp } from '../../agents/graphs/registry.js';
import { graphRequestContext } from '../../agents/graphs/requestContext.js';
import { buildGraphInput } from '../../agents/graphs/graphInput.js';
import { MODEL_VALUES, WORKFLOW_VALUES, DEFAULT_WORKFLOW } from '../../src/config/workflows.js';
import { SEARCH_PROVIDER_VALUES, resolveSearchProvider } from '../../src/config/searchProviders.js';
import BlockedQueryService from '../../services/BlockedQueryService.js';
import ChatSessionService from '../../services/ChatSessionService.js';
import ConversationIntegrityService from '../../services/ConversationIntegrityService.js';
import { countCompletedTurns, extractCompletedTurns } from '../util/conversation-turns.js';
import dbConnect from '../db/db-connect.js';
import { normalizeObjectIdString } from '../util/db-query.js';
import { getServiceProfile, resolveServiceProfileId } from '../../config/service-profiles.js';
import { findAccessibleBatch } from '../util/batch-access.js';
import { classifyReferringUrl } from '../util/referring-url.js';
import ServerLoggingService from '../../services/ServerLoggingService.js';

const REQUIRED_METHOD = 'POST';
const DEFAULT_CHAT_TRANSPORT = 'sse';
const NDJSON_CHAT_TRANSPORT = 'ndjson';

// The batch a batch question belongs to, or null when the signed-in user
// can't run it (see batch-access.js; also not found, signed out).
async function findRunnableBatch(batchId, user) {
  batchId = normalizeObjectIdString(batchId);
  if (!batchId || !user) return null;
  await dbConnect();
  return findAccessibleBatch(user, batchId);
}

function normalizeChatTransport(value) {
  return value === NDJSON_CHAT_TRANSPORT ? NDJSON_CHAT_TRANSPORT : DEFAULT_CHAT_TRANSPORT;
}

function writeEvent(res, event, data) {
  try {
    res.write(`event: ${event}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  } catch (_e) {
    // Client may have disconnected after receiving the result; ignore write
    // failures so the graph can finish running (notably persistNode).
  }
}

export function setStreamingHeaders(res) {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-store, no-transform, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.setHeader('Surrogate-Control', 'no-store');
  res.setHeader('CDN-Cache-Control', 'no-store');

  // Make sure Node pushes small SSE frames immediately.
  res.socket?.setNoDelay?.(true);
  res.flushHeaders?.();
}

export function setNdjsonHeaders(res) {
  res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-store, no-transform, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.setHeader('Surrogate-Control', 'no-store');
  res.setHeader('CDN-Cache-Control', 'no-store');

  res.socket?.setNoDelay?.(true);
  res.flushHeaders?.();
}

function createGraphEventWriter(res, transport) {
  if (transport === NDJSON_CHAT_TRANSPORT) {
    setNdjsonHeaders(res);
    return (event, data) => {
      try {
        res.write(`${JSON.stringify({ event, data })}\n`);
      } catch (_e) {
        // Client may have disconnected after receiving the result.
      }
    };
  }

  setStreamingHeaders(res);
  return (event, data) => writeEvent(res, event, data);
}

function buildGraphErrorPayload(error) {
  const base = {
    name: error?.name || 'Error',
    message: error?.message || 'Graph execution failed',
  };

  if (error?.userMessage) {
    base.userMessage = error.userMessage;
  }

  const fallbackUrl = typeof error?.fallbackUrl === 'string'
    ? error.fallbackUrl
    : error?.searchUrl?.fallbackUrl || null;
  if (fallbackUrl) {
    base.fallbackUrl = fallbackUrl;
  }

  if (error?.searchUrl && typeof error.searchUrl === 'string') {
    base.searchUrl = error.searchUrl;
  } else if (error?.searchUrl?.fallbackUrl) {
    base.searchUrl = error.searchUrl.fallbackUrl;
  }

  if (error?.redactedText) {
    base.redactedText = error.redactedText;
  }
  if (error?.redactedItems) {
    base.redactedItems = error.redactedItems;
  }

  if (process.env.NODE_ENV !== 'production' && error?.stack) {
    base.stack = error.stack;
  }

  return base;
}

function traverseForUpdates(value, handlers) {
  if (value == null) return;
  if (Array.isArray(value)) {
    value.forEach((item) => traverseForUpdates(item, handlers));
    return;
  }
  if (typeof value === 'object') {
    for (const [key, inner] of Object.entries(value)) {
      if (key === 'status') {
        handlers.onStatus?.(inner);
      } else if (key === 'result') {
        handlers.onResult?.(inner);
      } else {
        traverseForUpdates(inner, handlers);
      }
    }
  }
}

async function handler(req, res) {
  if (req.method !== REQUIRED_METHOD) {
    res.setHeader('Allow', [REQUIRED_METHOD]);
    return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
  }

  // When REQUIRE_AUTH_FOR_CHAT is enabled (sandbox), block unauthenticated users
  if (process.env.REQUIRE_AUTH_FOR_CHAT === 'true' && !req.isAuthenticated()) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  const { graph: clientGraph, batchId, input } = req.body || {};

  if (typeof input !== 'object' || input === null) {
    return res.status(400).json({ message: 'input must be an object' });
  }

  // Every answer is signed for its chat, so a request the session middleware
  // could not give a chatId cannot be answered. Stop before running the graph.
  if (typeof req.chatId !== 'string' || !req.chatId) {
    return res.status(500).json({ message: 'session error' });
  }

  // Ensure the graph uses the validated/generated chatId from the session middleware
  input.chatId = req.chatId;
  // AIA-006: referringUrl is client-controlled and reaches LLM prompts, logs and the
  // DB without passing the redaction guardrail. Normalize it once, here, so every
  // downstream consumer sees only a validated http(s) URL (or '').
  // Signed-out visitors may only send a Government of Canada page. Signed-in admins and
  // partners keep any host: they test department matching against non-GC pages. For a
  // dropped non-GC referrer only the site's domain is kept, for the partner dashboard's
  // rejected-referrers count — never the URL, whose path can carry injected text or PII.
  const rawReferringUrl = input.referringUrl;
  const gcOnly = !['admin', 'partner'].includes(req.user?.role);
  const referrer = classifyReferringUrl(rawReferringUrl, { gcOnly });
  input.referringUrl = referrer.url;
  const rejectedReferrerHost = referrer.droppedReason === 'not_gc' ? referrer.host : '';
  if (referrer.droppedReason === 'not_gc') {
    // info, not warn: visitors from search engines and other non-GC sites are ordinary
    // traffic, and the dashboard already counts them.
    ServerLoggingService.info('Dropped non-GC referringUrl', req.chatId, {
      reason: 'not_gc',
      host: rejectedReferrerHost,
      rawLength: rawReferringUrl.length,
    }).catch(() => {});
  } else if (referrer.droppedReason === 'invalid') {
    // Never log the raw value — it is unvalidated and may contain PII.
    ServerLoggingService.warn('Dropped invalid referringUrl', req.chatId, {
      rawLength: rawReferringUrl.length,
    }).catch(() => {});
  }
  // Scenario overrides (GraphWorkflowHelper.applyScenarioOverride) belong to
  // the signed-in user - never trust a client-sent user ID.
  input.overrideUserId = req.user?.userId ?? null;
  // The server picks the service profile; the page's ?mode= only asks for one.
  // Never take a client-sent serviceProfileId. Uses the referring URL as
  // normalized above, so the host check sees exactly what the graph sees.
  input.serviceProfileId = resolveServiceProfileId({
    requested: input.requestedServiceProfile,
    referringUrl: input.referringUrl,
    isSettingOn: (key) => SettingsService.get(key) === 'true',
  });

  // Turn cap. withChatSession has checked the history's signature, so a client
  // can't pad or forge it: no request ever carries more than maxTurns - 1
  // answered turns. This bounds the cost of each request, not the number of
  // requests per chat. A client can resend an older signed history, or none,
  // and keep asking. Nothing ties a signature to the chat's latest turn.
  const { maxTurns, workflow: profileWorkflow } = getServiceProfile(input.serviceProfileId);
  if (countCompletedTurns(input.conversationHistory) >= maxTurns) {
    return res.status(409).json({ error: 'turn_limit_reached', message: 'Conversation turn limit reached' });
  }
  const requestStartedAt = Date.now();

  // Server-side Workflow Resolution
  let graphName;
  // TODO(follow-up, PR #1684 review): the `|| DEFAULT_WORKFLOW` fallback is
  // dead code on the normal path — 'workflow.default' is now seeded into
  // SETTING_DEFAULTS, so SettingsService.get() should never return a falsy
  // value here. It silently masks the narrow window where the in-memory
  // settings cache hasn't been refreshed yet (rather than failing fast), which
  // AGENTS.md's "prefer fail-fast contracts" guidance would push back on —
  // worth an explicit cache-not-ready check/log instead of a silent fallback.
  const defaultWorkflow = SettingsService.get('workflow.default') || DEFAULT_WORKFLOW;

  // Only admins get the workflow/model/search choices in Options
  // (ChatOptions.js) - everyone else, partners included, runs the defaults.
  const isAdmin = req.user?.role === 'admin';

  // Batch questions run with the settings saved on their batch - partners
  // included - so results always match what the batch is labelled with.
  let batch = null;
  if (batchId != null) {
    batch = await findRunnableBatch(batchId, req.user);
    if (!batch) {
      return res.status(403).json({ message: 'Batch not found' });
    }
  }

  if (batch) {
    graphName = WORKFLOW_VALUES.includes(batch.workflow) ? batch.workflow : defaultWorkflow;
  } else if (isAdmin) {
    graphName = (typeof clientGraph === 'string' && clientGraph.trim())
      ? clientGraph.trim()
      : defaultWorkflow;
  } else {
    // Ignore any client-provided value to prevent unauthorized graph usage
    graphName = defaultWorkflow;
  }
  // A profile that names a workflow runs it for everyone, admins included:
  // e.g. canadalogin must never run a graph that reuses past answers.
  if (profileWorkflow) {
    graphName = profileWorkflow;
  }

  // Server-side Model Resolution
  // The model.default setting decouples model choice from workflow choice.
  // Workflows no longer need to hardcode a model — the server injects it here.
  // Falls back to the first MODEL_VALUES entry when model.default hasn't been
  // saved yet (e.g. first deploy before an admin visits Settings).
  const defaultModel = SettingsService.get('model.default') || MODEL_VALUES[0];
  const configuredSearchProvider = resolveSearchProvider(
    SettingsService.get('search.default')
  );
  if (batch) {
    input.selectedAI = MODEL_VALUES.includes(batch.aiProvider) ? batch.aiProvider : defaultModel;
    input.searchProvider = resolveSearchProvider(batch.searchProvider, configuredSearchProvider);
  } else if (!isAdmin) {
    // Non-admins: forced to use the system default model and search provider
    input.selectedAI = defaultModel;
    input.searchProvider = configuredSearchProvider;
  } else if (!SEARCH_PROVIDER_VALUES.includes(input.searchProvider)) {
    // Admins may explicitly select a provider, but missing or invalid values
    // follow the same system setting as public chats.
    input.searchProvider = configuredSearchProvider;
  } else if (!input.selectedAI) {
    // Admins: use default model when client didn't explicitly set one
    input.selectedAI = defaultModel;
  }

  const graphApp = await getGraphApp(graphName);
  if (!graphApp) {
    // Fallback to DefaultWithVectorGraph if the resolved name is invalid/missing
    const fallbackApp = await getGraphApp('DefaultWithVectorGraph');
    if (fallbackApp) {
      // Log warning but proceed with fallback
      if (console && console.warn) console.warn(`Unknown graph '${graphName}', falling back to DefaultWithVectorGraph`);
    } else {
      return res.status(404).json({ message: `Unknown graph: ${graphName}` });
    }
  }
  const appToRun = graphApp || await getGraphApp('DefaultWithVectorGraph');

  const forwardedHeaders = buildForwardedHeaders(req.headers || {});
  let eventSequence = 0;
  const transport = normalizeChatTransport(SettingsService.get('chat.transport'));
  const writeGraphEvent = createGraphEventWriter(res, transport);

  if (transport === NDJSON_CHAT_TRANSPORT) {
    writeGraphEvent('connected', { graph: graphName, serverSentAt: Date.now() });
  } else {
    res.write(': connected\n\n');
  }

  // Send periodic status events to prevent proxies (e.g. Akamai) from dropping
  // idle stream connections during long LLM calls (GPT-5.1 reasoning can take 60-120s).
  let keepAliveTimer = setInterval(() => {
    try {
      writeGraphEvent('status', {
        status: 'keepalive',
        graph: graphName,
        heartbeat: true,
        serverSentAt: Date.now(),
        sequence: ++eventSequence,
      });
    } catch (_e) {
      clearInterval(keepAliveTimer);
    }
  }, 15000);

  let resultSent = false;
  let streamError = null;
  // withChatSession has already replaced input.conversationHistory with the
  // verified history. Read the turns now, before any graph code can touch it.
  const verifiedTurns = extractCompletedTurns(input.conversationHistory);

  const handlers = {
    onStatus: (status) => {
      if (status) {
        writeGraphEvent('status', {
          status,
          graph: graphName,
          serverSentAt: Date.now(),
          sequence: ++eventSequence,
        });
      }
    },
    onResult: (result) => {
      if (!resultSent && result && result.answer && result.answer.answerType) {
        // The one place a history signature is created: a completed turn the
        // server just wrote, appended to the turns it verified on the way in.
        // The client stores this result as the turn and sends it back, so sign
        // exactly the question and answer text being sent.
        // Sign before marking the result as sent: if signing throws, the catch
        // below must still send the client an error event.
        const historySignature = ConversationIntegrityService.signTurns(req.chatId, [
          ...verifiedTurns,
          ...extractCompletedTurns([{ sender: 'ai', interaction: result }]),
        ]);
        resultSent = true;
        // Include server-generated chatId so client can store it. maxTurns is the
        // chat's cap: the client has no copy of it and stops asking at this many
        // answers, so it never runs into the 409 above.
        writeGraphEvent('result', { ...result, historySignature, chatId: req.chatId, maxTurns });
      }
    },
  };

  try {
    // rejectedReferrerHost rides on the request context rather than the graph input:
    // graph state only keeps the keys its Annotation declares. It is written to the
    // interaction by GraphWorkflowHelper.persistInteraction.
    // serviceProfileId rides here too, so persistInteraction can save it on the Chat
    // without every graph's persist step having to pass it along.
    const store = { headers: forwardedHeaders, user: req.user, onStatus: handlers.onStatus, rejectedReferrerHost, serviceProfileId: input.serviceProfileId };
    // Only enable graph event streaming for authenticated users
    if (req.user) {
      store.graphEventWriter = (eventName, data) => {
        try {
          writeGraphEvent(eventName, data);
        } catch (_err) {
          // ignore writer errors
        }
      };
    }

    await graphRequestContext.run(store, async () => {
      const stream = await appToRun.stream(buildGraphInput(input), { streamMode: 'updates' });
      // Drain the full stream — do NOT break after emitting the result.
      // The `result` is emitted by verifyNode, but persistNode runs after and
      // saves the Chat to MongoDB. Breaking early cancels the async iterator
      // and can leave persistNode unfinished, causing items to be silently
      // dropped from the DB.
      for await (const update of stream) {
        traverseForUpdates(update, handlers);
      }
    });
  } catch (err) {
    streamError = err;

    // Text-free safety counter: a blocked query never reaches persistence, so
    // this is the only record of it. err.blockType is set at the guardrail throw
    // sites (agents/graphs/guardrails/*). Fire-and-forget — record()
    // never throws, and we don't await so the error response isn't delayed.
    // WARNING: this relies on a long-running server (Express) where the write
    // finishes on the event loop after res.end(). If this handler is ever moved
    // to a serverless runtime (Vercel/Lambda), the function may freeze or be
    // killed right after the response, dropping the un-awaited write — await it
    // (or flush before responding) in that environment.
    if (err?.blockType) {
      BlockedQueryService.record({
        blockType: err.blockType,
        lang: input.lang,
        user: req.user,
        referringUrl: input.referringUrl,
      });
    }

    if (!resultSent) {
      try {
        // AIA-005: never sign anything here. Only completed turns are signed, and
        // a failed turn has no server-written answer. The next request needs no
        // token for the failed question: a question that never got an answer is
        // not a turn (api/util/conversation-turns.js).
        writeGraphEvent('error', buildGraphErrorPayload(err));
      } catch (_e) {
        // fallback to minimal message if serialization fails
        writeGraphEvent('error', { message: err?.message || 'Graph execution failed' });
      }
      resultSent = true;
    }
  } finally {
    if (req.chatId && ChatSessionService.isManagementEnabled()) {
      try {
        ChatSessionService.recordRequest(req.chatId, {
          latencyMs: Date.now() - requestStartedAt,
          error: Boolean(streamError) || !resultSent,
          errorType: streamError?.blockType || streamError?.name || (!resultSent ? 'no_result' : null),
        });
      } catch (metricsError) {
        if (console && console.error) console.error('chat-graph-run metrics error', metricsError);
      }
    }
    clearInterval(keepAliveTimer);
    if (!resultSent && !streamError) {
      writeGraphEvent('error', { message: 'Graph completed without result payload' });
    }
    res.end();
  }

  function buildForwardedHeaders(headers) {
    const out = {};
    if (!headers) return out;

    const cookie = headers['cookie'];
    if (cookie) out['Cookie'] = cookie;

    const authorization = headers['authorization'];
    if (authorization) out['Authorization'] = authorization;

    const userAgent = headers['user-agent'];
    if (userAgent) out['User-Agent'] = userAgent;

    return out;
  }
}

export default withOptionalUser(withChatSession(handler));
