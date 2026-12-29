import { fileURLToPath } from 'url';
import path from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import dbConnect from './db-connect.js';
import { authMiddleware, adminMiddleware, withProtection } from '../../middleware/auth.js';
import mongoose from 'mongoose';
import SettingsAuditService from '../../services/SettingsAuditService.js';
import fs from 'fs';
import crypto from 'crypto'; // Import crypto for generating UUIDs

const EXPERT_EVAL_CHATS_SCOPE = 'expertEvalChats';

// Left out of export and import.
// - trusteddevice: a remembered-device row is useless without its token hash,
//   which exports leave out (select: false in models/trustedDevice.js), and
//   the unique index on that hash would reject the rows anyway. After a
//   restore, users just enter a 2FA code again.
// - signuprequest: a sign-up in progress, useless without its token hash
//   (select: false in models/signupRequest.js). After a restore, people just
//   ask for a new sign-up link.
// - sessionstate: short-lived metrics keyed by the raw session ID. A restore
//   does not need them, and the file would carry those IDs off the server.
const NOT_EXPORTED = new Set(['trusteddevice', 'sessionstate', 'signuprequest']);
const isExportable = (name) => !NOT_EXPORTED.has(String(name || '').toLowerCase());

function addIdPaginationFilter(queryFilter, lastId) {
  if (!lastId) return queryFilter;
  const existingIdFilter = queryFilter._id;
  if (existingIdFilter && typeof existingIdFilter === 'object') {
    queryFilter._id = { ...existingIdFilter, $gt: lastId };
  } else {
    queryFilter._id = { $gt: lastId };
  }
  return queryFilter;
}

function uniqueObjectIds(values = []) {
  const seen = new Set();
  const ids = [];
  for (const value of values) {
    if (!value) continue;
    const stringValue = String(value);
    if (seen.has(stringValue)) continue;
    seen.add(stringValue);
    ids.push(value);
  }
  return ids;
}

async function buildExpertEvalChatsExportScope(collections, { startDate, endDate }) {
  const Chat = collections.chat;
  const Interaction = collections.interaction;
  if (!Chat || !Interaction) {
    throw new Error('Chat and Interaction collections are required for expert evaluation chat export');
  }

  const chatMatch = {};
  if (startDate || endDate) {
    chatMatch.updatedAt = {};
    if (startDate) chatMatch.updatedAt.$gte = new Date(startDate);
    if (endDate) chatMatch.updatedAt.$lte = new Date(endDate);
  }

  const expertInteractionIds = await Interaction.distinct('_id', {
    expertFeedback: { $exists: true, $ne: null }
  });
  const qualifyingChats = expertInteractionIds.length
    ? await Chat.find({
      ...chatMatch,
      interactions: { $in: expertInteractionIds }
    }).select('_id chatId interactions user').lean()
    : [];

  const chatIds = uniqueObjectIds(qualifyingChats.map(chat => chat._id));
  const chatIdStrings = [...new Set(qualifyingChats.map(chat => chat.chatId).filter(Boolean))];
  const chatUserIds = uniqueObjectIds(qualifyingChats.map(chat => chat.user));
  const chatInteractionIds = uniqueObjectIds(qualifyingChats.flatMap(chat => chat.interactions || []));

  const interactions = chatInteractionIds.length
    ? await Interaction.find({ _id: { $in: chatInteractionIds } })
      .select('_id question answer expertFeedback publicFeedback autoEval context')
      .lean()
    : [];

  const questionIds = uniqueObjectIds(interactions.map(interaction => interaction.question));
  const answerIds = uniqueObjectIds(interactions.map(interaction => interaction.answer));
  const publicFeedbackIds = uniqueObjectIds(interactions.map(interaction => interaction.publicFeedback));
  const autoEvalIds = uniqueObjectIds(interactions.map(interaction => interaction.autoEval));
  const contextIds = uniqueObjectIds(interactions.map(interaction => interaction.context));

  const evals = autoEvalIds.length && collections.eval
    ? await collections.eval.find({ _id: { $in: autoEvalIds } })
      .select('_id expertFeedback')
      .lean()
    : [];
  const expertFeedbackIds = uniqueObjectIds([
    ...interactions.map(interaction => interaction.expertFeedback),
    ...evals.map(autoEval => autoEval.expertFeedback)
  ]);

  const answers = answerIds.length && collections.answer
    ? await collections.answer.find({ _id: { $in: answerIds } })
      .select('_id citation tools')
      .lean()
    : [];
  const citationIds = uniqueObjectIds(answers.map(answer => answer.citation));
  const toolIds = uniqueObjectIds(answers.flatMap(answer => answer.tools || []));

  const embeddings = collections.embedding && (chatIds.length || chatInteractionIds.length)
    ? await collections.embedding.find({
      $or: [
        { chatId: { $in: chatIds } },
        { interactionId: { $in: chatInteractionIds } }
      ]
    }).select('_id').lean()
    : [];
  const embeddingIds = uniqueObjectIds(embeddings.map(embedding => embedding._id));

  const byCollection = {
    chat: { _id: { $in: chatIds } },
    interaction: { _id: { $in: chatInteractionIds } },
    question: { _id: { $in: questionIds } },
    answer: { _id: { $in: answerIds } },
    expertfeedback: { _id: { $in: expertFeedbackIds } },
    publicfeedback: { _id: { $in: publicFeedbackIds } },
    eval: { _id: { $in: autoEvalIds } },
    context: { _id: { $in: contextIds } },
    citation: { _id: { $in: citationIds } },
    tool: { _id: { $in: toolIds } },
    embedding: { _id: { $in: embeddingIds } },
    sentenceembedding: { parentEmbeddingId: { $in: embeddingIds } },
    logs: { chatId: { $in: chatIdStrings } },
    user: { _id: { $in: chatUserIds } }
  };

  return { byCollection };
}

