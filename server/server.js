import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import fs from 'fs';
import { corsMiddleware } from './corsPolicy.js';
import { renderIndexHtml } from './renderIndexHtml.js';
import { normalizePathname } from '../src/utils/normalizePathname.js';


import similarChatsHandler from '../api/vector/vector-similar-chats.js';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import dotenv from 'dotenv';

import dbChatLogsHandler from '../api/db/db-chat-logs.js';

import dbBatchListHandler from '../api/batch/batch-list.js';
import dbBatchListFiltersHandler from '../api/batch/batch-list-filters.js';
import dbBatchRetrieveHandler from '../api/batch/batch-retrieve.js';
import dbBatchPersistHandler from '../api/batch/batch-persist.js';
import dbBatchItemsUpsertHandler from '../api/batch/batch-items-upsert.js';
import dbBatchDeleteHandler from '../api/batch/batch-delete.js';
import batchesDeleteAllHandler from '../api/batch/batches-delete-all.js';
import experimentalBatchCreateHandler from '../api/experimental/experimental-batch-create.js';
import experimentalBatchListHandler from '../api/experimental/experimental-batch-list.js';
import experimentalBatchProcessHandler from '../api/experimental/experimental-batch-process.js';
import experimentalBatchStatusHandler from '../api/experimental/experimental-batch-status.js';
import experimentalBatchItemsHandler from '../api/experimental/experimental-batch-items.js';
import experimentalSuiteGridHandler from '../api/experimental/experimental-suite-grid.js';
import experimentalBatchExportHandler from '../api/experimental/experimental-batch-export.js';
import experimentalBatchChatLogsExportHandler from '../api/experimental/experimental-batch-chat-logs-export.js';
import experimentalBatchDeleteHandler from '../api/experimental/experimental-batch-delete.js';
import experimentalAnalyzersListHandler from '../api/experimental/experimental-analyzers-list.js';
import experimentalBatchCancelHandler from '../api/experimental/experimental-batch-cancel.js';
import experimentalBatchProgressHandler from '../api/experimental/experimental-batch-progress.js';
import experimentalDatasetUploadHandler from '../api/experimental/experimental-dataset-upload.js';
import experimentalDatasetListHandler from '../api/experimental/experimental-dataset-list.js';
import experimentalDatasetDeleteHandler from '../api/experimental/experimental-dataset-delete.js';
import experimentalDatasetProcessHandler from '../api/experimental/experimental-dataset-process.js';
import experimentalDatasetRowsHandler from '../api/experimental/experimental-dataset-rows.js';
import experimentalDatasetExportHandler from '../api/experimental/experimental-dataset-export.js';
import experimentalGoldenAnswerDatasetHandler from '../api/experimental/experimental-golden-answer-dataset.js';
import experimentalInstantAnswerDatasetHandler from '../api/experimental/experimental-instant-answer-dataset.js';

