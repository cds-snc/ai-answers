# Plan: Harden admin sign-up, sign-in, password reset and two-factor authentication

Status (2026-12-17): merged: Phase 1 (PR #1939), the Phase 1 clean-up PR (#1948), the F5 fix (#1966), Phase 2 PR A (#1970), "Remember this device" (#1972), the F6 token change (#1980) and the F7 quick fix (#2060). Phase 2 PR B1 (email verification) ships as two PRs (2026-12-17): B1a, the link page and its endpoint, not reachable yet, PR #2134 on branch `auth-hardening-signup-verify`, not yet merged; then B1b, the switch to email-first sign-up, stacked on it on branch `auth-hardening-signup-switch`, not yet merged. B1b needs two new GC Notify templates; B1a adds their Settings fields, so they can be set before B1b ships. Phase 2 PR C, the sign-up request clean-up job and Phase 3 are not started; PR B2 (account clean-up) was dropped. 2FA is on in staging for testing and stays off in production until every item in "Before turning 2FA on in production" is done. Priority reduced by the VPN/firewall setup; see the deployment context section. Findings are from reading the code (not exploited against a
running system). Read `docs/coding-agent-docs/admin-and-auth.md` for how auth works today.

Standards this follows: OWASP ASVS v4 §2 (authentication) and §3 (sessions), OWASP
Authentication and Forgot-Password cheat sheets, NIST SP 800-63B (out-of-band authenticators,
rate limiting, password guidance).

## Findings

### F1. 2FA is not tied to the password step (High, when `twoFA.enabled` is on)

- `auth-login.js` stores `req.session.pendingUser` after the password check. **Nothing ever
  reads it back.**
- `auth-verify-2fa.js` and `auth-send-2fa.js` identify the user from `req.body.email` alone,
  and `auth-verify-2fa.js` ends in `req.login(user)`. A caller who has never presented the
  password can be logged in with just an email address and a valid code.
- Both are unauthenticated and answer `404 user not found` for unknown emails, so they also
  enumerate accounts, and `auth-send-2fa` can be used to email-bomb any registered address.

### F2. The 2FA code is guessable and unlimited (High, combined with F1)

- Code is a 6-digit TOTP from a permanent per-user secret (`TwoFAService.js`), accepted with
  `window: 20`, so 41 codes are valid at any moment: about 1 in 24,000 per guess.
- No attempt counter and no lockout (compare password reset: 5 tries then 30 minutes).
- The code is not single-use. A code stays valid for about 10 minutes and can be replayed.
- The general rate limiter does not help. It keys on `visitorId`, then session id, then IP
  (`buildRateLimiterIdentity`). A client that discards cookies gets a new session and a new
  bucket on every request. Bot detection only blocks known bot User-Agents, and the
  fingerprint check only covers `chat-graph-run`.
- Net effect: an attacker who knows only an admin's email address could expect to guess a valid
  code in tens of thousands of requests, with no mailbox access and no password.
- The schema already has unused `twoFACode` / `twoFAExpires` fields, left over from an earlier
  design.

### F3. Sign-up has no email verification and no abuse controls (Medium–High)

**Can an account be created for an address nobody owns? Yes.** `auth-signup.js`:

- Accepts any string as the email. There is no format check on the server (the browser's
  `type="email"` is the only check), no verification email, and no domain restriction. The
  `account@account.com` accounts you saw are exactly this.
- No CAPTCHA, honeypot or sign-up-specific rate limit. The fingerprint check does not cover it.
  The only brake is the generic public bucket, which resets with each new session (see F2).
- Creates the user as `active: false`. This is the control that works: an unverified account
  cannot sign in or reach any data until an admin activates it. So the damage is clutter in the
  Manage user accounts page, admin time wasted, and a risk that an admin activates a fake
  account by mistake. It is not data exposure.
- Side effects worth fixing:
  - It calls `req.login()` even for inactive users. `deserializeUser` then rejects them, but the
    session still carries `passport.user`, and the rate limiter treats that as signed in. A bot
    that signs up therefore moves to the signed-in bucket. In production that is 999 requests
    per minute against 20 for anonymous users, so effectively unlimited.
  - Returns `User already exists` (400), so account existence is enumerable by calling the API
    directly. The sign-up page hides it, but the API does not.
  - No server-side password rule. The 8-character minimum is only enforced in the browser, so
    direct API calls can set a 1-character password.
  - First-user-becomes-admin uses a non-atomic `countDocuments()`. On a fresh or emptied
    database, whoever signs up first becomes admin, and two simultaneous requests could both.

### F4. Smaller gaps found on the way

- No lockout on password login (`auth-login.js`), only the general limiter.
- Password reset does not end existing sessions. A stolen session survives a reset.
- Email addresses are written to logs by `GCNotifyService`. Check this is acceptable under the
  privacy position in the system card.
- Email-only 2FA shares a mailbox with password reset, so it does not protect against mailbox
  compromise. That is a known limit of this design and should be stated plainly, not fixed here.

### F5. The admin users list sends sign-in secrets to the browser (Medium, found 2026-10-16)

`UserService.listUsers()` (`GET /api/user/user-users`, admin only) leaves out only `password`,
so every user's full document reaches the Users page. That includes `resetPasswordSecret` (the
permanent key behind password-reset codes: holding it is enough to make valid reset codes for
that account), `twoFACode` (hash of the current sign-in code), the legacy `twoFASecret`, and the
lockout counters. The page uses only `_id`, `email`, `role`, `active`, `institution`, `group` and
`createdAt`. Live in production today whether or not 2FA is on; admin is VPN-only, but the
secrets still sit in browser memory, devtools and any saved network trace.

Fix in its own small PR, not tied to a phase: return only the fields the page uses (an allowlist,
not an exclusion list) and test that no secret or counter field comes back. In the same file, stop
sending `error.message` in the 500 responses.

**Status (2026-10-23): built on branch `auth-hardening-emails`, not yet merged.** One allowlist
(`ADMIN_USER_FIELDS` in `services/UserService.js`) covers both `listUsers` and the PATCH response
from `adminUpdateUser`. PATCH had the same leak, because it also left out only `password`, and the
page replaces the saved row with that response. The 500 responses no longer include
`error.message`. Test: `api/user/__tests__/user-users-fields.test.js`.