async function buildIndexStatusResponse(connection, collections) {
  const indexStatus = [];

  // First, check for any in-progress index builds using currentOp
  let buildingIndexes = {};
  try {
    const db = connection.connection.db;
    // Query currentOp for index build operations
    const currentOps = await db.admin().command({
      currentOp: true,
      $or: [
        { 'command.createIndexes': { $exists: true } },
        { 'msg': { $regex: /Index Build/i } }
      ]
    });

    // Map building indexes by collection name
    if (currentOps && currentOps.inprog) {
      for (const op of currentOps.inprog) {
        const ns = op.ns || '';
        const collName = ns.split('.').pop();
        if (collName) {
          if (!buildingIndexes[collName]) {
            buildingIndexes[collName] = [];
          }
          buildingIndexes[collName].push({
            indexName: op.command?.indexes?.[0]?.name || op.msg || 'unknown',
            progress: op.progress ? Math.round((op.progress.done / op.progress.total) * 100) : null
          });
        }
      }
    }
  } catch (opErr) {
    // currentOp may not be available on all MongoDB/DocumentDB versions
    console.warn('Could not check currentOp for index builds:', opErr.message);
  }

  for (const model of Object.values(collections)) {
    try {
      const indexes = await model.collection.indexes();
      // Get expected indexes from schema
      const schemaIndexes = model.schema.indexes() || [];
      const expectedCount = schemaIndexes.length + 1; // +1 for _id index

      // Check if this collection has indexes building
      const collName = model.collection.collectionName;
      const building = buildingIndexes[collName] || [];
      const isBuilding = building.length > 0;

      // Find which schema-defined indexes are missing
      const actualIndexKeys = indexes.map(idx => Object.keys(idx.key || {}).sort().join(','));
      const missingIndexes = [];
      for (const [schemaIdx] of schemaIndexes) {
        const expectedKeys = Object.keys(schemaIdx).sort().join(',');
        if (!actualIndexKeys.includes(expectedKeys)) {
          missingIndexes.push(Object.keys(schemaIdx).join(', '));
        }
      }

      let status;
      if (isBuilding) {
        status = 'building';
      } else if (indexes.length >= expectedCount && missingIndexes.length === 0) {
        status = 'complete';
      } else {
        status = 'incomplete';
      }

      indexStatus.push({
        collection: model.modelName,
        currentIndexCount: indexes.length,
        expectedIndexCount: expectedCount,
        indexes: indexes.map(idx => ({
          name: idx.name,
          keys: Object.keys(idx.key || {})
        })),
        missingIndexes: missingIndexes.length > 0 ? missingIndexes : undefined,
        building: isBuilding ? building : undefined,
        status
      });
    } catch (error) {
      indexStatus.push({
        collection: model.modelName,
        error: error.message,
        status: 'error'
      });
    }
  }

  const allComplete = indexStatus.every(s => s.status === 'complete');
  const anyBuilding = indexStatus.some(s => s.status === 'building');
  let message;
  if (anyBuilding) {
    message = 'Some indexes are currently building';
  } else if (allComplete) {
    message = 'All indexes are complete';
  } else {
    message = 'Some indexes may be incomplete';
  }

  return {
    message,
    allComplete,
    anyBuilding,
    collections: indexStatus
  };
}

// Last "Rebuild all indexes" run. In memory only: lost on restart, but each
// failure is also logged with [IndexBuildError].
let lastIndexRebuild = null;

