# Admin interface, accounts and authentication

Short map of how the admin/partner side works. Read it before touching login, roles,
user management, sessions or admin routes. Facts below were checked against the code;
file paths are the source of truth if they drift.

## Roles

`models/user.js` — `role` is `'admin'` or `'partner'` (default `partner`).

| Role | Can do |
|---|---|
| `partner` | Evaluation and chat dashboards, metrics, chat viewer, batches, scenario overrides, own account page |
| `admin` | Everything a partner can, plus: users, settings, database, vector, sessions, auto-eval, technical metrics, connectivity, experimental pages |

There is no separate "expert" role in the schema (some older docs say so).

The role lives in three places that must agree when you add a page or endpoint:

1. **Route** — `src/App.js` route table, `roles: ['admin']` or `['admin', 'partner']`.
   `RoleProtectedRoute` (`src/components/RoleProtectedRoute.js`) redirects unauthenticated
   users to sign-in and wrong-role users to their default route.
2. **Menu** — `src/pages/AdminPage.js` shows a "Partner menu" to everyone signed in and an
   "Admin menu" inside `<RoleBasedContent roles={['admin']}>`.
3. **API** — `middleware/auth.js`. The front-end guard is **not** a security control; every
   admin endpoint must wrap its handler:
   `withProtection(handler, authMiddleware, adminMiddleware)` (admin only) or
   `withProtection(handler, authMiddleware, partnerOrAdminMiddleware)`.
   `withProtection` throws at startup if given no middleware. Hiding a link does not protect
   an endpoint.
   `server/__tests__/apiRouteProtection.test.js` calls every `/api` route in `server/server.js`
   signed out (`app.get` routes also with HEAD, `app.all` routes with every method). It fails
   unless the call gets a 401 or the route is in its `PUBLIC_API_ROUTES` allowlist. A 405 also
   passes, but only for a method the route wasn't registered for (e.g. a GET handler refusing
   HEAD, or an `app.all` handler refusing POST); every `app.all` route must still answer 401 to
   at least one method. A public route needs a reason there and a reviewer who agrees; key it by
   the registered method, so an `app.all` route is `'ALL /api/...'`. Keep each registration
   on one line as `app.<method>('/api/...', importedHandler);` so the test can read it; a regex,
   variable or template-literal path fails the test.

## Accounts

- **Signup** is two steps, and no `User` exists until the second.
  1. `api/auth/auth-signup.js` (RegisterPage, email only) emails the address: a link to
     choose a password, or, if the address already has an account, a notice with links to sign
     in or reset the password. The response is the same `202` either way, so the API doesn't
     reveal who has an account. The request is a `SignupRequest` row (`models/signupRequest.js`)
     holding the hash of the link's token (24-hour expiry) and when an email was last sent: at
     most one email per address every 15 minutes. **That limit is the unique index on
     `SignupRequest.email`, which must exist on DocumentDB**; without it, every request inserts
     a new row and sends another email, with no error. A failed send stores no new token, so the
     earlier link keeps working. Template IDs are the settings
     `notify.signupTemplateId` and `notify.signupExistsTemplateId` (env fallbacks
     `GC_NOTIFY_SIGNUP_TEMPLATE_ID`, `GC_NOTIFY_SIGNUP_EXISTS_TEMPLATE_ID`); with either
     missing, sign-up answers 500 and sends nothing. **So a brand-new deployment with no users
     needs a working GC Notify key and both env vars before anyone, even the first admin, can
     sign up**: the Settings page that holds the template IDs is admin-only. Local dev is not
     affected: `npm run dev:quick` seeds an admin.
  2. `api/auth/auth-signup-complete.js` (RegisterCompletePage, from the link) takes the token
     and a password and creates the account for the address in the request. Choosing the
     password here, not at step 1, means nobody can sign up with someone else's address and
     their own password (account pre-hijacking).
  The **first user ever created becomes an active admin**. Everyone after is a `partner` with
  `active: false` and cannot use the system until an admin activates them on the Manage user
  accounts page (`/en/users`, admin only). When the database has no users, step 2 saves the new
  user as an active admin with `isFirstAdmin: true`, in one write. That field has a unique sparse
  index, so if two sign-ups race on an empty database, the second save fails and is retried as
  an inactive partner. **The index must exist on DocumentDB**; without it, both could become
  admin. Only that first admin is logged in at sign-up; an inactive account gets no session
  login. A second submit of the same link collides on the email index and gets the
  invalid-link answer.