Follow-ups found in review, each its own PR:
- **Hide secret fields by default.** Done (2026-11-12, branch `fix/hide-credential-fields`).
  `password`, `resetPasswordTokenHash` and `twoFACode` in `models/user.js`, and `tokenHash` in
  `models/trustedDevice.js`, are `select: false`, so no query returns them unless it asks. Then
  F5 can't come back through some other endpoint, and database exports leave them out. Sign-in
  (`config/passport.js`), 2FA verify (`services/TwoFAService.js`) and reset
  (`api/auth/auth-reset-password.js`) select them with `+field`. Trusted-device lookups only
  filter on `tokenHash`, so they need no change. The lockout counters stay readable: they are
  not secrets. Aggregation `$lookup` ignores `select: false`, so every pipeline that joins
  `users` and returns or writes the user adds `omitUserSecrets('user')` (`models/user.js`) right
  after the join: `api/chat/chat-export-logs.js`. `api/db/db-chat-logs.js` had the same join in
  a filtered branch that sent the hashes to any signed-in user; no page called that branch, so
  it was removed (branch `chore/remove-dead-chat-logs-filters`). Trusted devices are left out of database
  export and import: without the hash the rows are useless. Each Database page export writes a
  `database.exported` audit entry; it is a record, not a control (a retried first page logs
  twice, a caller starting mid-collection logs nothing). Tests:
  `__tests__/auth-credential-fields.integration.test.js`,
  `api/db/__tests__/db-export-credentials.test.js` and (chat owner as email only)
  `api/db/__tests__/db-chat-logs.test.js`.
- **Validate `role` in `adminUpdateUser`.** It accepts any string, and the update runs without
  schema validators, so the `['admin', 'partner']` enum is never checked. A PATCH with
  `role: 'superadmin'` is saved as is. Check it like `institution` and `group`. Until then, the
  chat-log endpoints' `partnerOrAdminMiddleware` turns such an account away (added on branch
  `chore/remove-dead-chat-logs-filters`).
- **Remove or fix the `batchId` path in `api/chat/chat-export-logs.js`.** Separate from
  `api/db/db-chat-logs.js`, the Batches page's export, which `chore/remove-dead-chat-logs-filters`
  fixed. No page sends `batchId` to `chat-export-logs.js`. It has two bugs: it keeps the default
  7-day `createdAt` window, so a batch that ran earlier exports nothing, and only the unfiltered
  branch reads it, so adding any dashboard filter (e.g. `department`) drops `batchId` and its
  `findAccessibleBatch` check and exports every matching chat. Likely remove it, as
  `chore/remove-dead-chat-logs-filters` did for `db-chat-logs.js`'s unused filters.

### F6. Password reset links use a guessable 6-digit code (Medium, found 2026-10-28)

The reset link carries a 6-digit TOTP code made from `resetPasswordSecret`. The code is checked
when the new password is submitted, not when the link is opened.

- With `window: 2`, links stopped working 60 to 90 seconds after they were sent, before people
  could finish. PR #1978 sets `window: 20` (±10 minutes) as a quick fix.
- That makes 41 codes valid at once. The 5-try lockout clears after 30 minutes, so someone who
  keeps guessing gets about 240 guesses a day: about a 1% chance per day. Anyone can start this
  with only an email address, and the secret stays until a reset succeeds.
- **That 1% is per account.** The lockout counts per account, so guessing against every account
  at once adds up: about 25% a day that some account falls with 30 accounts. GC addresses
  follow `firstname.lastname`, so the emails are easy to guess.
- **Sign-up gave every account a reset secret.** No email has to be sent first, so the owner gets
  no warning email while someone guesses.
- **Simultaneous requests can probably beat the 5-try limit** (from reading the code, not
  tested). The handler reads the lockout, then checks the code, and only locks after the 5th
  failure, so requests that arrive together all get a guess. The API rate limiter keys on the
  session, and a client that sends no cookie gets a new one each time.
- With 2FA off in production, a successful reset gives full access.
- The standard (OWASP Forgot Password cheat sheet) is a long random single-use token, stored
  hashed, with an expiry. It can't be guessed, so the link lifetime doesn't trade off against
  security.
- History: reset used that standard design until 2026-01-06 (`4e0bbb151`). It was replaced the
  day links failed with "invalid or expired token", and the cause wasn't found. Commits that day
  suspected a stale save overwriting the token, then database copies out of sync across servers.
  The first TOTP version reused one secret per user, which hid both. Secret rotation per request
  came back in `84ad7ac93` (2026-04-08), so today's code would hit the same failure if it still
  exists.
- Possible causes, found 2026-10-30:
  - A user who asks for a second email and then clicks the first link gets "invalid", because
    the second request replaced the first. That stays: only the latest link should work.
  - Production connects with `readPreference=secondaryPreferred`
    (`terragrunt/aws/database/documentdb.tf`), so a read could go to a replica that hadn't
    caught up. **Only if the cluster has more than one instance:** the Terraform default
    (`docdb_instance_count`) is 1 and no environment overrides it, and with no replica every
    read goes to the primary. Ask infrastructure how many instances run. The reset handler
    reads from the primary either way.

### F7. A role change doesn't reach sessions that are already signed in (Medium, AIA-015, found 2026-11-25)

Reproduced on a running system, not just found by reading the code. A signed-in session kept its
partner access after the account was demoted to user in the database. A new sign-in correctly
got 403.

- `deserializeUser` (`config/passport.js`) loads the user from the database on every request, but
  only checks `active`. It then returned the session copy, which holds the role from sign-in.
- `verifyAdmin` / `verifyPartner` (`middleware/auth.js`) trust that `req.user.role`. A demoted
  admin keeps user management, settings, database export/import and every chat log.
- The session is `rolling: true` (`middleware/express-session.js`), so using it keeps it alive.
  The stale role can last for as long as the person keeps using it.
- `UserService.adminUpdateUser` revokes trusted devices on a role change, but nothing touches
  live sessions.
- Needs a former admin with a live session, and an operator who changes the role instead of
  deactivating. Deactivation is checked on every request, so it already works as the workaround.
- Fix: the quick fix below, then Phase 3.1 for the full fix.

## Deployment context: admin behind the Akamai firewall and VPN

Production has `twoFA.enabled` off. Admin access is meant to be reachable only from the
Government of Canada VPN, enforced at Akamai, and that is planned to be permanent. This lowers
urgency; it does not remove the work. **The repo cannot confirm the rule** (it only holds the
Akamai domain-ownership DNS records), so the first step is to verify it:

