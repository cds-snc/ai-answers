import dbConnect from '../db/db-connect.js';
import { Batch } from '../../models/batch.js';
import { BatchItem } from '../../models/batchItem.js';
import { requireObjectIdString, requireLiteralString } from '../util/db-query.js';
import { batchAccessFilter } from '../util/batch-access.js';
import { authMiddleware, partnerOrAdminMiddleware, withProtection } from '../../middleware/auth.js';
import { MAX_BATCH_ITEMS } from '../../src/config/batch.js';
import { resolveSearchProvider } from '../../src/config/searchProviders.js';
import { SettingsService } from '../../services/SettingsService.js';

async function batchPersistHandler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const batchData = req.body;
    console.log(`[batch-persist] called with:`, batchData);
    if (!batchData) return res.status(400).json({ message: 'Missing batch data' });

    let batchId = null;
    if (batchData._id) {
      batchId = requireObjectIdString(batchData._id, 'batch ID');
    }

    await dbConnect();
    const configuredSearchProvider = resolveSearchProvider(SettingsService.get('search.default'));

    // If a batchId is provided, update that existing batch. Never upsert: an
    // unknown id must not create a batch with no owner.
    if (batchId) {
      console.log(`[batch-persist] updating existing batch ${batchId}`);

      // Ownership goes in the update's own filter (below), so the check and
      // the write are one query with no gap between them.
      const access = batchAccessFilter(req.user);
      if (!access) return res.status(404).json({ message: 'Batch not found' });

      // Whitelist and sanitize updatable fields to avoid operator injection
      const allowedFields = [
        'status',
        'type',
        'workflow',
        'name',
        'aiProvider',
        'searchProvider',
        'pageLanguage',
      ];

      const safeSet = {};
      for (const key of allowedFields) {
        if (Object.prototype.hasOwnProperty.call(batchData, key) && batchData[key] != null) {
          // Use requireLiteralString to enforce a safe pattern and length
          try {
            safeSet[key] = key === 'searchProvider'
              ? resolveSearchProvider(batchData[key], configuredSearchProvider)
              : requireLiteralString(batchData[key], key);
          } catch (err) {
            return res.status(400).json({ message: `Invalid value for ${key}` });
          }
        }
      }

      // Prevent updating createdBy or _id via this endpoint
      const updated = await Batch.findOneAndUpdate(
        { _id: batchId, ...access },
        { $set: safeSet },
        { returnDocument: 'after' }
      );
      console.log(`[batch-persist] updated result:`, updated ? { _id: updated._id } : null);

      if (!updated) {
        return res.status(404).json({ message: 'Batch not found' });
      }

      return res.status(200).json(updated);
    }

    // No batchId provided: create a new batch and generate a batchId if missing
    if (!batchData._id) {
      // Backstop the client-side cap: reject oversized batches before creating any
      // documents so a partner/admin can't overload downstream rate limits.
      if (Array.isArray(batchData.items) && batchData.items.length > MAX_BATCH_ITEMS) {
        return res.status(400).json({
          message: `Batch exceeds the maximum of ${MAX_BATCH_ITEMS} questions (received ${batchData.items.length}).`,
        });
      }
      console.log(`[batch-persist] creating new batch (batchId will be set to _id) with ${batchData.items?.length || 0} items`);
      const batch = new Batch({
        ...batchData,
        searchProvider: resolveSearchProvider(batchData.searchProvider, configuredSearchProvider),
        createdBy: req.user?.userId || '',
      });
      await batch.save();

      // For compatibility and to avoid confusion, set the batchId field to the
      // string value of the Mongo-generated _id. This lets callers continue
      // using `batchId` while we standardize on the document _id.
      batch.batchId = batch._id.toString();
      await batch.save();

      // If caller included items (simple option A), create BatchItem docs linked to this batch.
      // Expect items to be an array of { rowIndex?, originalData? }
      if (Array.isArray(batchData.items) && batchData.items.length) {
        try {
          const toInsert = batchData.items.map((it, idx) => ({
            batch: batch._id,
            rowIndex: it?.rowIndex ?? idx,
            originalData: it?.originalData ?? it ?? {},
          }));
          console.log(`[batch-persist] creating ${toInsert.length} BatchItems`);
          await BatchItem.insertMany(toInsert, { ordered: false });
        } catch (err) {
          // Log and continue - item creation shouldn't block batch creation
          console.error('Failed to create batch items:', err);
        }
      }
      return res.status(201).json(batch);
    }


  } catch (error) {
    console.error('Error persisting batch:', error);
    return res.status(500).json({ message: 'Failed to persist batch', error: error.message });
  }
}

export default function handler(req, res) {
  return withProtection(batchPersistHandler, authMiddleware, partnerOrAdminMiddleware)(req, res);
}
