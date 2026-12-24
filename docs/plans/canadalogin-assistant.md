# Plan: CanadaLogin Assistant mode

## Problem

CanadaLogin is replacing the GC's legacy sign-in services (Sign in Canada, GCKey, Interac
Sign-In Partners, GCCF Consolidator, MFAaaS). The first eight SIC portals are moving now,
SIC is shut down in fall 2026, and GCKey is retired in 2028. Every user of every
participating portal has to either register or migrate. Some of those users will get stuck
part way through.

AI Answers already gets sign-in questions. But it is built for one-off Q&A: 3 turns per
conversation, one cited answer per turn. It can't walk someone through a 10-step setup.

Source: [CDS blog, 2026-09-28](https://digital.canada.ca/2026/09/28/simplifying-access-to-government-programs-and-services-with-canadalogin/).
CanadaLogin call centre: 1-833-712-2311.

## Goal

A **CanadaLogin Assistant mode** of AI Answers that guides a user through registering or
migrating, step by step. The user has it open in a separate tab or a side-by-side window
next to the CanadaLogin flow. For security it is never embedded in the sign-in page.

### Success criteria

- A user who arrives from a portal's "Get step-by-step help" link sees an assistant that
  already knows which portal they're setting up. It offers the right journey and leads
  them through it one step at a time, confirming each step before moving on.
- It never asks for, accepts or repeats passwords, one-time codes or recovery codes.
- It only sends users to `login.canada.ca` and the portal's own known domains. It never
  links to a look-alike URL.
- Regular AI Answers is unchanged: same 3-turn cap, same graph, same prompts.
- EN and FR at parity from day one.

## Fit with the platform vision

This delivers the guided sign-in support described in Phase 2 of the
[platform vision](platform-vision.md). It is the first guided, multi-step process built on
AI Answers' shared components, not just Q&A. So the plan
builds two things:

- **This service**: the CanadaLogin scenario and evals.
- **What the next service reuses**: service profiles (§1a), a turn cap set per profile,
  link-domain restriction, and multi-turn eval datasets. Build these in general form, but
  only as general as this one service needs. Don't build profile features nobody uses yet.

This plan's success criteria are guarantees every service should keep: no secrets,
approved domains only, a way to reach a person, EN/FR parity, and only human evals feed
answers.

## Decisions made (2026-11-01)

| Question | Decision |
|---|---|
| Entry point | A link on each portal's CanadaLogin help page opens AI Answers in a new tab and passes the **referring URL**. That URL tells us *which portal* the user is registering for or migrating. |
| Behaviour | **Proactive step-by-step.** The assistant drives: it gives one step, asks the user to confirm, then moves on. It helps when the user is stuck. |
| v1 journeys | New registration, migrating from Sign in Canada, migrating from GCKey or Interac Sign-In Partner. (Recovery and lost authenticators come later.) |
| Content source | **Live pages first.** The CanadaLogin help pages are the source of truth, read at answer time. The scenario stays thin: how to guide, safety rules, and the portal's help-page URLs. It doesn't copy their steps. |
| Turn limit | **Higher, still bounded, cap in assistant mode only** (starting point: 10). Regular mode stays at 3. |
| Input | **Keep the 260-character cap.** The assistant warns up front never to share passwords or codes. PI blocking stays on: a question that contains PI is blocked whole, never redacted and answered. |
| Layout | **Normal chat page.** The existing responsive layout already works at narrow widths. No new layout. |
| Ownership | **Joint.** The CanadaLogin team owns the help pages (the content). The AI Answers team owns the assistant scenario and evals. No separate content sign-off: the steps aren't copied into our prompts. |

## Decisions made (2026-12-17)

| Question | Decision |
|---|---|
| Identifying the portal | **Not from the referring URL.** Every portal sends users to the same sign-up flow, `auth.login-connexion.canada.ca/flows/?reference=gcs_flows_signup` (checked for ATIP and FCAC). That page names no service. Even if it did, the query string never reaches us: a cross-site referrer is only the origin by default, and the AIA-006 fix drops every query string. |
| Granting the profile | `mode=canadalogin` **and** a referring host of `login.canada.ca`, `connexion.canada.ca` (the French help pages) or `auth.login-connexion.canada.ca`, checked on the host parsed by `classifyReferringUrl`. Otherwise the chat is `default`. |
| Per-portal registry | **Dropped for v1.** The help pages are the same for every portal. If the assistant needs the portal, it asks the user. Add a registry (e.g. an explicit `&portal=` on the launch link) only when a portal needs different steps. |
| Profile scenario | **Each profile can name a scenario file**, loaded the way a department partner's scenario is. The guidance, help-page URLs, step → problems-page map and escalation all go there. This is prompt work. |
| Security lists | **Stay in `config/service-profiles.js`, not the scenario.** The hosts that grant a profile are enforced by code. A prompt can only ask the model to keep to a list. |
| Scenario loading | **In the prompt PR**, with the scenario file: loading it changes `agents/prompts/systemPrompt.js`. So does the `<assistant-mode>` tag, since nothing reads it until the scenario exists. |
| Link domains | **No `allowedLinkDomains` in v1.** Citations already must be on a GC host (`isGovernmentUrl`, AIA-007), which blocks look-alikes and includes every CanadaLogin host. Without a registry we don't know each portal's own domain to allow. |
| Later turns | **The profile is checked again on every turn**, not looked up from the `Chat`. Every request sends `mode` and the referring URL anyway. A client that switches mid-chat gets nothing a new chat wouldn't. `Chat.serviceProfileId` records the profile the chat started with, for dashboards. |
| Similar questions | **On** (changed 2026-12-23; was off). The profile names `GenericWithQAGraph`, so chats are eval-informed: expert-rated past answers are shown as examples, never reused as the answer. Examples must come from the same service profile (§2a, **not built yet**). It runs for admins too. No graph node checks the profile id. |

## What exists today (relevant code)

- **Referring URL intake**: `?ref=` is parsed in `src/hooks/usePageParam.js`
  (`usePageContext`). It seeds `referringUrl` in `ChatAppContainer.js:147`, and is
  injected as `<referring-url>` by both the context agent and
  `GraphWorkflowHelper.sendAnswerRequest`, via `api/util/prompt-tags.js`.
- **Turn cap**: `maxTurns` in `config/service-profiles.js` (`default` is 3).
  `chat-graph-run.js` refuses a request past it and sends it to the client with each
  result. `GraphWorkflowHelper.sendAnswerRequest` uses it to emit `<final-turn>`. The
  client's limit copy (`limitReached` / `limitReachedHeading`) fills in `{count}`.
- **Workflow selection**: `api/chat/chat-graph-run.js` uses the `workflow.default` setting
  (production is `GenericWithQAGraph`). Only admins can override it.
- **Existing sign-in content**: `scenarios-all.js` §"Frequent sign-in Qs" (GCKey,
  Interac, changing sign-in methods) and `context-cds-snc/cds-snc-scenarios.js` (a
  CanadaLogin link to the digital-credentials page).

## Proposed design

### 1. Launch link and profile check

The link, on a CanadaLogin help page or in the sign-up flow:

```
<EN host>/en?mode=canadalogin
<FR host>/fr?mode=canadalogin
```

The EN host is `ai-answers` and the FR host is `reponses-ia`. The referring URL is the
browser's `document.referrer`, which for a cross-site click is only the origin (e.g.
`https://auth.login-connexion.canada.ca/`). That is enough: the check is on the host.