import chatGraphRunHandler from '../api/chat/chat-graph-run.js';
import chatSessionMetricsHandler from '../api/chat/chat-session-metrics.js';
import chatSessionAvailabilityHandler from '../api/chat/chat-session-availability.js';
import feedbackPersistExpertHandler from '../api/feedback/feedback-persist-expert.js';
import feedbackPersistPublicHandler from '../api/feedback/feedback-persist-public.js';
import feedbackGetExpertHandler from '../api/feedback/feedback-get-expert.js';
import feedbackGetPublicHandler from '../api/feedback/feedback-get-public.js';
import feedbackDeleteExpertHandler from '../api/feedback/feedback-delete-expert.js';
import feedbackExpertNeverStaleHandler from '../api/feedback/feedback-expert-never-stale.js';
import feedbackUpdateExpertHandler from '../api/feedback/feedback-update-expert.js';
import dbLogHandler from '../api/db/db-log.js';
import signupHandler from '../api/auth/auth-signup.js';
import signupCompleteHandler from '../api/auth/auth-signup-complete.js';
import loginHandler from '../api/auth/auth-login.js';
import logoutHandler from '../api/auth/auth-logout.js';
import verify2FAHandler from '../api/auth/auth-verify-2fa.js';
import userSend2FAHandler from '../api/auth/auth-send-2fa.js';
import sendResetHandler from '../api/auth/auth-send-reset.js';
import resetPasswordHandler from '../api/auth/auth-reset-password.js';
import meHandler from '../api/auth/auth-me.js';
import dbConnect from '../api/db/db-connect.js';
import dbUsersHandler from '../api/user/user-users.js';
import userStatsHandler from '../api/user/user-stats.js';
import userMeHandler from '../api/user/user-me.js';
import userAssignableHandler from '../api/user/user-assignable.js';
import deleteChatHandler from '../api/chat/chat-delete.js';
import generateEmbeddingsHandler from '../api/db/db-generate-embeddings.js';
import generateEvalsHandler from '../api/db/db-generate-evals.js';
import dbDatabaseManagementHandler from '../api/db/db-database-management.js';
import dbDeleteSystemLogsHandler from '../api/db/db-delete-system-logs.js';
import dbIntegrityChecksHandler from '../api/db/db-integrity-checks.js';
import settingHandler from '../api/setting/setting-handler.js';
import settingBulkHandler from '../api/setting/setting-bulk-handler.js';
import settingBulkSetHandler from '../api/setting/setting-bulk-set-handler.js';
import settingPublicHandler from '../api/setting/setting-public-handler.js';
import settingRefreshCacheHandler from '../api/setting/setting-refresh-cache.js';
import settingClearDownloadWebPageCacheHandler from '../api/setting/setting-clear-download-webpage-cache.js';
import settingClearSearchCacheHandler from '../api/setting/setting-clear-search-cache.js';
import settingAuditHandler from '../api/setting/setting-audit.js';
import settingSearchUsageHandler from '../api/setting/setting-search-usage.js';
import evalGetHandler from '../api/eval/eval-get.js';
import evalDeleteHandler from '../api/eval/eval-delete.js';
import evalRunHandler from '../api/eval/eval-run.js';
import evalDashboardHandler from '../api/eval/eval-dashboard.js';
import evalAnalysisRunHandler from '../api/eval/eval-analysis-run.js';
import evalAnalysisGetHandler from '../api/eval/eval-analysis-get.js';
import evalAnalysisListHandler from '../api/eval/eval-analysis-list.js';
import dbChatHandler from '../api/db/db-chat.js';
import dbChatSearchHandler from '../api/db/db-chat-search.js';
import dbExpertFeedbackCountHandler from '../api/db/db-expert-feedback-count.js';
import dbEvalNonEmptyCountHandler from '../api/db/db-eval-non-empty-count.js';
import dbEvalMetricsHandler from '../api/db/db-eval-metrics.js';
import usageMetricsHandler from '../api/metrics/metrics-usage.js';
import sessionMetricsHandler from '../api/metrics/metrics-sessions.js';
import expertMetricsHandler from '../api/metrics/metrics-expert-feedback.js';
import aiEvalMetricsHandler from '../api/metrics/metrics-ai-eval.js';
import publicFeedbackMetricsHandler from '../api/metrics/metrics-public-feedback.js';
import departmentMetricsHandler from '../api/metrics/metrics-departments.js';
import technicalMetricsHandler from '../api/metrics/metrics-technical.js';
import blockedMetricsHandler from '../api/metrics/metrics-blocked.js';
import referralMetricsHandler from '../api/metrics/metrics-referrals.js';
import citationMetricsHandler from '../api/metrics/metrics-citations.js';
import programMetricsHandler from '../api/metrics/metrics-programs.js';
import evalCoverageMetricsHandler from '../api/metrics/metrics-eval-coverage.js';
import evalReuseMetricsHandler from '../api/metrics/metrics-eval-reuse.js';
import contentIssueChatsMetricsHandler from '../api/metrics/metrics-content-issue-chats.js';
import evalInformedChatsMetricsHandler from '../api/metrics/metrics-eval-informed-chats.js';
import harmfulChatsMetricsHandler from '../api/metrics/metrics-harmful-chats.js';
import dbTableCountsHandler from '../api/db/db-table-counts.js';
import dbRepairTimestampsHandler from '../api/db/db-repair-timestamps.js';
import dbRepairExpertFeedbackHandler from '../api/db/db-repair-expert-feedback.js';
import dbRepairQaMatchScoresHandler from '../api/db/db-repair-qa-match-scores.js';
import dbMigratePublicFeedbackHandler from '../api/db/db-migrate-public-feedback.js';
import dbRemoveRetiredFieldsHandler from '../api/db/db-remove-retired-fields.js';
import chatDashboardHandler from '../api/chat/chat-dashboard.js';
import chatAssignInteractionHandler from '../api/chat/chat-assign-interaction.js';
import chatExportLogsHandler from '../api/chat/chat-export-logs.js';
import { SettingsService } from '../services/SettingsService.js';
import { VectorService, initVectorService } from '../services/VectorServiceFactory.js';
import vectorReinitializeHandler from '../api/vector/vector-reinitialize.js';
import vectorBackfillMetadataHandler from '../api/vector/vector-backfill-metadata.js';
import vectorMetadataLookupHandler from '../api/vector/vector-metadata-lookup.js';
import vectorMetadataStatusHandler from '../api/vector/vector-metadata-status.js';
import vectorDuplicateEmbeddingsHandler from '../api/vector/vector-duplicate-embeddings.js';
import vectorRemoveDuplicateEmbeddingsHandler from '../api/vector/vector-remove-duplicate-embeddings.js';
import vectorMetadataClearHandler from '../api/vector/vector-metadata-clear.js';
import vectorMetadataBackfillJobHandler from '../api/vector/vector-metadata-backfill-job.js';
import { rateLimiterMiddleware, initializeRateLimiter } from '../middleware/rate-limiter.js';
import vectorStatsHandler from '../api/vector/vector-stats.js';
import vectorDocdb8CapabilityTestHandler from '../api/vector/vector-docdb8-capability-test.js';
import dbBatchStatsHandler from '../api/batch/batch-stats.js';
import dbCheckhandler from '../api/db/db-check.js';
import scenarioOverrideHandler from '../api/scenario/scenario-overrides.js';
import connectivityHandler from '../api/util/util-connectivity.js';
import createSessionMiddleware, { resolveSessionSecret } from '../middleware/express-session.js';
import botIsBot from '../middleware/bot-isbot.js';
import botDetector from '../middleware/bot-detector.js';
import botFingerprintPresence from '../middleware/bot-fingerprint-presence.js';
import passport from '../config/passport.js';
import systemHealthMonitor from '../services/SystemHealthMonitor.js';
import ConversationIntegrityService from '../services/ConversationIntegrityService.js';
import { assertFingerprintPepperConfigured } from '../middleware/fingerprint-pepper.js';



