import mongoose from 'mongoose';

// A sign-up in progress: one row per email address that asked to create an
// account (Phase 2 PR B in docs/plans/auth-hardening.md). The User is only
// created when someone opens the emailed link and chooses a password, so an
// address nobody owns never becomes an account.
//
// - tokenHash: SHA-256 of the token in the latest link (api/auth/reset-token.js).
//   Absent when the address already has an account: that request sends a
//   "you already have an account" email instead, and has no link to open.
// - lastSentAt: when an email was last sent for this address. Sign-up sends
//   at most one email per address per SIGNUP_EMAIL_COOLDOWN_MS, so the form
//   can't be used to flood someone's inbox.
//
// No TTL index: expired rows are refused by the lookup and replaced by the
// next request for the same address. Removing unfinished ones is planned as a
// scheduled job (plan Phase 2, "Sign-up request clean-up job"). Confirm TTL
// index behaviour on DocumentDB 8 before adding one on expiresAt instead.
const signupRequestSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  // select: false keeps it out of queries and database exports. Lookups only
  // filter on it.
  tokenHash: { type: String, select: false, index: true },
  expiresAt: { type: Date },
  lastSentAt: { type: Date, required: true },
}, {
  timestamps: true,
  versionKey: false,
});

export const SignupRequest = mongoose.models.SignupRequest
  || mongoose.model('SignupRequest', signupRequestSchema);