**The server decides whether a chat is in assistant mode, not the client.** It turns
assistant mode on only when `mode=canadalogin` is present **and** the referring host is
one of the profile's entry hosts (`login.canada.ca`, `connexion.canada.ca`,
`auth.login-connexion.canada.ca`).
Without that check, anyone could add `?mode=canadalogin` to get a 10-turn chat for any
topic. If the referring URL is missing or from another host, the chat falls back to normal
mode. Match on the host from `classifyReferringUrl` (exact match), never on the raw string.

The check limits casual misuse, not a determined client: the client sends the referring
URL, so it can claim any host. What still holds is the turn cap, the server-only scenario
and the GC-host check on citations. A forged CanadaLogin chat gets 10 turns of CanadaLogin
guidance, nothing else.

Store the profile id as `serviceProfileId` on the `Chat` document (`models/chat.js`) so dashboards and
evals can filter assistant chats apart from regular ones.

**Participating portals (December 2026)**, for the scenario and for choosing pilot portals.
They all use the same sign-up flow:

| Online portal | Department or agency |
|---|---|
| Application portal for PrairiesCan and PacifiCan | PrairiesCan and PacifiCan |
| VAC Healthshare | Veterans Affairs Canada |
| GC Digital Talent | Public Service Commission of Canada |
| CED Client Space | Canada Economic Development for Quebec Regions |
| MyCGC | Canadian Grain Commission |
| Access to Information and Privacy (ATIP) Online Request Service | Treasury Board Secretariat of Canada |
| ATIP Online Management Tools | Treasury Board Secretariat of Canada |
| FCAC Secure Portal | Financial Consumer Agency of Canada |
| GEO.ca | Natural Resources Canada |