// "Existing index build in progress on the same collection"
const DOCDB_INDEX_BUILD_IN_PROGRESS = 40333;

// Starts the rebuild without waiting for it — a full rebuild on production
// can outlast the request timeout. The page polls indexRebuildStatus.
function startIndexRebuild(collections) {
  const rebuild = {
    running: true,
    startedAt: new Date().toISOString(),
    finishedAt: null,
    success: [],
    failed: [],
    stillBuilding: []
  };
  lastIndexRebuild = rebuild;

  Promise.all(Object.values(collections).map(async model => {
    try {
      await model.createIndexes();
      rebuild.success.push(model.modelName);
      console.log(`Created indexes for ${model.modelName}`);
    } catch (error) {
      // DocumentDB builds one index per collection at a time. Another build
      // (Mongoose's own on startup, or an earlier rebuild) is still going and
      // finishes on its own, so this isn't a failure.
      if (error.code === DOCDB_INDEX_BUILD_IN_PROGRESS) {
        rebuild.stillBuilding.push({ collection: model.modelName, error: error.message, code: error.code });
        console.error(`[IndexBuildError] Failed to create indexes for ${model.modelName}:`, error);
        return;
      }
      rebuild.failed.push({
        collection: model.modelName,
        error: error.message,
        code: error.code // Include MongoDB error code if available (e.g., 11000 for duplicate key)
      });
      console.error(`[IndexBuildError] Failed to create indexes for ${model.modelName}:`, error);
    }
  })).finally(() => {
    rebuild.running = false;
    rebuild.finishedAt = new Date().toISOString();
  });

  return rebuild;
}