- Does the rule cover the **API paths** (`/api/auth/*`, `/api/user/*`, `/api/setting/*`,
  `/api/db/*`), or only the page URLs? The sign-in and sign-up pages are served by the same
  public site as the chat. Blocking `/en/admin` while leaving `/api/auth/auth-login` open
  protects nothing.
- Is the load balancer reachable **directly**, bypassing Akamai? **Answered (December 2026): no.**
  Since v1.218.1 the listener forwards only requests that carry Akamai's secret
  `X-Origin-Verify` header and answers everything else with a 403 (see
  [infrastructure-diagram.md](../architecture/infrastructure-diagram.md#origin-lock-akamai-to-load-balancer)).
- Both language hosts (`ai-answers` and `reponses-ia`) need the same rule.
- Fake accounts like `account@account.com` exist. Confirmed by the maintainer: they were created
  before the current restriction, so they show sign-up was open to the internet before the
  firewall. The permanent setup is public chat open, admin side VPN-only.

**Observed (October 2026):** from outside the VPN the whole site, public chat included, redirects
to a canada.ca 503 "AI Answers is not available" page. That page says public access is restricted
while infrastructure work takes place, so it is a **temporary full-site block, not the permanent
setup**. The permanent setup needs the chat public and the admin side VPN-only, which means a
path-level rule. When public access reopens, use an **allow-list**: only the public chat pages
and the specific public API routes are open to everyone, and everything else (all of
`/api/auth`, `/api/user`, `/api/setting`, `/api/db` and the rest of the admin APIs, plus the
sign-in and sign-up pages) is VPN-only by default. A block-list of admin paths would let any new
admin endpoint go live unprotected. Re-run the off-VPN checks against the new rule before reopening.

If the rule covers the API paths and the origin is closed:

| Item | Effect of the firewall |
|---|---|
| F1, F2 (2FA) | **Dormant while 2FA is off**: the endpoints return 403. It is a trap for whoever turns 2FA on later. Either fix before it is ever enabled, or remove the 2FA code. Not urgent. |
| F3 (sign-up flood) | External bots can't reach it. Phase 2 drops to low priority: server-side password rule, no auto-login at sign-up and the generic response are cheap and still worth doing. Email verification and domain allow-list become optional. |
| Password login lockout (F4) | **Rises in importance.** With 2FA off, the password is the only factor, and VPN membership is a very large population (every GC employee and any compromised GC workstation). |
| Session end on reset (Phase 3.1) | Unchanged. |

Other effects:

- **Per-IP limits can backfire.** VPN users likely share a few egress IPs, so an IP-keyed limiter
  could lock out every partner at once. Key auth limits on the account, with IP only as a loose
  backstop.
- A network boundary is one layer, not an authentication control. A misconfigured rule, a
  direct-to-origin path or a bad Akamai change silently removes it, and nothing in the app would
  notice. Keep the cheap in-app controls.
- If the firewall is the intended permanent control, say so in `SYSTEM_CARD.md` and
  `SYSTEM_CARD_FR.md` only once the API coverage above is confirmed. Don't state it until then.

## Plan

Phases are ordered by risk. Phase 1 should ship on its own and fast. Each phase is a separate
PR (AGENTS.md rule 14).

### Phase 1: Fix 2FA (F1, F2). Do this first.

1. **Bind verification to the login attempt.**
   - `auth-login.js` creates a challenge after a correct password and stores its id in the
     session, replacing the unused `pendingUser`.
   - `auth-verify-2fa.js` and a resend endpoint ignore `req.body.email`. They read the user
     only from that session challenge, and return a single generic failure when there is none.
   - Remove the unauthenticated `auth-send-2fa` route. Resend is the same session-bound call,
     with a cooldown of about 60 seconds and a cap of about 3 per challenge.
2. **Replace the TOTP-with-window design with a per-challenge one-time code.**
   - Generate 6–8 random digits with `crypto.randomInt`. Store an HMAC of the code, an expiry
     (10 minutes) and an attempt counter on the user record (reuse or replace `twoFACode` /
     `twoFAExpires`). Compare with `crypto.timingSafeEqual`.
   - Single use: delete on success. A new challenge replaces any earlier one.
   - Attempt counter lives **in the database, not the session**, because an attacker can throw
     the session away. 5 wrong codes invalidate the challenge. Repeated invalidations lock 2FA
     for the account for 30 minutes (same shape as the reset lockout, atomic `$inc`).
   - Drop `twoFASecret` use for sign-in. It can stay in the schema until a cleanup migration.
3. **Rate limit auth endpoints by IP and by account**, not by session. Add a dedicated limiter
   (`rate-limiter-flexible` is already a dependency) in front of `/api/auth/*`, keyed by
   `req.ip` and by normalized email. **Production currently has `session.rateLimitPersistence` set to
   Memory**, so each ECS task keeps its own counters. The effective limit is multiplied by the
   number of tasks and resets on every deploy or restart, and the "one active answer at a time"
   lock is also per task. Redis is already provisioned and used for sessions, so switch
   rate limiting to Redis (a Settings change, no new infrastructure) before relying on any
   auth limit. **Verify `req.ip` is the real client IP behind
   the load balancer** (`trust proxy` is set to 1); if there is more than one proxy hop it
   would key on the proxy and lock everyone out together.
4. **Add a lockout for password sign-in** (F4): 5–10 failures per account per window, with
   backoff. The response must be identical for wrong password, unknown user and locked account.
5. **Uniform responses.** No `404 user not found`, no "2FA disabled" hints to unauthenticated
   callers.
6. **Tests** (vitest): verify without a prior password step fails; wrong email in body is
   ignored; code is rejected the second time; 5 wrong codes then the right code still fails;
   attempts persist across new sessions; resend cooldown; expired code.

### Phase 1 status: built, tested on a preview, open items

Built and unit-tested (see `admin-and-auth.md` for the flow). Where the build differs from the
plan above, the items below say so. Preview testing on 2026-10-13 and 2026-10-15 and code review
found the following. None of it is a flaw in the Phase 1 design, but all of it must be settled
before `twoFA.enabled` goes on anywhere real.

1. **Fixed: 2FA hash key missing on previews.** Sign-in with 2FA on returned 500 with cause
   `twofa_no_secret` (now sent as `detail`, see item 4) because preview Lambdas get neither `TWOFA_SECRET` nor
   `SESSION_SECRET` (`.github/scripts/create-lambda-function.sh`). `TwoFAService.hashCode` now
   also falls back to `JWT_SECRET_KEY`, which every environment has. No infrastructure change
   needed. (Since AIA-004, previews also get `SESSION_SECRET`: the session middleware refuses
   to run without it.)
2. **Settings are cached per server instance, loaded once at startup**
   (`SettingsService.loadAll()`, `server/server.js`; no timer). Saving a setting updates the
   database and only the cache of the instance that served the save. With several Lambda or ECS
   instances, `twoFA.enabled` appears on for some requests and off for others, and the Settings
   page can show the old value. **Not fixed yet** (the maintainer chose to wait). Proposed fix:
   reload settings from the database every ~60 seconds, own PR, with a test. Do this before
   turning 2FA on in production.
3. **Fixed 2026-10-15: the password step masked every failure as "Invalid email or password"**
   (`src/pages/LoginPage.js`), including 500s and 429s, which made debugging much slower. Each
   failure now gets its own message: 2FA locked, code could not be sent, server error, and
   "sign-in timed out" (which returns to the password form when the pending sign-in expires).
   These only appear after a correct password, so they reveal nothing new. A wrong password, an
   unknown email and a password lockout still share one message, which states the lockout rule.
   The 2FA step shows a message per `reason` and confirms a successful resend. A failed resend
   no longer invalidates the code already emailed: the new code is stored only after it is sent.
   On 2026-10-16 review changes moved the messages that no field is at fault for (lockout,
   failed send, server error, lost connection, timed out, resend result) from the form-error
   component to `StatusMessage`, which takes focus. A wrong password and a wrong code stay form
   errors. The same changes added focus tests and made "Send again" a secondary button.
4. Server responses use a fixed `reason` the page acts on (`locked`, `send_failed`, `expired`,
   `cooldown`, `invalid`, `server_error`). `AuthService` adds `server_error` for a 5xx with no
   `reason` and `network` when no response came back. A failed 2FA send at login is always
   `reason: "send_failed"` and also carries `detail` with the specific cause (`twofa_no_secret`,
   `twofa_no_template`, `send_failed` when GC Notify did not send, `twofa_send_error` for
   anything else; no error text) so the cause is visible in the browser's Network tab.
   Keep it; there is no log viewer in the app. Database and driver error codes never go in
   `detail`, only in the server log.
5. **Passed on a preview with `twoFA.enabled` on (2026-10-15),** though it took a few rounds of
   fixes to get there:
   - sign-in with the emailed code
   - resend the code, and resend again within the 1-minute cooldown
   - wrong codes are rejected and eventually lock 2FA
   - repeated wrong passwords lock sign-in
   - after a 2FA lockout, the right password shows "Too many incorrect codes…", not "Invalid
     email or password"
   - more than 10 minutes on the code screen, then Verify, returns to the sign-in form with
     "Your sign-in timed out…"
   - with a keyboard, "Resend code" moves focus to "New code sent." and Tab moves on from there
   - Wi-Fi or VPN off on the code screen, then Verify, says the server couldn't be reached, not
     "Invalid verification code"

   Unit tests cover TwoFAService, the 2FA handlers (including the login step), password lockout,
   and the LoginPage two-step messages and focus.

   The 2026-10-16 review changes (item 3) came after this run and have only unit tests. They
   change where these messages appear and where focus goes, so before merging, repeat the
   keyboard resend check and one of the message checks (lockout, timed out or no connection)
   on a preview.
6. **Decided 2026-10-16: `twoFASecret` is no longer generated.** Sign-up stopped filling it in
   the clean-up PR. **Update 2026-11-08:** the field is now out of the schema, and the Database
   page's "Remove retired fields" button clears it from existing accounts. `speakeasy` was removed with the
   F6 token change (2026-10-30).
7. Review leftovers accepted for now: account lockout can be triggered by anyone who knows an
   email (inherent to lockout; admin is VPN-only; blocking burst lockouts would need the per-IP
   limits dropped in item 8); a parallel burst can slip a few extra guesses past 10. The
   failed-password count now resets after 15 minutes with no failure. The 2FA wrong-code count
   still has no decay, but reaching it needs the password; the session isn't regenerated at the
   password step (Phase 3.5); there is no cap on resends per challenge (planned above as ~3).
   Only the 60-second cooldown limits them, and only someone who passed the password step can
   resend, so the email-bomb risk is one email a minute to their own account.
   Since the clean-up PR, the sign-in step checks the 2FA lock against the user document
   Passport read before the password check (about 100 ms earlier) instead of reading it again.
   Someone who has the password and locks 2FA with parallel guesses inside that window can get
   one code emailed during the lockout. Verify still refuses, because it reads the lock live,
   and the email only reaches the account owner. A malformed code on a locked account answers
   `invalid` rather than `locked`, because the format check runs before any database work; the
   login page never sends one.
   Built thresholds, for comparison with plan items 2 and 4: 5 wrong 2FA codes lock 2FA for 30
   minutes straight away (there is no separate "invalidate the challenge" step first), and 10
   wrong passwords pause password sign-in for 15 minutes. `auth-send-2fa` was kept as the resend
   route but now acts only on the session's pending sign-in.
8. **Per-IP auth limiter removed.** Phase 1 first added one in front of `/api/auth/*` (item 3
   above). It was dropped because `trust proxy` is 1, so behind Akamai and the load balancer
   `req.ip` is likely a proxy address shared by many users, not the client, and the limiter could
   block staff sign-in as a group. The per-account lockouts are the real control. Revisit only
   with the hop count verified and counters in Redis.

### Phase 1 follow-up: clean-up PR (after Phase 1 merges)

From the 2026-10-15 and 2026-10-16 reviews. None of these is a security gap, so they were kept
out of the Phase 1 PR to keep it reviewable. Ship together as one small PR.

**Built on branch `auth-cleanup` (2026-10-16), not yet merged.** All three items below, plus
Phase 1 leftovers and fixes from an accessibility review and a code review (two rounds each).

- **Item 1, session length:** both sign-in handlers call `getSessionTtlMs` in
  `middleware/express-session.js`, the rule the middleware already used. Default 60 minutes on
  both paths; a test checks both get the same length.
- **Item 2, fewer reads:** `sendChallenge` takes exactly one of `user` (the document Passport
  read in the same request) or `userId`; `verifyChallenge` takes only `userId`, always reads the
  user itself, and returns the document it updated, so `auth-verify-2fa.js` doesn't read it
  again. The atomic write filters are unchanged.
- **Item 3, code format:** one rule, `normalizeTwoFACode` in `src/utils/auth/twoFACode.js`,
  used by the login page and `TwoFAService` (which also takes the code length from it). It
  removes spaces (`123 456` works) and refuses anything that isn't a string. The service checks
  it before any database work, so a malformed code is never counted. `auth-verify-2fa.js` no
  longer has its own empty-code check (the 400 with no `reason`): an empty, malformed or wrong
  code all get `401 { success: false, reason: 'invalid' }`.
- **Code screen:** "Enter the six-digit code from your email." (`login.2fa.codeFormat`) as a
  field error before sending; a "Six digits" hint linked to the field (SC 3.3.2);
  `aria-required` (not `required`, so the browser's English-only check never appears); a
  `<form>` so Enter verifies, with Resend as `type="button"`;  `inputMode="numeric"` and `autoComplete="one-time-code"`. No `maxLength`,
  which would silently cut a pasted code. `TWOFA_CODE_LENGTH` has a comment naming the strings
  to update if the length changes.
- **Phase 1 leftovers:** sign-up no longer generates `twoFASecret` (Phase 1 status, item 6).
  The sign-up test's `User` mock was fixed for Vitest 4. The system card is deliberately not
  changed here; see "Docs to update with each phase".
- **Accepted, recorded in Phase 1 status item 7:** the sign-in step's lock check uses
  Passport's read, and a malformed code on a locked account answers `invalid`.
- **Not changed (pre-existing, affects every session):** when
  `session.authenticatedTTLMinutes` is invalid, signed-in sessions fall back to 60 minutes
  rather than to a valid `session.defaultTTLMinutes`.

**Check on staging before merging** (2FA is on there):
- Verify with an empty code and with `12ab`: "Enter the six-digit code from your email." shows
  with focus on it.
- A correct code signs in, typed as `123456` and as `123 456`.
- Enter in the code field verifies.
- With a keyboard, Resend still moves focus to "New code sent."
- On a phone, the number pad opens.

The original items, as planned:

1. **One place for the signed-in session length.** `api/auth/auth-login.js` and
   `api/auth/auth-verify-2fa.js` each work out the authenticated session TTL, with different
   fallbacks when no setting or env var is set (`'60'` vs `'10'` minutes). So a 2FA sign-in can
   get a 10-minute session where a password-only sign-in gets 60. Move it into one shared helper
   used by both, pick the intended default, and test that both paths get the same length.
2. **Fewer database round trips per sign-in step** (matters on DocumentDB). `TwoFAService`'s
   `loadUser` re-reads a user document it was already given (the login step passes the Passport
   user), and `auth-verify-2fa.js` reads the user again after `verifyChallenge`. Use the given
   document where it is fresh enough, and have `verifyChallenge` return the user document it
   updated so the handler doesn't fetch it again. Keep the atomic filters on the writes: the
   stale-read race fixed on 2026-10-15 depends on them, not on the first read.
3. **Check the code's format before it is sent or counted.** The password form checks for empty
   fields before sending; the code field doesn't check anything. An empty code is refused by
   the server without counting (`auth-verify-2fa.js` returns 400 with no `reason`), but the page
   still shows "Invalid verification code". A malformed code (only spaces, too short, letters)
   is worse: `verifyChallenge` adds to the attempt count before it checks for 6 digits, so a typo
   counts toward the 2FA lockout. Fix both ends:
   - `LoginPage.js`: check for an empty or non-6-digit code before sending, and show a field
     error the same way the password form does.
   - `TwoFAService.verifyChallenge`: reject anything that isn't 6 digits before the `$inc`, with
     `reason: 'invalid'`, so it never counts.
   - Tests: an empty or malformed code doesn't call the API or change `twoFAAttempts`.

### Phase 2: Sign-up controls (F3)

Split into three PRs (decided 2026-10-26):

- **PR A, built on branch `auth-hardening-phase2` (2026-10-26), not yet merged:** item 5
  (length rule only), the server-side email format check from item 2, no login at sign-up
  for inactive accounts (item 3), and item 7 as an atomic first-user-wins. Decisions:
  - **Item 7:** keep first-user-wins rather than `ADMIN_BOOTSTRAP_EMAIL`. On an empty
    database the first user is saved as an active admin with `isFirstAdmin: true`, in one
    write. A unique sparse index on that field lets only one save win a race; the loser is saved
    as an inactive partner. (A first version promoted whoever had the oldest `_id` after saving.
    A code review showed that two sign-ups could both be promoted, and a failure between the
    two writes could leave no admin.)
  - **Index on staging: done (2026-10-27).** Mongoose did not create `isFirstAdmin_1` at
    startup on the preview, and nothing logged the failure. Running "Rebuild all indexes" on
    the admin Database page built it, and the User row now shows `complete`. That also confirms
    DocumentDB accepts the unique sparse index.
  - **Release step for production:** after deploying, open the admin Database page, run
    "Check index status", and if User shows `Missing: isFirstAdmin`, run "Rebuild all indexes"
    and check again. The rebuild only adds missing indexes (`createIndexes`, not
    `syncIndexes`), so it is safe to run. Until the index exists, two simultaneous first
    sign-ups could both become admin. This only matters on an empty database, and production
    already has admins.
  - **Item 5:** no common or breached password list for now.
  - **No maximum length:** bcrypt only uses the first 72 bytes, so a longer passphrase still
    works.
  - The password field now has an "At least 8 characters" hint linked to it.
- **PR B was split (2026-12-17) into B1 and B2; B2 was then dropped (see below).**
- **PR B1** (2026-12-17), split into two stacked PRs; B1a merges first:
  - **B1a, PR #2134, branch `auth-hardening-signup-verify`, not yet merged:** the `SignupRequest` model,
    `auth-signup-complete.js`, RegisterCompletePage and its route, and the two template
    fields in Settings. Sign-up is unchanged: nothing creates a `SignupRequest` yet, so no link
    reaches the new page. Deploying it lets the template IDs be set before B1b.
  - **B1b, branch `auth-hardening-signup-switch`, stacked on B1a, not yet merged:** the email-only `auth-signup.js` and RegisterPage,
    and the system card, how-to and developer doc changes. Until B1b merges, the first-admin
    logic exists in both handlers; B1b removes the old copy.

  Together they cover item 1, the per-email send limit from item 4, the same response for an existing email (rest
  of item 3), and `code`s on the sign-up 400s shown as field errors (SC 3.3.1). Decisions:
  - **Email first, password through the link** (decided 2026-12-17). Sign-up asks only for the
    email. The link opens a "choose your password" page, and only then is the `User` created.
    The plan first had sign-up take the password and create an unverified account. That allows
    *account pre-hijacking* (Sudhodanan and Paverd, Microsoft Research, 2022): someone signs up
    with another person's address and their own password, the owner later signs up and clicks
    the link, and the account ends up verified with the attacker's password. Choosing the
    password from the link means only the mailbox owner ever sets it. OWASP's Authentication
    Cheat Sheet doesn't choose between the two flows; it does require the same response for an
    existing account.
  - **No unverified users.** A sign-up in progress is a `SignupRequest` row
    (`models/signupRequest.js`), not a `User`. So item 1's "only verified accounts appear in
    the pending-activation list" holds by construction: the Users page, activation, sign-in and
    every existing account are unchanged, and existing accounts count as verified.
  - **Send limit:** one email per address per 15 minutes (`SIGNUP_EMAIL_COOLDOWN_MS`), claimed
    atomically on the request row. Per-address only, no per-IP key and no Redis (item 4's
    `req.ip` concern). A request inside the cooldown gets the same response and sends nothing.
    A failed send gives the slot back.
  - **Link:** 32 random bytes, stored as a SHA-256 hash, 24-hour expiry. A new request
    replaces the token, so older links stop working. The link carries only the token, not the
    email.
  - **Two templates**, not one with conditional content: `notify.signupTemplateId` (the
    link) and `notify.signupExistsTemplateId` (the existing-account notice). Both are settings
    in the 2FA section of the Settings page, with env fallbacks. If either is missing, sign-up
    answers 500 and sends nothing. **So B1 can't be deployed to production before both
    templates exist and are set** (see "GC Notify templates for sign-up" below). It also
    means a brand-new deployment with no users needs a GC Notify key and both env vars before
    the first admin can sign up, since the Settings page is admin-only. Documented rather than
    worked around (code review, 2026-12-17): a fallback that skips the email, such as logging
    the link outside production, is a path that could end up on where it shouldn't. Production
    already has admins, and local dev seeds them.
  - **A failed send keeps the earlier link working** (code review, 2026-12-17): the new token
    is stored only after the email is sent.
  - **Release step for production:** after deploying, open the admin Database page, run
    "Check index status", and if SignupRequest shows a missing `email` index, run "Rebuild all
    indexes" and check again. The 15-minute email limit is that unique index: without it,
    repeated requests for one address each send an email, and nothing logs a failure.
  - The first-user-wins logic moved unchanged from `auth-signup.js` to
    `auth-signup-complete.js`.
  - `SignupRequest` is left out of database export, like `TrustedDevice`.
- **PR B2, dropped (2026-12-17):** item 6. Not needed: admins delete junk accounts on the
  Users page as soon as they appear, so there are none to clean up, and after B1 a sign-up that
  never opens its link creates no account at all.
- **Sign-up request clean-up job, own small PR after B1 merges (decided 2026-12-17), not
  started:** a scheduled job that deletes `SignupRequest` rows whose link expired, so the
  database doesn't keep the email addresses of people who never finished signing up. Kept out
  of B1 to keep that PR reviewable; it doesn't change sign-up behaviour. Before building:
  - Find how the app runs scheduled work today (for example the timer in
    `services/SystemHealthMonitor.js`, or something at the infrastructure level) and reuse it.
  - Make sure only one instance deletes at a time, or that running on every instance is
    harmless (a delete of expired rows is idempotent, so the second is a no-op).
  - Bounded deletes (`deleteMany({ expiresAt: { $lt: now } })` in batches), per the
    DocumentDB guidance in AGENTS.md. Alternative: a TTL index on `expiresAt`, once its
    behaviour on DocumentDB 8 is confirmed.
  - Rows with no `expiresAt` (existing-account notices) also need removing: delete them once
    `lastSentAt` is older than the cooldown.
- **PR C, optional while admin is VPN-only:** the domain allow-list (rest of item 2) and the
  honeypot.

1. **Verify the email before the account counts.**
   - Sign-up creates an unverified record and emails a single-use token link through GC Notify
     (hashed token, 24-hour expiry), reusing the pattern in `auth-send-reset.js`.
   - Only a verified account appears in the admin's pending-activation list. Activation stays a
     manual admin decision.
2. **Restrict domains.** New setting `signup.allowedDomains` (comma list, e.g. `canada.ca`,
   `gc.ca`, partner domains). If empty, allow all and rely on the other controls. Reject
   syntactically invalid addresses and known disposable domains on the server.
3. **Do not log the user in at sign-up** (removes the rate-limit upgrade), and return the same
   message whether or not the email already exists.
4. **Abuse controls.** Per-email limits on sign-up and on verification-email sends (a
   verification email is a free email cannon otherwise), plus a honeypot field. Per-IP limits
   have the same problem that got the Phase 1 limiter removed (Phase 1 status, item 8): verify
   what `req.ip` is behind Akamai before keying anything on it, and put counters in Redis. **No
   CAPTCHA** (decided 2026-10-26): it is an accessibility barrier, and the sign-up flow must be
   fully accessible. The honeypot must be invisible to everyone: `display: none` hides it from
   screen readers and keyboard focus alike, with `autocomplete="off"` so autofill doesn't fill
   it and turn a real person away.
5. **Server-side password policy** (NIST 800-63B): minimum 8 enforced on the server, allow long
   passphrases, no composition rules, reject known-breached or very common passwords. Apply to
   sign-up and reset.
6. **Clean-up. Dropped (2026-12-17).** Admins delete junk accounts as they appear, and after
   PR B1 an unverified sign-up is a `SignupRequest`, not an account, so nothing reaches the
   Users page. Until the clean-up job ships, `SignupRequest` rows for sign-ups that are never
   finished stay in the database (email, token hash, dates; no admin page shows them). Expired
   rows are refused, and a later request for the same address reuses the row. The job is
   planned as its own small PR (see "Sign-up request clean-up job" above).
7. **Bootstrap admin safely.** Replace first-user-becomes-admin with an explicit
   `ADMIN_BOOTSTRAP_EMAIL` env var, or make the check atomic and self-disabling once an admin
   exists.
8. **Tests:** invalid and disposable emails rejected, unverified account can't be activated,
   token single-use and expiring, no session after sign-up, identical response for existing
   email, rate limits, weak password rejected over the API.

### GC Notify templates for sign-up (needed before PR B1 ships)

Someone with GC Notify admin access creates two email templates. Each is bilingual, like the
reset template, and gets both language links. Put the template IDs in Settings (2FA section):
"Sign-up link template ID" and "Existing account notice template ID". The variable names must
match exactly. Suggested text:

**Sign-up link** (`notify.signupTemplateId`; variables `link_en`, `link_fr`)

> Subject: Finish creating your AI Answers account / Terminez la création de votre compte Réponses IA
>
> To finish creating your AI Answers account, open this link and choose your password. The
> link works for 24 hours.
>
> ((link_en))
>
> If you didn't ask for an account, you can ignore this email.
>
> ---
>
> Pour terminer la création de votre compte Réponses IA, ouvrez ce lien et choisissez votre
> mot de passe. Le lien fonctionne pendant 24 heures.
>
> ((link_fr))
>
> Si vous n'avez pas demandé de compte, vous pouvez ignorer ce courriel.

**Existing account notice** (`notify.signupExistsTemplateId`; variables `signin_link_en`,
`signin_link_fr`, `reset_link_en`, `reset_link_fr`)

> Subject: You already have an AI Answers account / Vous avez déjà un compte Réponses IA
>
> Someone asked to create an AI Answers account with this email address. You already have one.
>
> Sign in: ((signin_link_en))
>
> Forgot your password? Reset it: ((reset_link_en))
>
> If you didn't ask, you can ignore this email.
>
> ---
>
> Une personne a demandé de créer un compte Réponses IA avec cette adresse courriel. Vous avez
> déjà un compte.
>
> Connectez-vous : ((signin_link_fr))
>
> Mot de passe oublié? Réinitialisez-le : ((reset_link_fr))
>
> Si vous n'avez pas fait cette demande, vous pouvez ignorer ce courriel.

Then test on staging: sign up with a new address (link arrives, password page works, the
account shows as inactive on the Users page), and with an existing address (the notice
arrives, the page shows the same message).

### F7 quick fix: take the role from the database (own PR, branch `AIA-015-stale-session-role`)

1. `deserializeUser` builds `req.user` from the user it already loads: `{ userId, email, role }`,
   the same minimal shape as before, never the full document. A role or email change takes
   effect on the next request. No extra database read: the lookup already ran for the `active`
   check.
2. Tests (`__tests__/auth-passport-deserialize.test.js`): a demoted session gets the database
   role, no other user fields reach `req.user`, and inactive or deleted users are signed out.
3. This closes AIA-015 on its own. The old session stays signed in with the new role, which is
   correct. Phase 3.1 still matters for password reset and for logging people out on purpose.

### Phase 3: Session and operations

1. End all of a user's sessions on password reset, deactivation, role change and delete
   (delete from the session store by `passport.user.userId`; both mongo and redis stores).
   Delete the user's "remember this device" tokens in the same place. For role change this
   goes beyond the F7 quick fix, which already makes a new role apply on the next request.
2. Treat a session as signed in for the rate limiter only when `req.user` is set.
3. Log auth events (failed password, failed 2FA, lockout, sign-up, verification) with account id
   rather than raw email, and alert on spikes. Fix the email-in-logs item from F4.
4. Consider requiring 2FA for admin accounts regardless of the global setting.
5. Regenerate the session when the password step succeeds (before `pending2FA` is set), not only
   at final login, to rule out session fixation.
6. Log password lockouts. 2FA lockouts are already logged (`TwoFAService`); password lockouts in
   `config/passport.js` are not.

### Remember this device for 12 hours (own PR, before 2FA goes on in production)

Added 2026-10-26. Partners must not be slowed down by a code at every sign-in. After a correct
code, the user can choose to skip the code on that browser for 12 hours. They still enter their
password each time. This follows NIST SP 800-63B at AAL2: a full re-authentication at least
every 12 hours, and within that window the password alone is enough.

Why not a longer session instead: the session is `rolling: true`
(`middleware/express-session.js`), so its TTL is an idle timeout. Raising
`session.authenticatedTTLMinutes` would let someone who signs in every day skip both the password
and the code forever.

1. **Checkbox on the code screen:** "Remember this device for 12 hours". Ticked by default:
   government staff rarely share a computer, and the user can untick it. Add new locale keys in
   EN and FR.
2. **Issue a token after a correct code, only when the box is ticked.** Use a random token in
   its own cookie (httpOnly, Secure, SameSite=strict), scoped to the parent domain like the
   session cookie so moving between the EN and FR hosts doesn't ask for a new code. Store only
   its hash, with `userId` and `expiresAt`, in a small collection with one row per device.
3. **Fixed 12 hours, hard-coded** as `REMEMBER_DEVICE_MS` in `services/TrustedDeviceService.js`
   (not in `TwoFAService.js`, which would make `UserService` load GC Notify). Don't make it a
   setting: 12 hours is the NIST upper limit, so a setting would only allow going past it.
   Using the token doesn't extend it.
4. **Check the token only after the password check succeeds**, in `auth-login.js`. If it is
   valid, unexpired and belongs to **the same user**, skip the challenge and call `req.login`
   with the same session regeneration and TTL as `auth-verify-2fa.js`. Otherwise send a code as
   today. The token must never replace the password, and a token for user A must do nothing for
   user B in the same browser (the F1 lesson).
5. **Revoke:** delete the user's device tokens on password reset, deactivation, role change and
   delete, the same events as Phase 3.1. Until Phase 3.1 ships, add this to the existing
   password-reset and deactivate handlers. Revoke before the write it goes with, so a failed
   revoke leaves the change undone and a retry still revokes. Signing out forgets that browser
   only (cookie and row), so a borrowed computer doesn't keep the window open.
6. **Clean-up:** expired rows are already ignored by the query. A TTL index on `expiresAt` can
   delete them, but **confirm TTL index behaviour on DocumentDB 8 first** (same caveat as
   Phase 2.6).
7. **Tests:** a valid token skips the code; with the box unticked, no cookie is set; an expired
   token, another user's token, or a tampered token still sends a code; a token without the
   correct password does nothing; password reset and deactivation revoke tokens. Also check by
   hand in a real browser, because the unit tests mock both of the points that failed: after the
   code, the `auth-verify-2fa` response sets `aianswers.device` (a string-only ID check threw on
   the ObjectId, the error was caught, and no cookie was set). And when the session ends without
   signing out (timeout, or delete `aianswers.sid`), the next sign-in still skips the code. The
   client also calls `auth-logout` when the session ends on its own (a 401, or its expiry
   timer), so that endpoint forgets the device only when the request says the user chose to sign
   out (`forgetDevice: true`).

### Password reset token (F6, own PR, replaces the PR #1978 quick fix)

1. **Check production logs first.** In CloudWatch Logs Insights (`/aws/ecs/ai-answers-cluster`,
   30-day retention), look for "Reset rejected: user not found or no secret configured" shortly
   after "Reset email sent successfully". If it shows, the 2026-01-06 failure is still live: find
   its cause before switching. The maintainer has no CloudWatch access; the question went to
   infrastructure (2026-10-30). This gates the release, not the build. After the switch, the
   rejection message reads "Reset rejected: user not found, no token, or token expired".
2. **`auth-send-reset.js`:** generate a token with `crypto.randomBytes(32)`, store its SHA-256
   hash and an expiry on the user, and email the token. A new request replaces any earlier token.
   Lifetime: 30 minutes (decided 2026-10-30; `RESET_TOKEN_TTL_MS` in
   `api/auth/reset-token.js`). PR #1978 gave 10. The GC Notify reset template (outside the repo,
   not checked) may still say 10 minutes. That is fine: 10 minutes is when people should use
   it, and the extra time covers a late email. Store it with one atomic update, not `user.save()`.
3. **`auth-reset-password.js`:** hash the submitted token, compare with `crypto.timingSafeEqual`,
   check the expiry, and use up the token on success. Read the user from the primary (see the
   2026-01-06 causes above). Use up the token with one atomic write that matches only its
   hash, before saving the password: then two submits of the same link can't both succeed,
   and a newer link sent in between is left alone (found in code review, 2026-10-30).
   **Lockout removed (decided 2026-10-30).** The token can't be guessed, so the attempt
   counter protected nothing. It only let anyone who knows an email address block that
   person's reset for 30 minutes. The `resetPasswordAttempts` and `resetPasswordLockedUntil`
   fields and the `lockedOut` page message are gone.
4. **Schema:** replace `resetPasswordSecret` with the hash and expiry fields. Update the F5
   follow-up's `select: false` list to match. Sign-up no longer creates a secret. Existing
   users still hold a `resetPasswordSecret` value, which nothing reads any more, until the
   Database page's "Remove retired fields" button clears it (2026-11-08). `speakeasy` is
   removed.
5. **No change to the email or pages:** the link keeps its `code=` parameter, with a longer value.
6. **Tests:** a token works once; an expired token fails; an older link fails after a new
   request; a wrong token never blocks the real link.
7. **Test on staging before production.** The 2026-01-06 failure may only appear with more than
   one server, so a local run can't rule it out.

### Before turning 2FA on in production

2FA stays off in production until all of these are done. It is on in staging for testing.

1. Phases 1, 2 and 3, the Phase 1 clean-up PR, the F5 fix and "Remember this device" are
   merged.
2. Settings reload across instances (Phase 1 status, item 2), so `twoFA.enabled` takes effect on
   every instance, not only the one that saved it.
3. The production 2FA email template is set (`twoFA.templateId` or
   `GC_NOTIFY_2FA_TEMPLATE_ID`) and a test sign-in receives the code.
4. A full pass on staging with 2FA on: the checks in Phase 1 status item 5, plus any added by
   later phases.
5. Auth reads that must see a write made moments earlier come from the primary. Production
   reads from replicas by default (`readPreference=secondaryPreferred`), so a replica that
   hasn't caught up could refuse a 2FA code that was just sent, or miss a lockout counter.
   Check the 2FA code check (`TwoFAService`) and the sign-in lockout (`config/passport.js`).
   The reset handler already reads from the primary (F6).
6. `SYSTEM_CARD.md` and `SYSTEM_CARD_FR.md` updated in the same release to say 2FA is on (and
   whether it is required for admins, Phase 3 item 4), so the card matches production. Also
   say that a user can choose to skip the code on a device for up to 12 hours.

### Docs to update with each phase

- `docs/coding-agent-docs/admin-and-auth.md`: remove the "Gaps worth knowing" list as each
  item is fixed.
- Open, for a separate system card change: the components list (EN and FR, item 2 "Admin
  interface") says the admin interface has 2FA, but the card's authentication section says the
  codes are optional, and 2FA is off in production. Make the components list say optional, or
  leave it until 2FA goes on ("Before turning 2FA on in production", item 6).
- `SYSTEM_CARD.md` and `SYSTEM_CARD_FR.md`: authentication wording and any new sign-up controls
  (both languages, per AGENTS.md). Do not claim email verification, domain limits or lockout
  until they ship. The safety claims and the implementation must not differ.
- `docs/architecture/infrastructure-diagram.md` if a new Redis or limiter dependency is added.
- New locale keys in EN and FR for the verification email flow, plus matching GC Notify
  templates (EN and FR content) that someone must create outside the repo.

## Check the existing data first (read-only)

To size the sign-up problem, run against the users collection (DocumentDB-safe, no aggregation):

```js
db.users.find({ active: false }, { email: 1, createdAt: 1, _id: 0 }).sort({ createdAt: -1 })
```

Look for throwaway domains, bursts of creation times, and any `active: true` account whose
email you don't recognise. The last group matters most, because it means an admin approved a
fake. Also confirm in Settings whether `twoFA.enabled` is on in production. If it is, treat
Phase 1 as urgent.

## Decisions needed from maintainers

1. Which email domains may register? (Phase 2.2)
2. Should 2FA become mandatory for admins? (Answered 2026-10-16: `twoFA.enabled` is off in
   production and on in staging; see "Before turning 2FA on in production".)
3. Is a CAPTCHA acceptable for GC users, and is there an approved provider? (Answered
   2026-10-26: no CAPTCHA, for accessibility. See Phase 2.4.)
4. Existing unverified accounts: delete them all, or send a one-time verification email first?
   (Answered 2026-12-17: neither. Admins already delete junk accounts as they appear.)
5. Who creates the new GC Notify templates (verification, and any 2FA wording change), in both
   languages? (2026-12-17: the admin with GC Notify access creates the two sign-up templates;
   suggested text in "GC Notify templates for sign-up".)

## Out of scope

- Authenticator-app (TOTP) or WebAuthn 2FA. Stronger than email codes and the right long-term
  answer, but a separate project.
