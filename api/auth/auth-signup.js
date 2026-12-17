/**
 * Sign-up — Step 1 of 2 (this file)
 *
 * 1. Someone enters an email address on RegisterPage.
 * 2. This handler emails that address:
 *    - no account yet: a link to choose a password (auth-signup-complete.js)
 *    - already an account: a notice with links to sign in or reset the password
 * 3. The response is the same either way, so the API can't be used to learn
 *    which addresses have accounts.
 *
 * No User is created here. Only someone who can read the mailbox can open
 * the link and set the password, so nobody can sign up with an address they
 * don't own, or claim someone else's address before they do (plan F3,
 * Phase 2 PR B in docs/plans/auth-hardening.md).
 *
 * Abuse control: at most one email per address per SIGNUP_EMAIL_COOLDOWN_MS.
 * A request inside the cooldown gets the same response and sends nothing.
 * Per-address only, not per-IP: behind Akamai and the VPN, many users can
 * share an IP (plan Phase 1 status, item 8).
 */
import os from 'os';
import dbConnect from '../db/db-connect.js';
import { User } from '../../models/user.js';
import { SignupRequest } from '../../models/signupRequest.js';
import GCNotifyService from '../../services/GCNotifyService.js';
import { SettingsService } from '../../services/SettingsService.js';
import { isValidEmail, normalizeEmail } from '../../src/utils/auth/validateEmail.js';
import { getPath } from '../../src/utils/routes.js';
import { createResetToken } from './reset-token.js';

// How long a sign-up link works. Longer than a reset link: someone may
// sign up and only read the email the next day.
export const SIGNUP_TOKEN_TTL_MS = 24 * 60 * 60 * 1000;
// Least time between two sign-up emails to the same address.
export const SIGNUP_EMAIL_COOLDOWN_MS = 15 * 60 * 1000;

const DUPLICATE_KEY = 11000;

const SENT = {
  success: true,
  message: 'If this address can be used, we sent it an email with the next step.'
};

const pageLink = (baseUrl, route, lang, query = '') =>
  `${String(baseUrl || '').replace(/\/+$/, '')}${getPath(route, lang)}${query}`;

const getTemplateIds = () => ({
  verify: SettingsService.get('notify.signupTemplateId') || process.env.GC_NOTIFY_SIGNUP_TEMPLATE_ID,
  exists: SettingsService.get('notify.signupExistsTemplateId') || process.env.GC_NOTIFY_SIGNUP_EXISTS_TEMPLATE_ID,
});

const signupHandler = async (req, res) => {
  try {
    const { email } = req.body || {};

    // The page checks this first; this stops direct API calls.
    const normalizedEmail = typeof email === 'string' ? normalizeEmail(email).toLowerCase() : '';
    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({ success: false, code: 'INVALID_EMAIL', message: 'Invalid email' });
    }

    // Checked before anything is stored, so a missing template doesn't use up
    // the address's cooldown.
    const templateIds = getTemplateIds();
    if (!templateIds.verify || !templateIds.exists) {
      console.error('[auth-signup] Sign-up email template IDs not configured');
      return res.status(500).json({ success: false, message: 'server configuration error' });
    }

    await dbConnect();

    const accountExists = Boolean(await User.exists({ email: normalizedEmail }));
    const now = new Date();
    const link = accountExists ? null : createResetToken(SIGNUP_TOKEN_TTL_MS);

    // Claim this address's send slot in one atomic write. The filter only
    // matches a request whose cooldown is over; inside the cooldown the upsert
    // tries to insert a second row for the email and hits its unique index.
    // **That unique index is the whole limit**: without it every request
    // inserts a new row and sends. It must exist on DocumentDB (see
    // docs/coding-agent-docs/admin-and-auth.md).
    // A new link's token is stored only after the email is sent (below), so a
    // failed send leaves the earlier link working.
    let claimed;
    try {
      claimed = await SignupRequest.findOneAndUpdate(
        { email: normalizedEmail, lastSentAt: { $lte: new Date(now.getTime() - SIGNUP_EMAIL_COOLDOWN_MS) } },
        link
          ? { $set: { lastSentAt: now } }
          : { $set: { lastSentAt: now }, $unset: { tokenHash: '', expiresAt: '' } },
        { upsert: true, new: true }
      );
    } catch (err) {
      if (err?.code !== DUPLICATE_KEY) throw err;
      console.info(`[auth-signup][${os.hostname()}] Sign-up email skipped: address is in its cooldown`);
      return res.status(202).json(SENT);
    }

    const baseUrl = SettingsService.get('site.baseUrl') || process.env.FRONTEND_URL || 'http://localhost:3000';
    const personalisation = link
      ? {
        link_en: pageLink(baseUrl, 'register-complete', 'en', `?code=${encodeURIComponent(link.token)}`),
        link_fr: pageLink(baseUrl, 'register-complete', 'fr', `?code=${encodeURIComponent(link.token)}`),
      }
      : {
        signin_link_en: pageLink(baseUrl, 'signin', 'en'),
        signin_link_fr: pageLink(baseUrl, 'signin', 'fr'),
        reset_link_en: pageLink(baseUrl, 'reset-request', 'en'),
        reset_link_fr: pageLink(baseUrl, 'reset-request', 'fr'),
      };

    try {
      await GCNotifyService.sendEmail({
        email: normalizedEmail,
        templateId: link ? templateIds.verify : templateIds.exists,
        personalisation,
      });
    } catch (err) {
      // Give the slot back so the person can try again straight away. Only
      // if it is still ours: a later request may have claimed it.
      await SignupRequest.updateOne(
        { _id: claimed._id, lastSentAt: now },
        { $set: { lastSentAt: new Date(0) } }
      ).catch(() => {});
      throw err;
    }

    if (link) {
      // The new link replaces the old one, so earlier links stop working.
      // Only while the slot is still ours.
      await SignupRequest.updateOne(
        { _id: claimed._id, lastSentAt: now },
        { $set: { tokenHash: link.tokenHash, expiresAt: link.expiresAt } }
      );
    }

    console.info(`[auth-signup][${os.hostname()}] Sign-up email sent (${link ? 'link' : 'existing account notice'})`);
    return res.status(202).json(SENT);
  } catch (error) {
    console.error(`[auth-signup][${os.hostname()}] Error:`, error);
    return res.status(500).json({ success: false, message: 'Error during signup' });
  }
};

export default signupHandler;
