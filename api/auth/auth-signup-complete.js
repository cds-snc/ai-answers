/**
 * Sign-up — Step 2 of 2 (this file)
 *
 * 1. Someone opened the link from the sign-up email (auth-signup.js),
 *    landing on RegisterCompletePage with the token (`code`) from the URL.
 * 2. They choose a password and submit.
 * 3. This handler finds the sign-up request by the token's hash, checks the
 *    expiry, and creates the account. Opening the link proves they own the
 *    address; choosing the password here means only they know it.
 *
 * The account is an inactive partner until an admin activates it, and gets no
 * session: a session would carry passport.user, and the rate limiter would
 * treat it as signed in (plan F3). The only exception is the very first user
 * ever, who becomes an active admin and is signed in.
 *
 * Security controls:
 * - Token is 32 random bytes, stored only as a hash, with a 24-hour expiry
 * - One generic invalid-link response for every refusal
 * - Server-side password rule, checked before the token so a refused password
 *   leaves the link usable
 * - The unique email index makes the link work once: a second submit can't
 *   create a second account
 */
import os from 'os';
import dbConnect from '../db/db-connect.js';
import { User } from '../../models/user.js';
import { SignupRequest } from '../../models/signupRequest.js';
import { meetsPasswordRule } from '../../src/utils/auth/passwordRule.js';
import { requireString } from '../util/db-query.js';
import { hashResetToken } from './reset-token.js';

const DUPLICATE_KEY = 11000;

const invalidLink = (res) => res.status(401).json({
  success: false,
  code: 'SIGNUP_INVALID_LINK',
  message: 'invalid or expired link'
});

// Creates the account. The first user ever is created as an active admin, in
// the same write. isFirstAdmin has a unique index, so if two sign-ups both
// find the database empty, only one save can claim it. Returns null if the
// email already has an account.
async function createUser(email, password) {
  const buildUser = (asFirstAdmin) => new User({
    email,
    password,
    role: asFirstAdmin ? 'admin' : 'partner',
    active: asFirstAdmin,
    ...(asFirstAdmin ? { isFirstAdmin: true } : {})
  });

  const databaseIsEmpty = !(await User.exists({}));
  let user = buildUser(databaseIsEmpty);
  try {
    await user.save();
    return user;
  } catch (err) {
    if (err?.code !== DUPLICATE_KEY) throw err;
    // A partner save can only collide on the email.
    if (!databaseIsEmpty) return null;
    // Either another sign-up claimed isFirstAdmin first, or the email is
    // taken. Saving as a partner settles both without reading which index
    // failed: it succeeds in the first case and collides on the email again
    // in the second.
    user = buildUser(false);
    try {
      await user.save();
      return user;
    } catch (retryErr) {
      if (retryErr?.code === DUPLICATE_KEY) return null;
      throw retryErr;
    }
  }
}

const signupCompleteHandler = async (req, res) => {
  try {
    const { code, password } = req.body || {};

    // A link missing its ?code= sends the literal "undefined" or "null".
    if (!code || code === 'undefined' || code === 'null') {
      return invalidLink(res);
    }
    if (!meetsPasswordRule(password)) {
      return res.status(400).json({ success: false, code: 'PASSWORD_RULE', message: 'password does not meet the rule' });
    }

    await dbConnect();

    const tokenHash = hashResetToken(requireString(code, 'code'));
    // Production reads from replicas by default (secondaryPreferred). The
    // token may have just been written to the primary, so read it from there.
    const request = await SignupRequest.findOne({ tokenHash, expiresAt: { $gt: new Date() } }).read('primary');
    if (!request) {
      console.warn(`[auth-signup-complete][${os.hostname()}] Sign-up refused: no request for this token, or it expired`);
      return invalidLink(res);
    }

    const user = await createUser(request.email, password);

    // Used up whether or not this submit created the account. Only this
    // token: a newer link sent since the read above is left alone.
    await SignupRequest.deleteOne({ _id: request._id, tokenHash });

    if (!user) {
      // The address already has an account: a second submit of the same
      // link, or an account made since the link was sent.
      console.warn(`[auth-signup-complete][${os.hostname()}] Sign-up refused: the address already has an account`);
      return invalidLink(res);
    }

    const body = {
      success: true,
      user: {
        email: user.email,
        role: user.role,
        active: user.active,
        createdAt: user.createdAt
      }
    };

    console.info(`[auth-signup-complete][${os.hostname()}] Account created (${user.active ? 'first admin' : 'pending activation'})`);

    if (!user.active) {
      return res.status(201).json(body);
    }

    req.login(user, (err) => {
      if (err) {
        console.error('Login after signup error:', err);
        return res.status(500).json({ success: false, message: 'Signup succeeded but login failed' });
      }
      return res.status(201).json(body);
    });
  } catch (error) {
    console.error(`[auth-signup-complete][${os.hostname()}] Error:`, error);
    return res.status(500).json({ success: false, message: 'Error during signup' });
  }
};

export default signupCompleteHandler;
