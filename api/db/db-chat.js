import dbConnect from './db-connect.js';
import { Chat } from '../../models/chat.js';
import { requireString } from '../util/db-query.js';
import { authMiddleware, partnerOrAdminMiddleware, withProtection } from '../../middleware/auth.js';
import { DEFAULT_SERVICE_PROFILE_ID, getServiceProfile } from '../../config/service-profiles.js';

async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  let { chatId } = req.query;
  if (!chatId) {
    return res.status(400).json({ message: 'chatId query parameter required' });
  }
  chatId = requireString(chatId, 'chatId');

  try {
    await dbConnect();
    const chat = await Chat.findOne({ chatId })
      .populate({
        path: 'interactions',
        populate: [
          { path: 'context' },
          { path: 'expertFeedback', model: 'ExpertFeedback', select: '-__v' },
          { path: 'question', select: '-embedding' },
          {
            path: 'answer', select: '-embedding -sentenceEmbeddings', populate: [
              { path: 'sentences' },
              { path: 'citation' },
              { path: 'tools' },
            ]
          },
        ],
      });

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    // The client has no copy of the turn cap, and a ?chat= link reopens a chat
    // live: without this it couldn't tell a full chat from a fresh one. Every
    // stored chat is `default` until the Chat document stores its profile.
    const { maxTurns } = getServiceProfile(DEFAULT_SERVICE_PROFILE_ID);
    res.status(200).json({ chat, maxTurns });
  } catch (error) {
    console.error('Error fetching chat:', error);
    res.status(500).json({ message: 'Failed to fetch chat', error: error.message });
  }
}

export default function handlerWrapper(req, res) {
  return withProtection(handler, authMiddleware, partnerOrAdminMiddleware)(req, res);
}