const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Refuse to start without the conversation-integrity secret (AIA-019).
ConversationIntegrityService.assertConfigured();
// Same for the visitor-fingerprint pepper (AIA-019).
assertFingerprintPepperConfigured();

const app = express();
// AIA-003: Express routes are case-insensitive by default, so
// /API/CHAT/CHAT-GRAPH-RUN reached the chat handler while the middleware that
// looks for the lower-case path (fingerprint, run lock, anonymous budget)
// let it through. Every route here is lower case. Must be set before the first
// app.use, which creates the router.
app.set('case sensitive routing', true);

const normalizePath = normalizePathname;

const UI_ROUTE_PATTERNS = [
  /^\/$/,
  /^\/(?:en|fr)(?:\/.*)?$/,
];

const isUiRoutePath = (pathName) => UI_ROUTE_PATTERNS.some((pattern) => pattern.test(normalizePath(pathName)));

const BUILD_DIR = path.join(__dirname, "../build");
const INDEX_HTML_PATH = path.join(BUILD_DIR, "index.html");
// Cached once - build output doesn't change at runtime. Read lazily, not at
// module load, so a server started with no build present (e.g. standalone
// against npm run dev's Vite dev server, which never hits this) doesn't crash.
let cachedIndexHtmlTemplate = null;

// Sends build/index.html with its <title>/lang/meta tags patched for
// req.path - see renderIndexHtml.js for why this has to happen server-side
// rather than left to App.js's client-side title effect.
const sendIndexHtml = (req, res) => {
  try {
    if (cachedIndexHtmlTemplate === null) {
      cachedIndexHtmlTemplate = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
    }
    // res.sendFile() set charset automatically; res.send() with a string
    // doesn't - needed explicitly since the page ships accented French content.
    res.set('Content-Type', 'text/html; charset=utf-8');
    // res.sendFile() also sent this by default; res.send() doesn't. Without
    // it a CDN/proxy can keep serving a stale index.html (old asset hashes)
    // after a deploy.
    res.set('Cache-Control', 'public, max-age=0');
    res.send(renderIndexHtml(cachedIndexHtmlTemplate, req.path, { contentRoot: BUILD_DIR, hostname: req.hostname }));
  } catch (err) {
    // Build missing/unreadable, or a bug in the transform - fall back to the
    // untouched file rather than breaking the whole app over a title tag.
    console.error('Failed to render index.html, falling back to the raw file:', err);
    res.sendFile(INDEX_HTML_PATH);
  }
};

