import CoveoQuotaService from '../../services/CoveoQuotaService.js';
import { authMiddleware, adminMiddleware, withProtection } from '../../middleware/auth.js';

// Today's Canada.ca (Coveo) request count against its daily limit (#2026),
// shown on the Settings page beside the limit.
async function settingSearchUsageHandler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  try {
    const { used, limit } = await CoveoQuotaService.getUsage();
    return res.status(200).json({ used, limit });
  } catch (_error) {
    return res.status(500).json({ message: 'Failed to read search usage' });
  }
}

export default function handler(req, res) {
  return withProtection(settingSearchUsageHandler, authMiddleware, adminMiddleware)(req, res);
}