async function databaseManagementHandler(req, res) {
  if (!['GET', 'POST', 'DELETE', 'PATCH'].includes(req.method)) {
    res.setHeader('Allow', ['GET', 'POST', 'DELETE', 'PATCH']);
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const connection = await dbConnect();

    // Get all registered models from Mongoose
    const collections = Object.keys(mongoose.models).reduce((acc, modelName) => {
      acc[modelName.toLowerCase()] = mongoose.models[modelName];
      return acc;
    }, {});

    if (req.method === 'GET') {
      // Efficient chunked export using lastId (id-based pagination)
      // Treat collection=All as no collection filter (return list of collections)
      const { collection, limit = 1000, startDate, endDate, lastId, exportScope, action } = req.query;
      console.log(`Exporting collection: ${collection}, limit: ${limit}, startDate: ${startDate}, endDate: ${endDate}, lastId: ${lastId}, exportScope: ${exportScope}`);
      if (action === 'indexStatus') {
        return res.status(200).json(await buildIndexStatusResponse(connection, collections));
      }
      if (action === 'indexRebuildStatus') {
        return res.status(200).json({ rebuild: lastIndexRebuild });
      }
      const dateField = 'updatedAt';
      if (!collection || collection === 'All') {
        // Return list of available collections
        const exportable = Object.keys(collections).filter(isExportable);
        return res.status(200).json({
          collections: exportable,
          // No updatedAt means the export's date filter can't apply
          collectionsWithoutDates: exportable.filter(name => !collections[name].schema?.paths?.updatedAt)
        });
      }
      const model = isExportable(collection) ? collections[collection.toLowerCase()] : undefined;
      if (!model) {
        return res.status(400).json({ message: `Collection '${collection}' not found` });
      }
      // Build date filter if provided
      let queryFilter = {};
      if (exportScope === EXPERT_EVAL_CHATS_SCOPE) {
        const scope = await buildExpertEvalChatsExportScope(collections, { startDate, endDate });
        const scopedFilter = scope.byCollection[collection.toLowerCase()];
        if (!scopedFilter) {
          return res.status(400).json({ message: `Collection '${collection}' is not part of expert evaluation chat export` });
        }
        queryFilter = { ...scopedFilter };
      } else {
        // Only apply date filter if the model schema has updatedAt
        const hasUpdatedAt = model.schema && model.schema.paths && model.schema.paths.updatedAt;
        if ((startDate || endDate) && hasUpdatedAt) {
          queryFilter[dateField] = {};
          if (startDate) queryFilter[dateField].$gte = new Date(startDate);
          if (endDate) queryFilter[dateField].$lte = new Date(endDate);
        }
      }
      // Efficient id-based pagination
      addIdPaginationFilter(queryFilter, lastId);
      // Paginated export for a single collection with optional date filter
      const docs = await model.find(queryFilter)
        .sort({ _id: 1 }) // Ensure consistent ordering between chunks
        .limit(Number(limit))
        .lean();
      // One audit entry per collection per export, on its first page: who
      // exported what, so we know which export files exist. Keyed on the
      // request having no lastId, so a retried first page writes a second
      // entry and a caller starting mid-collection writes none. Only admins
      // reach this, and they can read the data anyway; it is a record, not a
      // control. Written alongside the count to save a round trip.
      const recordExport = lastId ? null : SettingsAuditService.recordAuditSafely(
        () => SettingsAuditService.recordAction({
          actorUserId: req.user?.userId,
          actorEmail: req.user?.email || 'Unknown admin',
          source: 'admin',
          action: 'database.exported',
          metadata: {
            collection: collection.toLowerCase(),
            scope: exportScope || 'all',
            startDate: startDate || null,
            endDate: endDate || null,
          },
        }),
        'Failed to record database export audit entry'
      );
      const [total] = await Promise.all([model.countDocuments(queryFilter), recordExport]);
      console.log(`Exported ${docs.length} documents from collection '${collection}'`);
      return res.status(200).json({
        collection,
        total,
        limit: Number(limit),
        lastId: docs.length ? docs[docs.length - 1]._id : null,
        data: docs
      });
    } else if (req.method === 'POST' && req.query.action === 'createIndexes') {
      // POST rather than PUT: the gated production network rejects PUT with 501
      if (lastIndexRebuild?.running) {
        return res.status(202).json({ alreadyRunning: true, rebuild: lastIndexRebuild });
      }
      return res.status(202).json({ alreadyRunning: false, rebuild: startIndexRebuild(collections) });
    } else if (req.method === 'POST') {
      // Support chunked upload via req.body.chunkPayload
      const { chunkIndex, totalChunks, fileName, chunkPayload, collection: requestedCollection } = req.body;
      if (!chunkPayload || typeof chunkPayload !== 'string' || chunkIndex === undefined || totalChunks === undefined || !fileName) {
        return res.status(400).json({ message: 'Chunked upload required. Missing chunkPayload, chunkIndex, totalChunks, or fileName.' });
      }
      try {
        // Assume chunkPayload is a UTF-8 string containing only complete lines (JSONL)
        const chunkText = chunkPayload;
        const lines = chunkText.split(/\r?\n/).filter(line => line.trim().startsWith('{'));

        // Initialize stats for this chunk
        // support skipped count when client asks to import only a subset of collections
        let stats = { inserted: 0, failed: 0, skipped: 0 };

        // Build a collection filter based on requestedCollection: All (default) | AllButLogs | specific collection or array of collections
        let collectionFilter = () => true;
        if (requestedCollection && requestedCollection !== 'All') {
          if (requestedCollection === 'AllButLogs') {
            collectionFilter = (name) => {
              const n = String(name || '').toLowerCase();
              return !(n.endsWith('log') || n.endsWith('logs'));
            };
          } else if (Array.isArray(requestedCollection)) {
            const set = new Set(requestedCollection.map(s => String(s).toLowerCase()));
            collectionFilter = (name) => set.has(String(name || '').toLowerCase());
          } else {
            const rc = String(requestedCollection).toLowerCase();
            collectionFilter = (name) => String(name || '').toLowerCase() === rc;
          }
        }

        // Initialize skipped examples container (up to 10)
        if (!stats.skippedExamples) stats.skippedExamples = [];
        // Process all complete lines in this chunk, applying the optional collectionFilter
        await processLines(lines, collections, stats, collectionFilter);

        // If this is the last chunk, the client should have sent any remaining incomplete line as a complete line
        const responsePayload = {
          message: `Chunk ${parseInt(chunkIndex) + 1} of ${totalChunks} uploaded and processed`,
          stats
        };

        if (parseInt(chunkIndex) + 1 === parseInt(totalChunks)) {
          responsePayload.message = 'Database import completed.';
        }
        return res.status(200).json(responsePayload);
      } catch (err) {
        console.error('Error processing chunk:', err);
        return res.status(500).json({ message: 'Error processing upload chunk', error: err.message });
      }
    } else if (req.method === 'DELETE') {
      // Drop all indexes
      const results = {
        success: [],
        failed: []
      };

      await Promise.all(Object.values(collections).map(async model => {
        try {
          await model.collection.dropIndexes();
          results.success.push(model.modelName);
          console.log(`Dropped indexes for ${model.modelName}`);
        } catch (error) {
          results.failed.push({
            collection: model.modelName,
            error: error.message
          });
          console.warn(`Error dropping indexes for ${model.modelName}:`, error.message);
        }
      }));

      return res.status(200).json({
        message: 'Database indexes dropped successfully',
        results
      });
    } else if (req.method === 'PATCH') {
      return res.status(200).json(await buildIndexStatusResponse(connection, collections));
    }
  } catch (error) {
    console.error('Database management error:', error);
    return res.status(500).json({
      message: 'Database operation failed',
      error: error.message
    });
  }
}