const sendLightweightNotFound = (res) => {
  res.status(404).end();
};

const routeAllowsMethod = (route, method) => {
  const normalizedMethod = method.toLowerCase();
  if (route.methods._all || route.methods.all) return true;
  if (normalizedMethod === 'options') return true;
  if (normalizedMethod === 'head' && route.methods.get) return true;
  return !!route.methods[normalizedMethod];
};

const isRegisteredApiRoute = (method, pathName) => {
  const stack = app._router?.stack || app.router?.stack || [];
  const normalizedPath = normalizePath(pathName);
  return stack.some((layer) => {
    if (!layer.route) return false;
    if (!routeAllowsMethod(layer.route, method)) return false;

    if (layer.regexp instanceof RegExp) {
      return layer.regexp.test(normalizedPath);
    }

    const routePath = layer.route.path;
    if (typeof routePath === 'string') {
      return normalizePath(routePath) === normalizedPath;
    }

    if (Array.isArray(routePath)) {
      return routePath.some((pathItem) => normalizePath(pathItem) === normalizedPath);
    }

    return false;
  });
};

// Credentialed CORS only for this app's own hosts. See corsPolicy.js (AIA-022).
app.use(corsMiddleware);

// Reject unknown API routes before body parsing, sessions, Passport, and API middleware.
app.use('/api', (req, res, next) => {
  if (!isRegisteredApiRoute(req.method, req.originalUrl.split('?')[0])) {
    sendLightweightNotFound(res);
    return;
  }
  next();
});

app.use('/api', bodyParser.json({ limit: '100mb' }));
app.use('/api', bodyParser.urlencoded({ limit: '100mb', extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "../build"), { index: false }));

app.get("/config.js", (req, res) => {
  res.setHeader('Content-Type', 'application/javascript');
  const requireAuthForChat = process.env.REQUIRE_AUTH_FOR_CHAT === 'true';
  const isLambda = Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.AWS_LAMBDA_RUNTIME_API);
  res.send(`window.RUNTIME_CONFIG={ADOBE_ANALYTICS_URL:${JSON.stringify(process.env.REACT_APP_ADOBE_ANALYTICS_URL || '')},REQUIRE_AUTH_FOR_CHAT:${JSON.stringify(requireAuthForChat)},IS_LAMBDA:${JSON.stringify(isLambda)}};`);
});