- **Password and email rules** are checked on the server, not only on the page. The password
  rule (`src/utils/auth/passwordRule.js`: at least 8 characters, no composition rules, no
  maximum) is shared by the sign-up and reset pages and both handlers. Sign-up also refuses an
  email (`code: 'INVALID_EMAIL'`, shown as a field error) that fails the shared `isValidEmail` (`src/utils/auth/validateEmail.js`, which includes
  the 254-character limit).
- **Inactive accounts** are blocked at login (`config/passport.js` local strategy) and on every
  request (`deserializeUser` returns no user if `active` is false), so deactivating an admin
  action takes effect on the user's next request, not at session expiry.
- **Role changes** also take effect on the next request: `deserializeUser` builds `req.user`
  from the database, not from the session copy saved at sign-in (AIA-015). Don't change it
  back to returning the session object.
- **User management** (`api/user/user-users.js` → `services/UserService.js`): admins list,
  activate/deactivate, change role, set institution/group, delete. Admin-only.
- **Institution and group** (`institution`, `group` on the user): drive the dashboard
  department/reviewer prefilters and who a partner may assign chats to
  (`UserService.canAssignTo`, `api/chat/chat-assign-interaction.js`). A partner sets their own
  once on the Account page (`api/user/user-me.js` then locks it); admins can change it any time.
  Not collected at signup.
- Passwords are bcrypt-hashed in a `pre('save')` hook. The session stores only
  `{ userId, email, role }`. After sign-in, `req.user`'s role and email come from the
  database; the session copy only says who is signed in.

## Login and two-factor authentication

Two-factor authentication (2FA) is a setting, `twoFA.enabled` (Settings page, admin). Check it
before saying "2FA is on" about any deployment.