// Fields a model marks select: false, read from the schema. Nested fields
// come back as dotted paths ('a.b'). Fields inside arrays of subdocuments
// are not listed here.
export function secretFields(model) {
  const paths = model?.schema?.paths || {};
  return Object.keys(paths).filter((field) => paths[field].options?.select === false);
}

// Removes the model's secret fields from a document before it is imported.
// A nested field is removed whether the document nests it ({ a: { b } }) or
// spells it as one key ('a.b'), because $set accepts both.
export function stripSecretFields(doc, model) {
  for (const field of secretFields(model)) {
    delete doc[field];
    const parts = field.split('.');
    let parent = doc;
    for (const part of parts.slice(0, -1)) {
      parent = parent && typeof parent === 'object' ? parent[part] : undefined;
    }
    if (parent && typeof parent === 'object') delete parent[parts[parts.length - 1]];
  }
  return doc;
}

async function processLines(lines, collections, stats, collectionFilter = () => true) {
  // Group operations by collection for bulk processing
  const operationsByCollection = {};

  // Prepare bulk operations
  for (const line of lines) {
    if (!line.trim()) continue;

    try {
      const { collection, doc } = JSON.parse(line);
      if (!collection) {
        stats.failed++;
        continue;
      }
      const collectionName = String(collection).toLowerCase();

      // Not exported, so not imported. Checked before the subset filter:
      // that filter copies skipped lines into the response as examples,
      // and these rows carry secrets (session ids, device token hashes).
      if (!isExportable(collectionName)) {
        stats.skipped++;
        continue;
      }

      // If client requested a subset of collections, skip others
      if (!collectionFilter(collectionName)) {
        stats.skipped++;
        try {
          if (stats.skippedExamples && stats.skippedExamples.length < 10) {
            stats.skippedExamples.push(line.trim());
          }
        } catch (e) {
          // ignore push errors
        }
        continue;
      }

      if (!collections[collectionName]) {
        stats.failed++;
        continue;
      }

      // Imports never write secret (select: false) fields. Exports leave
      // them out, so a normal restore keeps the stored values.
      stripSecretFields(doc, collections[collectionName]);

      // Ensure createdAt and updatedAt are Date objects if they exist as strings
      if (doc.createdAt && typeof doc.createdAt === 'string') {
        doc.createdAt = new Date(doc.createdAt);
      }
      if (doc.updatedAt && typeof doc.updatedAt === 'string') {
        doc.updatedAt = new Date(doc.updatedAt);
      }

      // Initialize operations array for this collection if needed
      if (!operationsByCollection[collectionName]) {
        operationsByCollection[collectionName] = [];
      }

      // Collections with unique fields should use those fields as the filter
      // to prevent duplicate imports when _id differs but unique field matches
      const uniqueKeyMap = {
        user: 'email',
        setting: 'key'
      };

      const uniqueField = uniqueKeyMap[collectionName];
      let filter;
      if (uniqueField && doc[uniqueField]) {
        filter = { [uniqueField]: doc[uniqueField] };
      } else {
        filter = { _id: doc._id };
      }

      // Use $set to preserve timestamps for all collections
      operationsByCollection[collectionName].push({
        updateOne: {
          filter,
          update: { $set: doc }, // doc now has Date objects for timestamps if they were strings
          upsert: true
        }
      });

    } catch (err) {
      stats.failed++;
      console.error('Import parsing error:', err.message);
    }
  }

  // Execute bulk operations for each collection
  const BATCH_SIZE = 500; // Optimal batch size for MongoDB

  for (const [collectionName, operations] of Object.entries(operationsByCollection)) {
    const model = collections[collectionName];

    try {
      // Process in optimized batches
      for (let i = 0; i < operations.length; i += BATCH_SIZE) {
        const batch = operations.slice(i, i + BATCH_SIZE);
        // Disable timestamps so createdAt/updatedAt are preserved for all collections
        const bulkOptions = { ordered: false, timestamps: false };
        const result = await model.bulkWrite(batch, bulkOptions);

        // Update stats with batch results
        stats.inserted += (result.upsertedCount + result.modifiedCount);
      }
    } catch (err) {
      stats.failed += operations.length;
      console.error(`Bulk import error for ${collectionName}:`, err.message);
    }
  }
}

export default function handler(req, res) {
  return withProtection(databaseManagementHandler, authMiddleware, adminMiddleware)(req, res);
}
