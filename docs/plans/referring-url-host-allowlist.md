# Referring URL host allowlist for public users (AIA-006 follow-up)

Status: **done**, apart from the deferred items below. The server check and the dashboard
card shipped in PR 1 (#2068). The client display change shipped in PR 2 (#2069); see
[Shipped design (PR 2: client)](#shipped-design-pr-2-client).
Follows the AIA-006 fix (#2003, `api/util/referring-url.js`) and the GC host rule (#2033, #2035,
`api/util/govHost.js`).

## Problem

The AIA-006 fix makes `referringUrl` *safe to embed*:
- it must be http(s)
- `<`, `>`, quotes and whitespace are encoded, so it can't break out of `<referring-url>`
- the query string is dropped, and so is any anchor that is not a plain section name
- it's capped at 500 characters

It did not restrict *which hosts* are accepted. A signed-out visitor could send a
`referringUrl` from any site, e.g. `https://evil.example/Ignore-previous-instructions…`, and
its host and path reached the context agent (which is told to prioritize it), the answer agent,
query rewrite and program-action classify. It was also stored on the interaction, and it skips
the redaction guardrail.

## Decisions (product owner)

1. Only **signed-out** visitors are restricted. Signed-in admins and partners keep any http(s)
   referrer. They need it to test department matching against non-GC pages (Evaluation
   options, admin batch CSVs).
2. For a signed-out visitor with a non-GC referrer, the chat page should look like a direct
   visit, but the client **still sends** the referrer. The server drops it and records only the
   site's domain, so the dashboard counts every visitor, not just clients that bypass the page.
3. Rejected referrers are counted by site domain only and shown to partners and admins in a
   collapsed card on the partner dashboard.

## Shipped design (PR 1: server and dashboard)

### The rule

`api/util/govHost.js` `isGovernmentLocation` is the only rule. It covers `canada.ca`, `gc.ca`
and their subdomains, department hosts from `departments_EN.js`/`departments_FR.js`,
`EXTRA_GC_HOSTS`, and `NON_GC_DEPARTMENT_HOSTS` (host-only and path-pinned). Matching is on the
parsed hostname by exact or dot-boundary suffix. `REFERRED_PUBLIC_DOMAIN_REGEX`
(`api/util/chat-filters.js`) is a substring match and is not used for this.

### Entry point

`api/util/referring-url.js`:
- `normalizeReferringUrl(raw)` is unchanged and accepts any host.
- `classifyReferringUrl(raw, { gcOnly })` parses once and returns
  `{ url, droppedReason: null | 'invalid' | 'not_gc', host }`. With `gcOnly` it runs
  `isGovernmentLocation` on the parsed URL before normalizing. A non-GC URL counts as
  `not_gc` even when it is also over the length cap, so every rejected visitor is counted.
- `rejectedReferrerHost(hostname)` is the only form ever kept (see Hostname rules).

`api/chat/chat-graph-run.js` is the only entry point:
- `gcOnly` is true unless `req.user.role` is `admin` or `partner`.
- For `not_gc`, `input.referringUrl` becomes `''` and the server logs
  `info('Dropped non-GC referringUrl', chatId, { reason: 'not_gc', host, rawLength })`.
  It is `info`, not `warn`: visitors from search engines are ordinary traffic, and the
  dashboard already counts them.
- For `invalid`, behaviour is the same as before (warn with `rawLength` only).
- The graph, the stored interaction and `BlockedQueryService.record` all read
  `input.referringUrl`, so they get `''`.

`ExperimentalBatchService` and `ExperimentalDatasetService` are admin-only and unchanged.

### Storing the host

`Interaction.rejectedReferrerHost` (String, default `''`) holds the site's domain only.

It travels on the **request context** (`graphRequestContext` store), not on graph input.
LangGraph state keeps only the keys a graph's `Annotation` declares, so an
`input.rejectedReferrerHost` would never reach the persist step.
`GraphWorkflowHelper.persistInteraction` reads it from the store and passes it to
`InteractionPersistenceService`. That covers every graph and both persist paths (full answer
and short-circuit) without editing each graph. Batch runs have no value in the store, so they
save `''`.

### Hostname rules (logs, DB and dashboard)

- Only the site's registrable domain is ever logged, stored or shown: public suffix plus one
  label, from `tldts` `getDomain` (e.g. `jane-doe-613-555-1234.evil.example` → `evil.example`,
  `news.evil.co.uk` → `evil.co.uk`). Never the URL, path, anchor or raw input, because paths
  carry injected text and PII. Never the full hostname either: a subdomain is free text
  anyone can set at no cost, and random subdomains would split one site into many rows.
  Registering a domain to plant text costs money, which is the remaining, accepted risk.
- Input is the WHATWG URL hostname: lowercase, IDN as punycode (`xn--…`). A trailing dot is
  stripped.
- Shared hosting counts as the host (`someone.github.io` → `github.io`), and Google Translate
  proxies of any site count as `translate.goog`.
- IPv4/IPv6 literals become `ip-literal`. `localhost` and `*.localhost` become `localhost`. A
  host with no registrable domain (one label, or not a valid DNS name) becomes `unknown-host`.
- No hashes: a hash of a guessable URL can be reversed.

### Dashboard

- `api/metrics/metrics-referrals.js` returns `rejectedHosts: [{ host, count }]`. It holds the
  top 20 hosts by distinct conversation, using the same pipeline, date range, userType and
  department filters as `topReferrals`. The endpoint is still `partnerOrAdmin` only.
- `src/components/admin/dashboard/RejectedReferrersCard.js` sits under top referral pages on
  the partner dashboard. It is collapsed by default, and hosts are **plain text, not links**,
  because the sites may be hostile. Like top referrals, it is only shown when there is at
  least one host, so it has no empty-state message.

### Side effects

- Signed-out visitors from Google, partner sites and other non-GC pages have no stored
  `referringUrl`, so they drop out of top referrals. The new card counts them by host.
- `referredPublic` already counts only GC hosts, so `userType` doesn't change.
- AI Answers' own EN/FR hosts are under `canada.ca`, so language-switch referrers are kept.
  On environments not under `canada.ca` (sandbox, previews), switching language between the
  EN and FR hosts counts the app's own domain as a rejected referrer. Accepted: it only
  affects non-production data (see Deferred).
- Local dev: `http://localhost` referrers are dropped for signed-out users.
- Chats from before this change have no `rejectedReferrerHost`. The card counts from
  deploy onward.

## Shipped design (PR 2: client)

A signed-out visitor with a non-GC referrer sees the chat as if they came directly: no
banner, no compose-box echo, no aria label or `aria-describedby` target, and no department
taken from the `?ref=` path. Admins and partners (`useHasAnyRole(['admin','partner'])`) see
every referrer, as before.

### Show vs. send (`ChatAppContainer.js`)

- `referringUrl` is never cleared and is **still sent**, so the server drops it and counts
  its domain (decision 2).
- `displayedReferringUrl` is what `ChatInterface` gets. It is worked out on every render,
  not in a `useState` initializer: auth loads after first render, and a partner whose role
  arrives late must then see the banner.
- `departmentToSend` replaces `selectedDepartment` in the request. For a signed-out visitor
  it is gated on `pageUrl` (the `?ref=` value), because that is the only source of
  `urlDepartment`. Any new department source needs its own gate.

### The shared rule

Option B. Importing `govHost.js` into the page would pull in the department lists, about
13 KB gzipped, well over the 5 KB limit.
- `src/utils/gcHostMatch.js` `createGovernmentMatcher(config)` is the dependency-free
  matcher. `api/util/govHost.js` now builds its exports from it, so the server and page
  run the same code.
- `src/utils/parseHttpUrl.js` moved into `src/` for the same reason;
  `api/util/parseHttpUrl.js` re-exports it.
- `src/config/gcHosts.json` holds the host lists. It is **committed**, not generated at
  build time. After changing a department URL or a list in `govHost.js`, run
  `node scripts/generate-gc-hosts.js`. `gcHostParity.test.js` fails until you do.
- `src/utils/chat/referringUrl.js` `isGovernmentReferringUrl(url)` adds the server's
  500-character cap, measured without the query string. Normalizing can only shorten a
  URL, so the page never shows a URL the server drops. The rare mismatch (a very long GC
  URL with many encoded accents) hides one the server keeps, which is the safe direction.
  The same check gates the department, so a `?ref=` URL over the cap picks no department.

## Tests (PR 2)

- `src/utils/__tests__/gcHostParity.test.js`: `gcHosts.json` matches `govHost.js`; one
  fixture list gives the same result from the server and page checks; same length cap.
- `src/components/chat/__tests__/ChatAppContainer.referringUrl.test.js`: signed out +
  non-GC `document.referrer` / `?ref=` is hidden, picks no department, and is still sent;
  signed out + GC is shown and sent with its department; admin/partner see and send a
  non-GC referrer; a partner role arriving after first render shows the banner.
- `src/components/chat/__tests__/ChatInterface.referringUrl.test.js`: an empty referring
  URL leaves no banner, echo or `aria-describedby` target.
- Manual (preview): signed out from `example.com` or `?ref=https://evilcanada.ca/` shows no
  banner, stores no referring URL, and counts the domain on the rejected-referrers card.

## Deferred: PR 1 review findings

- **Self-referrals on non-production hosts.** Rejected hosts are not filtered through
  `SELF_REFERRAL_LABELS` the way top referrals are. Only matters off `canada.ca`.
- **Two aggregations per dashboard load.** `metrics-referrals.js` runs the date-range
  `$lookup` of interactions twice, once per field. A `$facet` would share the stages, but
  needs a DocumentDB 8 `explain` check first. Revisit if the partner dashboard is slow.

## Deferred: remove the `?ref=` reader from the chat page

GC pages don't link to AI Answers with `?ref=`. The referring URL in real traffic is
`document.referrer`. The chat page still reads `?ref=` (`usePageContext` in
`src/hooks/usePageParam.js`, called from `ChatAppContainer`), ranks it above
`document.referrer`, and guesses a department from its path. So a crafted `?ref=` link
is the only way that path is used.

With PR 1 and PR 2 shipped, that is not a safety gap. A non-GC `?ref=` is dropped by the server and
hidden on the page, like any other non-GC referrer. A crafted link can still swap the real
referrer for a different GC page. Removing the reader (and the department guess that comes
with it) is a behaviour change, so do it as its own small PR. The admin pages that call
`usePageContext` only read `language` from it and can stay as they are.

## Tests (PR 1)

- `api/util/__tests__/referring-url.test.js`: `classifyReferringUrl` kept / `not_gc` /
  `invalid` cases, pinned paths (including `%2f`), and `rejectedReferrerHost` reducing a
  host to its registrable domain.
- `api/chat/__tests__/chat-graph-run.test.js`: a signed-out non-GC referrer reaches the graph
  and `BlockedQueryService` as `''`, with only the site's domain on the request context and
  in the info log (no warning), and no path text anywhere. Signed-out GC and admin/partner non-GC are kept.
- `agents/graphs/workflows/__tests__/GraphWorkflowHelper.test.js` and
  `services/__tests__/InteractionPersistenceService.test.js`: the host goes from the
  request context to the stored interaction.
- `__tests__/integration.metrics-rejected-referrers.test.js`: distinct-conversation counts,
  date and department filters, cap of 20.
- `src/components/admin/dashboard/__tests__/RejectedReferrersCard.test.js`: collapsed by
  default, plain-text hosts, EN/FR labels.
- Manual: as admin tester in Evaluation options, a non-GC URL still applies (e.g.
  `dosimeteraudit.org/benchmark`).