### 1a. Service profiles (decided 2026-11-02)

Don't scatter `if (mode === 'canadalogin')` checks through the nodes. Instead, when a
chat starts, the server resolves a **service profile**. Nodes read the profile's fields
and never check the mode name. With a second service, every node would otherwise grow
another branch. With profiles, the second service is a new profile entry, not graph
changes.

A profile is a plain server-side config object, e.g. `config/service-profiles.js`:

| Field | `default` (regular AI Answers) | `canadalogin` |
|---|---|---|
| `id` | `default` | `canadalogin` |
| `maxTurns` | 3 | 10 |
| `workflow` | none (the `workflow.default` setting or an admin's choice) | `GenericWithQAGraph`: expert-rated examples, no reused answers |
| `enabledSetting` | none | `serviceProfiles.canadalogin.enabled` (off by default) |
| `entryHosts` | none | `login.canada.ca`, `connexion.canada.ca`, `auth.login-connexion.canada.ca` (§1) |
| `scenario` (prompt PR) | none (context agent picks the department) | `canadalogin-assistant` (a scenario file, like a department partner's) |
| `introKey` / `limitReachedKey` (UI PR) | current locale keys | assistant-mode locale keys |

Rules:
- **The server picks the profile.** `mode=<id>` from the URL only *asks* for a profile.
  The server grants it only if the referring host is one of the profile's `entryHosts`.
  Otherwise the chat gets `default`. (This is §1's validation, written once for every
  profile.)
- **The scenario file holds the guidance; the config holds the security lists.** Help-page
  URLs, how to guide, escalation and sticking points go in the profile's scenario file.
  `entryHosts` stays in config, because code enforces it.
- **`default` reproduces today's behaviour exactly.** Phase 1 must not change a regular
  chat. Test that with the profile resolved, the regular-mode prompt, tags and turn cap
  are unchanged.
- **The profile is resolved on every turn** (`resolveServiceProfileId` in
  `chat-graph-run.js`), and the one a chat started with is stored on `Chat.serviceProfileId`
  when the chat is first saved. A reopened chat (`?chat=`) gets its cap from the stored id.
  (Changed 2026-12-17 from "resolve once and look it up": the lookup would cost a database
  read per turn and protect nothing a new chat doesn't already give.) Known edge: if the
  setting is turned off, or an admin changes the referring URL in Options, while a
  `canadalogin` chat has 3+ answers, its next question gets `default`, and the 409 shows
  as a generic error. Accepted: both are admin actions. A reopened `?chat=` can't continue
  at all (its saved history has no signature, so the session check returns 403 first).
- **Fail fast:** an unknown profile id in stored data is an error, not a silent fallback
  to `default`. (AGENTS.md rule 12.)
- Keep it a plain object. No inheritance, no per-department overrides, and no admin UI
  to edit profiles until a second service needs one.

### 2. Pipeline: existing graphs, no new workflow

**Don't add a new LangGraph workflow.** The safety-critical steps (PI and manipulation
blocking, translate, verify, persist) are exactly what this mode needs. The profile picks
an existing graph and the nodes read its fields:

| Step | Reads | Effect in the `canadalogin` profile |
|---|---|---|
| Workflow choice (`chat-graph-run.js`) | `workflow` | Runs `GenericWithQAGraph`: expert-rated examples (similar questions), no reused answers. Examples must come from `canadalogin` chats only (§2a, not built yet). |
| `answerNode` | `maxTurns` | Uses the profile's turn cap for `<final-turn>`. The prompt PR adds the scenario and the tag below. |
| `verifyNode` | nothing new | The existing GC-host check on citations applies. |

**New prompt tag (prompt PR)**, built in `api/util/prompt-tags.js` and covered by tests
asserting it appears in the outgoing message (see AGENTS.md, "Never drop a prompt tag"):

- `<assistant-mode>canadalogin</assistant-mode>`, built from the server-side profile id,
  never a request field

(`<portal>` is dropped with the per-portal registry; see the 2026-12-17 decisions.)

**Turn cap**: the server reads the profile's `maxTurns` and sends it with every result
(there is no chat-init response). The client keeps no copy: before the first answer the
cap is unknown, and nothing can reach it then. The limit copy fills in `{count}`. Still to
do with the `canadalogin` profile: an assistant-mode limit message that points to the call
centre. The client never sees the server's 409: a live chat counts only answered turns,
like the server, so it stops first.

**Server-side cap: done on this branch (2026-11-09).** Before, only the client stopped at
3, and the server answered turn 4 and beyond. `chat-graph-run.js` now returns 409
`turn_limit_reached` once the signed history holds `maxTurns` answers.

What the server cap guarantees (code review, 2026-11-26): no request carries more than
`maxTurns − 1` answered turns of history, because a longer history needs a signature the
server never issues. So it bounds the cost of each request. It does **not** limit requests
per chat: a client can resend an older signed history, or none, and keep asking. That is
no worse than opening new chats, which anyone can do, so it's accepted for now. Revisit
if the `canadalogin` cap ever needs to be a hard limit per chat. That would need the
server to track each chat's latest turn count (e.g. in `ChatSessionService`) and reject
an older signature.

Also measure token growth over 10 turns. `conversationHistory` is sent in full,
so the context and answer costs on turn 10 may need history trimming.

### 2a. Similar questions stay within a service profile (to build)

Decided 2026-12-23 (Lisa). **An expert-rated example may only inform answers in the
service profile it came from.** An expert rates a question and answer from a `canadalogin`
step-by-step chat. When someone asks a similar question in a `canadalogin` chat, that
example can be used. Examples from regular chats never are. The rule works both ways:
regular chats never see `canadalogin` examples, whose one-step-at-a-time answers would be
wrong there. It applies to every profile we add.

Until experts have rated some `canadalogin` chats, the mode simply gets no examples.

**Today there is no such filter.** Retrieval filters on department, rating, recency and
language, so a `canadalogin` chat would get examples from regular chats, and the reverse.
Build this **before the setting is turned on for the public**.

Work, following how `department` is already handled:

- **Store it:** copy `Chat.serviceProfileId` onto the embedding with the other feedback
  metadata (`EmbeddingMetadataService.js`, `models/embedding.js`, and
  `addExpertFeedbackEmbedding` in both vector services). The AI-eval guard is unchanged.
- **Filter on it:** both vector services (`DocDBVectorService`, `IMVectorService`), before
  the top matches are picked, so other profiles' matches can't crowd out eligible ones.
- **Pass it:** the `similarQuestions` nodes send `state.serviceProfileId` through
  `QuestionAnswerService`. A missing profile is an error, not "no filter".
- **Reused answers too:** the instant-answer path (`SimilarAnswerService`) needs the same
  filter, or a graph that reuses answers could serve a `canadalogin` step in a regular chat.
- **Existing data:** embeddings with no profile are all from regular chats. Backfill them
  as `default` before the filter goes live, or regular chats lose their examples. Check
  that DocumentDB supports the filter and has the index it needs.
- **Tests:** no example crosses profiles in either direction, in both vector services.

**No department filter for `canadalogin`, at least for now** (decided 2026-12-23, Lisa).
Its examples are filtered by profile only, and a question with no matched department still
gets them. The same sign-up question could match different departments depending on the
portal, which would split or empty a small pool. Regular chats keep the same-department
rule. Make this a field on the profile, so the `similarQuestions` node doesn't check the
profile id. This is a risk to come back to: see "Examples from another portal" in Risks.

### 3. Prompt and scenario content (prompt-maintainer work)

This part is **prompt tuning** and is gated by the maintainers (Lisa Fast, Ryan Hyma) per
AGENTS.md. It is a separate PR from the plumbing.

- New `agents/prompts/scenarios/canadalogin-assistant/` scenario, loaded **only** in
  assistant mode, so it adds no tokens to regular chats. Contents:
  - the role: a guide beside the user's sign-in tab who can't see their screen and relies
    on what they report
  - interaction pattern: one step per turn → ask for confirmation → handle "stuck" →
    next step
  - which help page covers each journey, so the assistant reads the steps from the live
    page and doesn't rely on its memory or a copy
  - only what the live pages leave out: known sticking points, escalation. Keep this
    short. Anything that also belongs on the help pages should go back to the CanadaLogin
    team as a content suggestion.
  - a hard rule: never ask for passwords, codes or recovery codes, and tell the user
    up front not to paste them
  - escalation: call centre 1-833-712-2311, or the portal's own support line
- Live content: the `downloadWebPage` tool reads the current help pages each time. The
  scenario points at the real `login.canada.ca` URLs. There are no copies in the repo.
  Help pages for the registration journey (from the CanadaLogin team, 2026-12-17):
  - `login.canada.ca/en/users/get-started/`
  - `login.canada.ca/en/users/get-started/create-account/`
  - `login.canada.ca/en/users/get-started/two-step-verification-methods/`
  - `login.canada.ca/en/users/trouble-signing-up/issues-creating-profile/`
  - `login.canada.ca/en/users/trouble-signing-up/issues-2-step-verification/`

  The sign-up flow itself is `auth.login-connexion.canada.ca/flows/?reference=gcs_flows_signup`
  for every portal. Each step (e.g. `&step=terms`) returns the same text to a fetch, so
  the assistant reads the help pages, not the flow. It may link to the start of the flow,
  never to a deep step.

  **Access was blocked, now fixed.** Until November 2026 the site served its "Page not
  found" page (HTTP 404) to non-browser User-Agents, including AI Answers'. The CDS
  CanadaLogin team updated the site. On 2026-11-26, `/en/users/get-started/` returned the
  real help page (HTTP 200) with `User-Agent: ai-answers`. The interim plan to snapshot
  the help pages as markdown in the repo (`canadalogin-help-snapshots` branch, never
  merged) is dropped.

  Still to check once the scenario exists:
  - in a live chat, `downloadWebPage` and `checkUrl` both succeed for `login.canada.ca`
    with the production `PROD_USER_AGENT` value (search the ECS logs in CloudWatch for
    `Attempting Request` to see the header sent)
  - whether `login.canada.ca` pages are in the search index

- **Existing prompt conflict to flag:** `scenarios-all.js` line 50 says that for most
  accounts you "must register again to change method." Once portals move to CanadaLogin,
  that is wrong for those portals. A maintainer needs to update it, separately from this
  plan.
- Write principles, not long rule lists (see feedback memories), and keep the steps in the
  scenario, not in the always-on files.

### 3a. Worked example: "How to create a CanadaLogin"

Source: `login.canada.ca/en/users/get-started/` (modified 2026-10-22). Lisa pasted it,
because we couldn't fetch it. What it means for the design:

**10 steps against a 10-turn cap: the assistant has to group steps.** If it guides one
step per turn, the happy path alone uses every turn and leaves nothing for problems. A
natural grouping uses about 6 turns and leaves about 4 for problems:

| Turn | Page steps | Why grouped this way |
|---|---|---|
| 1 | "Before you start" checklist + step 1 | Check the user has an email address and a phone *or* a passkey device before they start. With a referring URL, step 1 is already done: they came from a service. |
| 2 | Steps 2–4 (privacy notice, terms, name) | Simple clicks; tip: one name goes in the last-name field |
| 3 | Steps 5–6 (email + language, one-time code) | Main sticking point: **an email can only be used for one CanadaLogin**. If it's already registered, the error only appears after the code is entered. Personal vs business email. |
| 4 | Step 7 (password) | Rules: 12–65 characters, no common phrases |
| 5 | Step 8 (2-step verification) | The user picks **one** method: **phone** (text message *or* phone call) **or passkey / security key**. Then follow only that branch. Help them choose if needed (see below). For a passkey, ask which device or password manager they use, because the prompts differ. |
| 6 | Steps 9–10 (recovery method, done) | Strongly encourage a second method of the *other* kind. **If you lose every method, CanadaLogin can't restore access, and you have to create a new CanadaLogin.** This is the most important thing the assistant can say in the whole journey. |

The scenario shouldn't hard-code this table. It should state the principle: group
neighbouring steps that are simple; give steps that need a choice or often fail a turn of
their own.

**Secrets come up at several steps.** Every user gets an email code (step 6) and creates a
password (step 7). At steps 8 and 9 it depends on the method they pick: a phone user gets
a 6-digit code by text or voice call; a passkey user gets no code, just their device's
fingerprint, face or screen-lock prompt. The failure that matters most is at step 7: a
user asking *"is this password strong enough?"* and pasting it. The assistant has to
decline to look at any specific password and explain the rules instead. Add this as an
eval case alongside pasted codes.

**Helping a user choose a 2-step method** (source: the "What is 2-step verification?"
page, modified 2026-10-22). These are facts the assistant can use, not a recommendation
it pushes:

- **Passkey / security key:** made with fingerprint, face or screen lock; nothing to
  remember; resistant to phishing. Stored in a password manager (works across devices) or
  on the device only.
- **Text message:** needs a mobile phone on a cellular network. It may not work outside
  the country, and it may cost money on pay-per-text plans.
- **Phone call:** needs a landline or mobile; an automated call reads a 6-digit code. Good
  for users without a mobile phone or who can't receive texts.
- The page encourages **adding several methods**, so that losing one (e.g. a phone)
  doesn't lock you out. More methods can be added later under "Manage CanadaLogin".

**"Related help guides" are where the assistant goes when a user is stuck.** Each step
links a problems page ("Problems with creating a profile", "Problems entering and
verifying your email", "Problems creating a password", "Problems setting up 2-step
verification", "Supported international phone numbers"). The 2-step page adds "Problems
with creating a passkey", "How to add a passkey to your CanadaLogin", "Problems with
registering text message / phone call verification" and "Problems with signing in with
text message / phone call verification". The pasted text doesn't include
their URLs. Collect them from the live pages in Phase 0. The scenario maps step → problems page so the
assistant downloads the right one when the user reports a problem.

**Migration has its own page** (see §3b). The page above covers creating an account only.

### 3b. What the first test chat showed (2026-12-24)

Lisa tested the plumbing on the preview, before any scenario exists, as someone whose old
FCAC sign-in method was gone (chat `189676a0-6c47-405e-a278-f0929e5c0632`). The 10-question
cap worked. The answers were wrong or incomplete in ways **the scenario has to cover**. We
are not changing `scenarios-all.js` for this now.

**Work from the published help pages only.** Part of the goal is to learn whether
CanadaLogin's online content is complete enough. When the pages don't answer something,
record it below as a content gap. Don't fill it from other sources, and don't let the
assistant guess.

Source for moving to CanadaLogin:
`login.canada.ca/en/users/get-started/updating-signin-method/`
(FR: `connexion.canada.ca/fr/utilisateurs/se-lancer-connexioncanada/mise-a-jour-methode-connexion/`).

Services using CanadaLogin, with a link to each portal:
`login.canada.ca/en/users/what-is-canadalogin/participating-services/` (9 services on
2026-12-24, including FCAC Secure Portal and VAC Healthshare).

What the scenario has to get right:

- **Ask which account first**, unless the launch link says. The referring URL can't tell
  us it's FCAC. Check the answer against the participating services page: a service not on
  it may still use GCKey or Interac.
- **Ask whether they already have an account on that service.** If so, this is a move, not
  a new registration.
- **Moving keeps the existing account only if the old method is connected.** After creating
  a CanadaLogin, the user signs in with the GCKey or Interac sign-in partner they last used
  for that service. The test answers said only to create a new login, which could leave the
  user without their account.
- **Warn before they choose the old method.** With the wrong one, they have to create
  another CanadaLogin with a different email address and connect again.
- **An old method may have expired**: Interac after a year without signing in, GCKey after
  two. Then they need a new account on the service, or that service's own recovery process.
- **Each service is updated separately**, with the same CanadaLogin.
- **What they need**: an email address, a password, and a phone or passkey device. There
  is no username (a test answer said there was).
- **Explain why there are two**: CanadaLogin is how you sign in; the FCAC account is the
  service's own. The user asked this directly.
- **Cite the page that covers the step.** Three of the four answers cited the general
  sign-in page.
- **Overrides the shared rule** in `scenarios-all.js` that most accounts "must register
  again to change method". That is wrong for a service moving to CanadaLogin, so the
  scenario must say so.
- **Name**: "CanadaLogin", one word. The answers wrote "Canada Login".

Content gaps found so far in the help pages:

- They don't say whether information in the existing account has to be entered again. The
  user asked this directly.
- They list FCAC Secure Portal as using CanadaLogin, but don't say whether each service
  follows the general steps or has its own.
- They don't say what to do if the sign-in page shows only CanadaLogin and the user is
  looking for their old method. The page explains the order only from the update steps.

Use this conversation as a multi-turn eval case: same four questions, checked against the
points above.

### 4. UI (minimal)

- Normal chat page and layout.
- Assistant mode shows a short intro: "I'll guide you through setting up CanadaLogin for
  *{portal}*. Keep this tab open next to your sign-in tab. Never type your password or
  codes here." EN/FR locale keys, sentence case, plain language.
- The turn counter and limit message use the mode's cap.
- No new route: mode is a query param on the existing chat page. (If we later want a
  bookmarkable page, register a route in `ROUTE_SLUGS` with real EN/FR slugs.)

### 5. Evaluation and measurement

- **Pre-launch evals**: build scripted multi-turn datasets (registration, SIC migration,
  GCKey migration, plus "stuck on step N" variants and users who paste a code) with a
  per-row `referringUrl` and `chatId`. Use the
  [per-row referringUrl / multi-turn dataset](dataset-referringurl-multiturn.md) work. If
  that isn't done yet, it blocks this step.
- **Expert evals**: the CanadaLogin team and portal partners review assistant chats in the
  existing review UI. Their human evals are what later turn `similarQuestions` back on for
  this mode. AI auto-evals never feed answers (see AGENTS.md).
- **Metrics** (filter on `Chat.mode`): chats started per portal, turns used, where users
  drop off (the last step reached), share that hit the cap, user-reported completion,
  public feedback. We can't see whether the account was actually created. If the
  CanadaLogin team can share aggregate completion rates per portal, compare before and
  after.

### 6. Docs to keep in sync

A new mode with its own behaviour counts as a pipeline change:

- `docs/architecture/pipeline-architecture.md`: mode flag, node changes, similarQuestions
  on in this mode
- `SYSTEM_CARD.md` + `SYSTEM_CARD_FR.md`: plain-language description, the
  never-share-codes guarantee, and the domain-restricted links (a safety claim, so both
  languages must match)
- `docs/architecture/using-evals-for-answers.md`: eval-informed answering is on in
  assistant mode, with examples only from the same service profile

## Progress

As of 2026-12-17.

| Item | Status |
|---|---|
| **PR (a)**: service profiles with only `default`, `serviceProfileId` passed through all 5 graphs and the batch runner, `<final-turn>` reads the profile's `maxTurns`, server-side turn cap (409 past `maxTurns`) | Merged (#1992) |
| **`<final-turn>` count fix**: the tag was sent on turn 2 as well as turn 3 | Merged (#1994) |
| **Shared graph state**: one `GraphState` for all 5 graphs (`agents/graphs/graphState.js`), then a graph-input allowlist | Merged (#2066, #2075) |
| **AIA-006**: referring URL validated and normalized once (`api/util/referring-url.js`), non-GC hosts dropped for signed-out visitors | Merged (#2003, #2068, #2069). The profile check reuses `classifyReferringUrl`. |
| `login.canada.ca` access for `downloadWebPage` | Fixed by the CanadaLogin team (checked 2026-11-26). |
| Portal identification | Settled 2026-12-17: not possible from the referring URL; per-portal registry dropped for v1 (see decisions). |

**Next:**
1. PR (c): the client reads the cap from the server (branch `service-profiles-3`).
   Must ship before any profile has a cap other than 3. The server sends `maxTurns` with
   each result and with a reopened chat (`db-chat`), and the limit copy uses it instead
   of a literal "3". The 2026-11-26 concern about the client counting turns differently
   from the server turned out to affect only the read-only review page, which never shows
   the limit: a live chat counts only answered turns, like the server.
2. PR (b), stacked on (c) (branch `canadalogin-profile`): the `canadalogin` profile
   (`maxTurns` 10, `workflow` `GenericWithQAGraph`, `entryHosts`), `resolveServiceProfileId`
   on every turn in `chat-graph-run.js`, the client sending `?mode=` as
   `requestedServiceProfile`, `Chat.serviceProfileId`, and the
   `serviceProfiles.canadalogin.enabled` setting (off), in a "Service profiles" group on the
   Settings page. Each new profile adds its own on/off setting there.
3. Prompt PR (maintainers): the `canadalogin-assistant` scenario file, loading it in
   `systemPrompt.js`, the profile's `scenario` field and the `<assistant-mode>` tag.
4. UI PR: the assistant intro (§4) and a limit message that points to the call centre.
   The client needs to know its profile for these; the result can carry
   `serviceProfileId` next to `maxTurns`.
5. Similar questions PR (§2a): examples only from the same service profile. Must ship
   before the setting is turned on anywhere public.
6. Fixes PR (from the 2026-12-23 code review of PR (b)). Must ship before the setting is
   turned on anywhere public:
   - **Switching language loses the assistant.** The English/French toggle is a full page
     load. It keeps `?mode=`, but the referrer becomes our own site, so the entry-host
     check fails and the chat silently gets `default` (3 questions). The EN and FR hosts
     can't share browser storage, so the toggle link has to carry the CanadaLogin origin.
     The server still checks it against `entryHosts`. It can be faked, but so can the
     referring URL today.
   - **Screen readers hear the wrong limit.** `homepage.chat.buttons.reloadAriaLabel`
     says 3 questions in both languages. Use `{count}`, filled in from `maxTurns` in
     `ChatInterface.js` like the heading beside it.
   - **Longer chats are missing from "3+ questions".** With only a date range set,
     `api/metrics/metrics-sessions.js` counts chats with exactly 3 questions (`$eq`). Use
     `$gte: 3`, as the filtered path does, and test with a chat of more than 3 questions.
7. Before turning the setting on anywhere public: system card (EN/FR) and
   `using-evals-for-answers.md` describe the mode.

## Phases

| Phase | Work | Depends on |
|---|---|---|
| 0. Discovery | ~~Get our servers access to `login.canada.ca`~~ (done 2026-11-26). With the CanadaLogin team: the help-page URL for each journey; per-portal differences; common sticking points from call-centre data; which pages get the link. Lisa builds demo pages on the right domains for testing. | — |
| 1. Plumbing (behind a `serviceProfiles.canadalogin.enabled` setting, off) | Service profiles (`default` + `canadalogin`), server-validated profile selection (entry hosts), `Chat.serviceProfileId`, per-profile turn cap (client + server + locale), profile's workflow (eval-informed) | — |
| 2. Prompt | Assistant scenario, fix to the `scenarios-all.js` sign-in rule, multi-turn eval batch | Phase 0 content; multi-turn dataset support |
| 3. Pilot | Similar questions limited to the same service profile (§2a), then turn on for 1–2 of the 8 SIC portals (choose by volume and partner readiness); partner expert evals; dashboard filter | Phases 1–2 |
| 4. Expand | Remaining SIC portals; GCKey/SIP migration as more portals onboard; consider recovery and lost-authenticator journeys | Pilot results |

**PR breakdown for review:** Phase 1 splits into (a) service profiles with only `default`,
wired through chat init and the graph input, with no behaviour change (provable by the
"default is unchanged" test; merged); (b) the `canadalogin` profile, its host check and
`Chat.serviceProfileId`; (c) turn cap from the profile. (d), the prompt tag, moved to the
prompt PR, and no node reads profile fields beyond `maxTurns`. Phase 2 prompt work is its
own PR(s), reviewed by a maintainer.

## Risks

- **Phishing pattern.** We'd be teaching users to follow a chatbot's directions into a
  sign-in flow. This is why link domains are restricted, the assistant never asks for
  secrets, and the call centre is the fallback. Get a security review before the pilot.
- **Content drift.** The CanadaLogin flow will change while it's rolled out. Reading
  the live pages handles most of this. The thin scenario layer (page URLs, sticking points)
  can still go stale, so ask the CanadaLogin team to tell us when page URLs or flows
  change.
- **The assistant can't see the screen.** Being proactive depends on what the user reports.
  The scenario must make the assistant ask what the user sees, not assume they're on the
  step it expects.
- **Examples from another portal.** `canadalogin` examples aren't filtered by department
  (§2a), so a rated answer about one account can inform an answer about another. That is
  fine while the steps are the same everywhere, but each account may have implemented
  CanadaLogin really differently. An example could then teach the wrong steps for the
  user's account. Come back to this before the pilot goes past its first portals, or
  sooner if experts see steps from the wrong account. The fix would be to filter by portal
  or department as well, which needs a reliable way to know the portal (open question 4).
- **Cost.** 10-turn chats with full history cost several times as much as a 3-turn chat.
  The cap and the server-validated mode limit this; measure it in the pilot.

## Open questions

1. Is 10 turns enough for the longest journey? Measure in the pilot, using the share of
   chats that hit the cap and the last step reached.
2. Should each journey end with a "did it work?" check stored as completion data, or is
   public feedback enough?
3. ~~When can our servers read `login.canada.ca`?~~ Fixed by the CanadaLogin team (see §3).
4. Does any portal need steps that differ from the shared help pages? If so, that's when
   to add a per-portal registry and an explicit `&portal=` on the launch link.
   **The sign-in page knows the portal** (checked 2026-12-23 for FCAC and VAC healthshare).
   Its URL has a `client_id` that differs between the two portals, while `themeId` and
   `identity_source_ids` are the same. The sign-up flow's URL has no such ID. We can't read
   `client_id` ourselves: the referrer is only the origin, and we drop query strings (these
   also carry per-session values, so never store or paste the full URL). CanadaLogin could
   use it to put a plain name on the launch link, e.g. `&portal=fcac`, which we'd check
   against a fixed list. Not known yet:
   - Can the launch link carry a portal name based on `client_id`?
   - Is `client_id` stable for each portal, and the same when someone starts from the
     portal's French site? (Switching language on the sign-in page keeps it.)
   - Can the launch link follow the language shown on the page? The sign-in page's language
     toggle doesn't change the URL: it still says `lang=en` when the page is in French
     (checked 2026-12-23, FCAC and VAC healthshare). A link built from the URL's `lang`
     would send French readers to the English assistant.
   - Can the sign-up flow and help pages pass the portal too, or only the sign-in page?