// Ensure `/api` never caches anything
app.use('/api', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

// Short-circuit health checks to avoid bot detection blocking them.
// This returns a fast 200 response for `GET /health` before session
// and bot-detection middleware are executed.
app.use((req, res, next) => {
  if (req.method === 'GET' && req.path === '/health') {
    res.status(200).json({ status: 'Healthy' });
    return;
  }
  next();
});

// Static files have already had a chance to resolve. Anything else outside the
// known UI route surface should not create/touch sessions or receive the SPA.
app.use((req, res, next) => {
  if (req.path.startsWith('/api') || req.path === '/config.js' || req.path === '/health') {
    next();
    return;
  }
  if (!isUiRoutePath(req.path)) {
    sendLightweightNotFound(res);
    return;
  }
  next();
});

app.use(createSessionMiddleware(app));
// Initialize Passport for authentication
app.use(passport.initialize());
app.use(passport.session());

// Unified chat availability endpoint
app.get('/api/chat/chat-session-availability', chatSessionAvailabilityHandler);

// Ensure a visitor fingerprint (hashed) is present in the session for all requests
app.use('/api', botFingerprintPresence);
// Block requests with known bot User-Agent strings
app.use('/api', botIsBot);
// Additional detection using `bot-detector` (runs after isbot)
app.use('/api', botDetector);

// Rate limiter middleware (waits for async init internally)
app.use('/api', rateLimiterMiddleware);


app.use((req, res, next) => {
  req.setTimeout(300000);
  res.setTimeout(300000);
  next();
});

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} request to ${req.url}`);
  next();
});

app.get(/.*/, (req, res, next) => {
  if (req.url.startsWith("/api")) {
    next();
    return;
  }
  if (!isUiRoutePath(req.path)) {
    sendLightweightNotFound(res);
    return;
  }
  sendIndexHtml(req, res);
});


app.post('/api/vector/vector-reinitialize', vectorReinitializeHandler);
app.post('/api/vector/vector-backfill-metadata', vectorBackfillMetadataHandler);
app.post('/api/vector/vector-metadata-clear', vectorMetadataClearHandler);
app.get('/api/vector/vector-metadata-lookup', vectorMetadataLookupHandler);
app.get('/api/vector/vector-metadata-status', vectorMetadataStatusHandler);
app.get('/api/vector/vector-duplicate-embeddings', vectorDuplicateEmbeddingsHandler);
app.post('/api/vector/vector-remove-duplicate-embeddings', vectorRemoveDuplicateEmbeddingsHandler);
app.get('/api/vector/vector-metadata-backfill-job', vectorMetadataBackfillJobHandler);
app.post('/api/vector/vector-metadata-backfill-job', vectorMetadataBackfillJobHandler);
app.delete('/api/vector/vector-metadata-backfill-job', vectorMetadataBackfillJobHandler);
app.get('/api/vector/vector-similar-chats', similarChatsHandler);
app.get('/api/vector/vector-stats', vectorStatsHandler);
app.get('/api/vector/vector-docdb8-capability-test', vectorDocdb8CapabilityTestHandler);
app.post('/api/eval/eval-get', evalGetHandler);
app.post('/api/eval/eval-delete', evalDeleteHandler);
app.post('/api/eval/eval-run', evalRunHandler);
app.get('/api/eval/eval-dashboard', evalDashboardHandler);
app.post('/api/eval/eval-analysis-run', evalAnalysisRunHandler);
app.get('/api/eval/eval-analysis-get', evalAnalysisGetHandler);
app.get('/api/eval/eval-analysis-list', evalAnalysisListHandler);
app.get('/api/db/db-chat', dbChatHandler);
app.get('/api/db/db-chat-search', dbChatSearchHandler);
app.post('/api/feedback/feedback-persist-expert', feedbackPersistExpertHandler);
app.post('/api/feedback/feedback-persist-public', feedbackPersistPublicHandler);
app.post('/api/feedback/feedback-get-expert', feedbackGetExpertHandler);
app.post('/api/feedback/feedback-get-public', feedbackGetPublicHandler);
app.post('/api/feedback/feedback-delete-expert', feedbackDeleteExpertHandler);
app.post('/api/feedback/feedback-expert-never-stale', feedbackExpertNeverStaleHandler);
app.post('/api/feedback/feedback-update-expert', feedbackUpdateExpertHandler);
app.get('/api/chat/chat-session-metrics', chatSessionMetricsHandler);
app.get('/api/batch/batch-list', dbBatchListHandler);
app.get('/api/batch/batch-list-filters', dbBatchListFiltersHandler);
app.get('/api/batch/batch-retrieve', dbBatchRetrieveHandler);
app.post('/api/batch/batch-persist', dbBatchPersistHandler);
app.post('/api/batch/batch-items-upsert', dbBatchItemsUpsertHandler);
app.delete('/api/batch/batch-delete', dbBatchDeleteHandler);
app.delete('/api/batch/batch-delete-all', batchesDeleteAllHandler);
app.get('/api/batch/batch-stats', dbBatchStatsHandler);

// Experimental Batch Endpoints
app.post('/api/experimental/experimental-batch-create', experimentalBatchCreateHandler);
app.get('/api/experimental/experimental-batch-list', experimentalBatchListHandler);
app.post('/api/experimental/experimental-batch-process/:id', experimentalBatchProcessHandler);
app.get('/api/experimental/experimental-batch-status/:id', experimentalBatchStatusHandler);
app.get('/api/experimental/experimental-batch-items/:id', experimentalBatchItemsHandler);
app.get('/api/experimental/experimental-suite-grid', experimentalSuiteGridHandler);
app.get('/api/experimental/experimental-batch-export/:id', experimentalBatchExportHandler);
app.get('/api/experimental/experimental-batch-chat-logs-export/:id', experimentalBatchChatLogsExportHandler);
app.delete('/api/experimental/experimental-batch-delete/:id', experimentalBatchDeleteHandler);
app.get('/api/experimental/experimental-analyzers', experimentalAnalyzersListHandler);
app.post('/api/experimental/experimental-batch-cancel/:id', experimentalBatchCancelHandler);
app.get('/api/experimental/experimental-batch-progress/:id', experimentalBatchProgressHandler);
app.post('/api/experimental/experimental-dataset-upload', experimentalDatasetUploadHandler);
app.get('/api/experimental/experimental-dataset-list', experimentalDatasetListHandler);
app.get('/api/experimental/experimental-dataset-rows', experimentalDatasetRowsHandler);
app.get('/api/experimental/experimental-dataset-export', experimentalDatasetExportHandler);
app.get('/api/experimental/experimental-golden-answer-dataset', experimentalGoldenAnswerDatasetHandler);
app.post('/api/experimental/experimental-golden-answer-dataset', experimentalGoldenAnswerDatasetHandler);
app.get('/api/experimental/experimental-instant-answer-dataset', experimentalInstantAnswerDatasetHandler);
app.post('/api/experimental/experimental-instant-answer-dataset', experimentalInstantAnswerDatasetHandler);
app.delete('/api/experimental/experimental-dataset-delete/:id', experimentalDatasetDeleteHandler);
app.post('/api/experimental/experimental-dataset-process/:id', experimentalDatasetProcessHandler);
// Registered for every method. db-check.js returns 405 for anything other than GET.
app.all('/api/db/db-check', dbCheckhandler);
// Registered for every method. db-log.js returns 405 for anything other than GET.
app.all('/api/db/db-log', dbLogHandler);
app.get('/api/db/db-chat-logs', dbChatLogsHandler);
app.post('/api/auth/auth-signup', signupHandler);
app.post('/api/auth/auth-signup-complete', signupCompleteHandler);
app.post('/api/auth/auth-login', loginHandler);
app.post('/api/auth/auth-logout', logoutHandler);
app.get('/api/auth/auth-me', meHandler);
app.post('/api/auth/auth-verify-2fa', verify2FAHandler);
app.post('/api/auth/auth-send-2fa', userSend2FAHandler);
app.post('/api/auth/auth-send-reset', sendResetHandler);
app.post('/api/auth/auth-reset-password', resetPasswordHandler);
app.all('/api/user/user-users', dbUsersHandler);
app.get('/api/user/user-stats', userStatsHandler);
app.all('/api/user/user-me', userMeHandler);
app.get('/api/user/user-assignable', userAssignableHandler);
app.delete('/api/chat/chat-delete', deleteChatHandler);
app.get('/api/chat/chat-dashboard', chatDashboardHandler);
app.all('/api/chat/chat-assign-interaction', chatAssignInteractionHandler);
app.get('/api/chat/chat-export-logs', chatExportLogsHandler);
app.post('/api/db/db-generate-embeddings', generateEmbeddingsHandler);
app.post('/api/db/db-generate-evals', generateEvalsHandler);
app.all('/api/db/db-database-management', dbDatabaseManagementHandler);
app.delete('/api/db/db-delete-system-logs', dbDeleteSystemLogsHandler);
app.all('/api/db/db-integrity-checks', dbIntegrityChecksHandler);
app.all('/api/setting/setting-handler', settingHandler);
app.post('/api/setting/setting-bulk-handler', settingBulkHandler);
app.post('/api/setting/setting-bulk-set-handler', settingBulkSetHandler);
app.post('/api/setting/setting-refresh-cache', settingRefreshCacheHandler);
app.post('/api/setting/setting-clear-download-webpage-cache', settingClearDownloadWebPageCacheHandler);
app.post('/api/setting/setting-clear-search-cache', settingClearSearchCacheHandler);
app.get('/api/setting/setting-audit', settingAuditHandler);
app.get('/api/setting/setting-search-usage', settingSearchUsageHandler);
app.get('/api/setting/setting-public-handler', settingPublicHandler);
app.get('/api/db/db-expert-feedback-count', dbExpertFeedbackCountHandler);
app.get('/api/db/db-eval-metrics', dbEvalMetricsHandler);
app.get('/api/metrics/metrics-usage', usageMetricsHandler);
app.get('/api/metrics/metrics-sessions', sessionMetricsHandler);
app.get('/api/metrics/metrics-expert-feedback', expertMetricsHandler);
app.get('/api/metrics/metrics-ai-eval', aiEvalMetricsHandler);
app.get('/api/metrics/metrics-public-feedback', publicFeedbackMetricsHandler);
app.get('/api/metrics/metrics-departments', departmentMetricsHandler);
app.get('/api/metrics/metrics-technical', technicalMetricsHandler);
app.get('/api/metrics/metrics-blocked', blockedMetricsHandler);
app.get('/api/metrics/metrics-referrals', referralMetricsHandler);
app.get('/api/metrics/metrics-citations', citationMetricsHandler);
app.get('/api/metrics/metrics-programs', programMetricsHandler);
app.get('/api/metrics/metrics-eval-coverage', evalCoverageMetricsHandler);
app.get('/api/metrics/metrics-eval-reuse', evalReuseMetricsHandler);
app.get('/api/metrics/metrics-content-issue-chats', contentIssueChatsMetricsHandler);
app.get('/api/metrics/metrics-eval-informed-chats', evalInformedChatsMetricsHandler);
app.get('/api/metrics/metrics-harmful-chats', harmfulChatsMetricsHandler);
app.get('/api/db/db-eval-non-empty-count', dbEvalNonEmptyCountHandler);
app.get('/api/db/db-table-counts', dbTableCountsHandler);
app.post('/api/db/db-repair-timestamps', dbRepairTimestampsHandler);
app.post('/api/db/db-repair-expert-feedback', dbRepairExpertFeedbackHandler);
app.post('/api/db/db-repair-qa-match-scores', dbRepairQaMatchScoresHandler);
app.post('/api/db/db-migrate-public-feedback', dbMigratePublicFeedbackHandler);
app.all('/api/db/db-remove-retired-fields', dbRemoveRetiredFieldsHandler);

app.post('/api/chat/chat-graph-run', chatGraphRunHandler);
app.all('/api/scenario/scenario-overrides', scenarioOverrideHandler);
app.get('/api/util/util-connectivity', connectivityHandler);

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'not_found' });
});


const PORT = process.env.PORT || 3001;

(async () => {
  try {
    const { default: ExperimentalBatchService } = await import('../services/experimental/ExperimentalBatchService.js');
    await ExperimentalBatchService.initialize();
    const { default: ExperimentalDatasetService } = await import('../services/experimental/ExperimentalDatasetService.js');
    await ExperimentalDatasetService.initialize();

    await dbConnect();
    console.log("Database service started...");

    const { default: EmbeddingMetadataBackfillJobService } = await import('../services/EmbeddingMetadataBackfillJobService.js');
    try {
      await EmbeddingMetadataBackfillJobService.initialize();
      console.log("Embedding metadata backfill worker started...");
    } catch (error) {
      console.error("Embedding metadata backfill worker failed to initialize:", error);
    }

    await SettingsService.loadAll();
    console.log("Settings service started...");

    // Refuse to start without a session secret (AIA-004). Runs after settings
    // load because session.secret can come from the database.
    resolveSessionSecret();

    systemHealthMonitor.start();
    console.log("System health monitor started...");

    // Initialize rate limiter middleware (depends on settings).
    // The middleware registered above will wait for this promise to resolve.
    try {
      await initializeRateLimiter();
      console.log('Rate limiter middleware initialized');
    } catch (rlErr) {
      console.error('Failed to initialize rate limiter middleware:', rlErr);
    }

    initVectorService()
      .then(() => {
        console.log("Vector service started...");
        if (VectorService && typeof VectorService.getStats === 'function') {
          console.log('Vector Service Stats:', VectorService.getStats());
        }
      })
      .catch((vectorError) => {
        console.error("Vector service initialization failed:", vectorError);
      });
    const memoryUsage = process.memoryUsage();
    console.log(`Total application memory usage (RSS): ${(memoryUsage.rss / 1024 / 1024).toFixed(2)} MB`);
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
    if (!process.env.AWS_LAMBDA_RUNTIME_API) {
      fetch(`http://localhost:${PORT}/health`)
        .then((response) => response.json())
        .then((data) => console.log("Health check:", data))
        .catch((error) => console.error("Error:", error));
    }
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
})();