Password sign-in (`config/passport.js`): wrong passwords are counted on the user document, and
10 failures lock the account for 15 minutes. The count starts again after 15 minutes with no
failed sign-in (`LOGIN_ATTEMPT_WINDOW_MS`), so occasional typos never add up to a lockout. While locked even the right password is rejected,
with the same "Invalid credentials" message as any other failure. An unknown email takes as long
to reject as a known one. The deactivated-account message is only shown after a correct password.
Because a lockout is never revealed per account, the login page's failure message
(`login.invalidCredentials`) tells everyone the rule ("After 10 failed attempts, sign-in is paused
for 15 minutes"). It repeats the numbers in `config/passport.js`; change both together.

Flow when 2FA is enabled (`api/auth/auth-login.js`, `auth-verify-2fa.js`, `auth-send-2fa.js`,
`services/TwoFAService.js`):

1. Email + password checked by Passport. The user is **not** logged in yet; the session records
   `pending2FA = { userId, createdAt }`.
2. A random 6-digit code is emailed through **GC Notify** (template from `twoFA.templateId` or
   `GC_NOTIFY_2FA_TEMPLATE_ID`). Only an HMAC of it is stored on the user, with a 10-minute expiry.
3. The user submits the code to `auth-verify-2fa`. **The endpoint takes the user from
   `pending2FA` and ignores any email in the body**, so it cannot be used without the password
   step. A correct code works once.
4. Failed codes are counted on the user document. 5 wrong codes discard the code and lock 2FA for
   30 minutes (429). Requesting a new code does not reset the count. Input that isn't 6 digits
   (after removing spaces) is refused before any database work, so it never counts. The page and
   the server share that rule (`normalizeTwoFACode` in `src/utils/auth/twoFACode.js`); the page
   flags a bad code before sending it (`login.2fa.codeFormat`).
5. "Send again" (`auth-send-2fa`) also uses `pending2FA`, takes no email, and has a 60-second
   cooldown. The code sent at sign-in counts, so a resend in the first minute is refused. Each
   resend replaces the previous code.

On the 2FA screen the login page shows a specific message for each refusal: `cooldown` ("Wait a
minute…"), `locked` ("Too many incorrect codes…"), a wrong code, and a success confirmation after a
resend. `AuthService.send2FA`/`verify2FA` put the server's `reason` on the thrown error.

When 2FA is disabled, step 1 logs the user straight in, and the verify and send endpoints refuse
(no `pending2FA`). `NODE_ENV=test` also skips 2FA.

Attempt counters are on the user document on purpose: an attacker can discard a session or change
address, but not the account. There is no separate per-IP limit on `/api/auth/*`; see the plan's
Phase 1 status for why it was dropped.

Requirements and gotchas when turning 2FA on (the full go-live list is "Before turning 2FA on
in production" in the plan):

- The code hash is keyed from `TWOFA_SECRET`, else `SESSION_SECRET`, else `JWT_SECRET_KEY`. Every
  deployed environment has `SESSION_SECRET` and `JWT_SECRET_KEY`, so nothing needs setting. With none of the three, login returns 500 with `reason: "send_failed"` and
  `detail: "twofa_no_secret"`. Other `detail` values on that 500: `twofa_no_template`,
  `send_failed` (GC Notify did not send the email) and `twofa_send_error` (any other error).
- Settings are cached per instance at startup with no refresh, so on a multi-instance deployment
  a saved `twoFA.enabled` only takes effect on some instances. Unfixed; see the Phase 1 status
  section of the plan.
- The password step of the login page shows its own message for 2FA lockout, a failed code
  send, a server error and a lost connection. A wrong password, an unknown email and a password
  lockout still share one message. For the cause of a failed send, check `detail` in the
  `auth-login` response in the browser's Network tab.

Remaining gaps: sign-up does no domain check and has no honeypot. Plan:
[docs/plans/auth-hardening.md](../plans/auth-hardening.md) (Phase 2, PR C). Sign-up requests
that are never finished stay in the database until the planned clean-up job ships (plan
Phase 2, "Sign-up request clean-up job"). The legacy `twoFASecret` field is out of the user schema;
the Database page's "Remove retired fields" button clears it from existing accounts
(`api/db/db-remove-retired-fields.js`).

The admin users endpoint (`user-users`, list and PATCH) returns only the fields in
`ADMIN_USER_FIELDS` (`services/UserService.js`), never the whole user document, which holds
the reset token hash, `twoFACode` and lockout counters (F5 in the plan). To show a new column on
the Users page, add its field to that allowlist, and keep secrets and counters out of it.
`api/user/__tests__/user-users-fields.test.js` fails if anything else comes back.

## Password reset

`auth-send-reset` → emailed link → `auth-reset-password`. The link's `code` parameter is a
random 32-byte token; the user holds only its SHA-256 hash (`resetPasswordTokenHash`) and
`resetPasswordExpiresAt`, 30 minutes after sending (`api/auth/reset-token.js`). A new request
replaces the token, so older links stop working. A successful reset uses up the token in one
atomic write that matches only that token's hash, so a link works once. The reset
handler reads the user from the primary, because production reads from replicas by default
and one that lags would refuse a fresh link. The send endpoint returns the same message whether
or not the account exists (no enumeration). There is no attempt lockout: the token can't be
guessed, and a lockout would let anyone who knows an email address block that person's reset.
Template: `notify.resetTemplateId` or
`GC_NOTIFY_RESET_TEMPLATE_ID`.

## Sessions

`middleware/express-session.js`. Cookie `aianswers.sid`: `httpOnly`, `secure` outside
development/test, `sameSite: strict` when secure, rolling expiry. Store is chosen by
`session.type` (`mongo` default, `redis`, or in-memory). Anonymous visitors and signed-in users
both have sessions; signed-in users get `session.authenticatedTTLMinutes` (falls back to
`session.defaultTTLMinutes`, default 60). That rule is `getSessionTtlMs`; both sign-in handlers
(`auth-login.js`, `auth-verify-2fa.js`) call it after `req.login`, because the regenerated session
would otherwise keep the anonymous length. Admins can view/manage sessions on the Sessions page
(`session.managementEnabled`).

Rate limiting (`middleware/rate-limiter.js`) is applied to all `/api` routes (only
`/api/chat/chat-session-availability` is registered ahead of it). Every API call uses one point,
not just questions. Signed-in users and anonymous visitors have separate limits. Signed-in users
are keyed by account (`req.user.userId`, set only after Passport accepts an active account), so a
new session for the same account stays in the same bucket. Anonymous visitors are keyed by
`visitorId`, then session id, then IP. The client chooses the fingerprint and the session cookie,
so the anonymous limit only shares capacity fairly between well-behaved browsers. The `visitorId` is the client's
fingerprint after HMAC with `FP_PEPPER` (`middleware/fingerprint-pepper.js`). Like
`SESSION_SECRET`, it is required unless `NODE_ENV` is development or test, and the server
refuses to start without it. After it changes, existing sessions keep their old hash. They log a
"visitorId mismatch" warning on every chat request until the session expires. The requests
still go through. The first deploy with `FP_PEPPER` set counts as a change, since before
AIA-019 the server used the fallback `'dev-pepper'`: expect a burst of these warnings until
existing sessions expire. It is not bot activity.

The settings are named like a token bucket, but the limiter (`rate-limiter-flexible`) uses a
**fixed window**: `points = capacity`, `duration = ceil(capacity / refill × 60)` seconds
(`calculateDuration`). With capacity 20 and refill 10/min, that is 20 requests per 120-second
window. All 20 come back at once when the window resets, not one every 6 seconds. A
rejected request gets a 429 with a `Retry-After` header. The refill keys are named
`*RefillPerSec` but hold **per-minute** values. `session.singleAnonymousChatRunEnabled`
separately limits each anonymous visitor to one answer in progress at a time.

Code defaults are 60/60 (anonymous) and 300/300 (signed in). The live values are whatever the
Settings page shows. Signed-in limits are set high so batch runs aren't throttled.

Every anonymous chat run (`POST /api/chat/chat-graph-run`) is also charged to one site-wide
budget that no client can reset (AIA-003): `session.anonymousChatRunBudget` runs per
`session.anonymousChatRunBudgetWindowMinutes` (default 300 per 10 minutes, also a fixed window).
When it runs out, anonymous chat runs get a 429 until the window resets, and `SystemHealthMonitor`
emails `systemHealth.alertRecipients` once per window using `systemHealth.errorTemplateId`.
Signed-in users are exempt. The chat-run checks (the budget and the one-answer lock) compare the
path in lower case, and `server/server.js` turns on case-sensitive routing, so a mixed-case path
such as `/API/CHAT/CHAT-GRAPH-RUN` can't skip them.

The other system-wide cap is `session.maxActiveSessions` (empty = unlimited): when that many
anonymous sessions have a chat and were seen within the session TTL, new anonymous chats get a
503 (`middleware/chat-session.js`). Signed-in chat runs have no site-wide cap; the Azure
deployment quota is their effective ceiling.

Set `session.rateLimitPersistence` to `redis` in production: in memory every server task keeps
its own counts, so the budget and the one-answer-at-a-time lock multiply by the number of tasks.

## Settings

Runtime config lives in the settings store (`services/SettingsService.js`), edited by admins on
the Settings page (`api/setting/*`, all admin-only; changes are audited via `setting-audit.js`).
2FA, session, rate-limit, search provider, outage message and workflow defaults are all settings,
and most fall back to an environment variable. Look up the key in `SettingsService.js` before
adding a new one; the Settings page has its own key→section map in `src/pages/SettingsPage.js`.

## Checklist: adding an admin page or endpoint

1. Register the route slugs (EN + FR) in `src/utils/routes.js` and the route in `src/App.js`
   with the right `roles`.
2. Link it from `AdminPage.js` in the matching menu.
3. Protect every API handler it calls with `withProtection` + the right role middleware.
4. Add the `aria-label`led back-to-admin `<nav>` (see `AGENTS.md`).
5. Add EN and FR locale keys; add a how-to under `public/content/admin/` if users need one.
