# AI Answers Pipeline Architecture

## Overview

AI Answers uses a **LangGraph-based state machine architecture** to orchestrate a multi-step pipeline that processes user questions through validation, translation, context derivation, and answer generation stages. This architecture ensures reliable, traceable, and auditable AI interactions.

**Last Updated:** August 2026

**Companion documents:** [SYSTEM_CARD.md](../../SYSTEM_CARD.md) and
[SYSTEM_CARD_FR.md](../../SYSTEM_CARD_FR.md) carry the plain-language version of this
pipeline for a general and governance audience, and are also published in the app at
`/en/system-card` and `/fr/fiche-systeme`. This document is the developer view (nodes,
state, file references); the card is the reader-facing one. They are deliberately at
different levels of detail, but a step added, removed, or moved out of the production graph
here has to be reflected there — in both languages. See
[AGENTS.md](../../AGENTS.md#keep-the-pipeline-docs-in-sync--they-have-different-jobs).

---

## Table of Contents

1. [Pipeline at a Glance](#pipeline-at-a-glance)
2. [LangGraph State Machine](#langgraph-state-machine)
3. [Pipeline Execution Flow](#pipeline-execution-flow)
4. [Optional Node: Short-Circuit Check](#optional-node-short-circuit-check-shortcircuit--variant-graphs-only)
5. [After the Answer: Evaluation and the Feedback Loop](#after-the-answer-evaluation-and-the-feedback-loop)
6. [State Management](#state-management)
7. [Monitoring & Observability](#monitoring--observability)
8. [Related Documentation](#related-documentation)
9. [Troubleshooting](#troubleshooting)

---

## Pipeline at a Glance

Every question runs the same graph server-side. The diagram is the production graph
(`GenericWithQAGraph`); dashed edges are the variant-only short-circuit path and the
post-answer track that closes the evaluation loop.

```mermaid
flowchart TD
    Browser["Browser - SSE stream"] --> API["api/chat/chat-graph-run.js"]
    API --> init

    subgraph Graph["LangGraph state machine - GenericWithQAGraph, in production"]
        direction TB
        init["1. init<br/>timing, initial status"]
        validate["2. validate<br/>short-query guardrail"]
        redact["3. redact<br/>word lists + AI PI detection<br/>blocks, never persists"]
        translate["4. translate<br/>detect language, translate to EN<br/>+ post-translation guard"]
        ctx["5. contextNode<br/>query rewrite, search,<br/>institution match<br/>→ sets the abbrKey"]
        sim["6. similarQuestions<br/>eval-informed answering:<br/>inject expert-rated past Q/A"]
        ans["7. answerNode<br/>systemPrompt.js assembles: base + safety +<br/>citation rules + that institution's scenarios<br/>+ injected evals, then answers with tools"]
        verify["8. verifyNode<br/>citation URL check, builds result"]
        persist["9. persistNode<br/>save interaction, create embeddings"]

        init --> validate --> redact --> translate --> ctx --> sim --> ans --> verify --> persist
    end

    sc["shortCircuit - instant verified answers<br/>variant graphs only, not in production"]
    translate -.-> sc
    sc -. "match: skip context and answer" .-> verify
    sc -. "no match" .-> ctx

    verify -. "result event" .-> Browser

    persist --> classify["program and action classification<br/>background"]
    persist --> autoeval["auto-evaluation<br/>writes AI-typed ExpertFeedback<br/>reporting only, never reused"]
    persist --> emb[("Embedding docs<br/>no feedback metadata yet,<br/>not retrievable")]

    human["human expert evaluation<br/>sampled, hours to weeks later"] --> emb
    emb -. "feedback metadata + vector index entry" .-> sim
```

**Institution-specific instructions:** the `contextNode` match is what makes the next two
steps institution-aware. Its `abbrKey` (e.g. `EDSC-ESDC`, `CRA-ARC`) is what
`systemPrompt.js` uses to dynamically import that institution's
`agents/prompts/scenarios/context-{abbrKey}/` scenarios into the prompt for this one
answer. No context match means no institution scenarios are loaded — the answer falls back
to the general prompt.

**Reading the loop:** `persistNode` writes embeddings that nothing can retrieve yet. A
human expert evaluation attaches the feedback metadata and registers those embeddings in
the vector index, which is what makes the interaction available to `similarQuestions` for
future questions. Auto-evaluations never join that corpus — see
[After the Answer](#after-the-answer-evaluation-and-the-feedback-loop).

For hosting, data stores, model providers and search services, see
[Infrastructure Diagram](./infrastructure-diagram.md) — this document stays on the request
pipeline itself.

---

## LangGraph State Machine

### What is LangGraph?

LangGraph is a framework for building stateful, multi-actor applications with LLMs. It provides:
- **Nodes**: Individual processing steps
- **Edges**: Transitions between nodes (conditional or direct)
- **State**: Shared data structure passed between nodes
- **Persistence**: Optional state checkpointing

### Graph Definition

**File:** [`agents/graphs/GenericWithQAGraph.js`](../../agents/graphs/GenericWithQAGraph.js)

The graph is defined using the `StateGraph` class from `@langchain/langgraph`. The
production graph is linear — every question runs the full pipeline:

```javascript
const graph = new StateGraph(GraphState)
  .addNode('init', initNode)
  .addNode('validate', validateNode)
  .addNode('redact', redactNode)
  .addNode('translate', translateNode)
  .addNode('contextNode', contextNode)
  .addNode('similarQuestions', similarQuestionsNode)
  .addNode('answerNode', answerNode)
  .addNode('verifyNode', verifyNode)
  .addNode('persistNode', persistNode)
  .addEdge(START, 'init')
  .addEdge('init', 'validate')
  .addEdge('validate', 'redact')
  .addEdge('redact', 'translate')
  .addEdge('translate', 'contextNode')
  .addEdge('contextNode', 'similarQuestions')
  .addEdge('similarQuestions', 'answerNode')
  .addEdge('answerNode', 'verifyNode')
  .addEdge('verifyNode', 'persistNode')
  .addEdge('persistNode', END);
```

### Graph variants

All graphs share the same backbone. They differ only in which eval-driven nodes they
add — see [Using Evals for Answers](./using-evals-for-answers.md) for the full
comparison and the retrieval parameters each one passes.

| Graph | `shortCircuit` (instant verified answers) | `similarQuestions` (eval-informed answering) |
|---|---|---|
| [`GenericWithQAGraph`](../../agents/graphs/GenericWithQAGraph.js) — **in production** | ❌ | ✅ rating ≤ 100 (`lte`, k=3, threshold=0.75) |
| [`GenericGraph`](../../agents/graphs/GenericGraph.js) | ❌ | ❌ |
| [`DefaultWithVectorGraph`](../../agents/graphs/DefaultWithVectorGraph.js) — registry fallback | ✅ rating = 100 | ❌ |
| [`InstantAndQAGraph`](../../agents/graphs/InstantAndQAGraph.js) | ✅ rating = 100 | ✅ rating < 100 |
| [`DefaultWithLocalModel`](../../agents/graphs/DefaultWithLocalModel.js) | ✅ (local model ranker) | ❌ |

**Graph selection:** the client names a graph (`src/workflows/GraphClient.js`, following
the `workflow.default` setting) and [`api/chat/chat-graph-run.js`](../../api/chat/chat-graph-run.js)
resolves it through [`agents/graphs/registry.js`](../../agents/graphs/registry.js). The
code-level fallback when no valid name arrives is `DefaultWithVectorGraph`; the
fallback in `src/config/workflows.js` (`DEFAULT_WORKFLOW`) is `GenericGraph`.

The short-circuit path is **experimental and not deployed** — every graph that relies on
it is held back.

### State Annotations

All five graphs use one state definition, `GraphState` in `agents/graphs/graphState.js`.
Add a new field there, not in a graph. LangGraph silently drops any input or node output
key that isn't declared, so a field missing from a graph just disappears.
`agents/graphs/__tests__/graphState.test.js` fails if a graph uses any other state. The
`chat-graph-run`, `ExperimentalBatchService` and `GraphClient` tests fail if a field the
server, the batch runner or the browser puts in the graph input has no channel.

`chat-graph-run` passes the graph only the fields in `GRAPH_INPUT_FIELDS`
(`agents/graphs/graphInput.js`), never the request body as it came in. Otherwise a client
could set a field the graph computes itself, such as `answer`, `context` or
`shortCircuitPayload`, and skip a step or supply its own answer. A new input field needs
adding in both places: a channel in `graphState.js` and an entry in `GRAPH_INPUT_FIELDS`.
The `GraphClient` test fails if the browser sends a field that isn't in the allowlist.

The fields:

```javascript
{
  chatId: string,                // Unique chat session ID
  userMessage: string,           // Original user input
  userMessageId: string,         // Unique message ID
  conversationHistory: array,    // Previous messages
  cleanedHistory: array,         // Cleaned conversation history
  lang: string,                  // UI language (en/fr)
  department: string,            // Department code (if provided)
  referringUrl: string,          // Page URL where question was asked. Normalized at entry
                                 //   by api/util/referring-url.js (http(s) only, query
                                 //   stripped, anchor kept only if section-like,
                                 //   ≤500 chars) or '' (AIA-006). For signed-out
                                 //   visitors, also '' unless it is a GC page
                                 //   (api/util/govHost.js); admins/partners keep any host
  serviceProfileId: string,      // Service profile (config/service-profiles.js). Set by
                                 //   the server on every turn (resolveServiceProfileId):
                                 //   'canadalogin' only if the page asked (?mode=), the
                                 //   setting is on and the referring host is a CanadaLogin
                                 //   host; otherwise 'default'
  selectedAI: string,            // AI provider (openai, azure, anthropic)
  translationF: boolean,         // Translation function enabled
  searchProvider: string,        // Search provider (canadaCa, google)
  overrideUserId: string,        // Override user ID for special cases
  redactedText: string,          // Question after it passed the redact node's blocking
                                 //   checks: unchanged original text, NOT a PI-stripped copy
  translationData: object,       // Translation results
  context: object,               // Derived context (department, search results,
                                 //   similarQuestions block, qaMatches)
  usedExistingContext: boolean,  // Whether context was reused (always false in
                                 //   every graph — see step 5d)
  answer: object,                // Generated answer
  finalCitationUrl: string,      // Verified citation URL
  status: string,                // Current pipeline status (camelCase)
  result: object,                // Final result object
  startTime: number              // Pipeline start time (ms)
}
```

The `similarQuestions` node writes back into `context` rather than adding a state field —
it returns `{ ...state.context, similarQuestions, qaMatches }`.

Two more fields are written only by the short-circuit graphs: `shortCircuitPayload` (the
reused answer, when a match is found) and `shortCircuitDebugPayload` (candidates and
reason, for ChatViewer). The other graphs have the channels but never set them.

---

## Pipeline Execution Flow

### 1. Initialization (`init` node)

**Purpose:** Set up timing and initial status

**Operations:**
- Record `startTime` for performance tracking
- Set initial status to `moderatingQuestion`
- Initialize state fields

**File:** [`agents/graphs/GenericWithQAGraph.js`](../../agents/graphs/GenericWithQAGraph.js#L45)

---

### 2. Short Query Validation (`validate` node)

**Type:** Programmatic (no AI)
**Status:** `moderatingQuestion`

**Purpose:** Block queries that are too short to be meaningful

**Logic:**
- Check if current message ≤2 words
- AND no previous long message in conversation history
- If both true: throw `ShortQueryValidation` error

**Error Response:**
- Returns fallback URL to Canada.ca search
- User receives helpful error message

**Files:**
- Guardrail: [`agents/graphs/guardrails/shortQuery.js`](../../agents/graphs/guardrails/shortQuery.js)
- Error types/constants: [`agents/graphs/guardrails/errors.js`](../../agents/graphs/guardrails/errors.js), [`agents/graphs/guardrails/blockTypes.js`](../../agents/graphs/guardrails/blockTypes.js)

---

### 3. Question Blocking (`redact` node)

**Type:** Programmatic + AI
**Status:** `moderatingQuestion`

**Purpose:** Two-stage privacy protection - detect PI and block questions containing it

**This node blocks; it never redacts and continues.** Any match in either stage blocks
the whole question: it is not sent to an answering AI service and is not stored. The
"redaction" in the names (`redactionService`, `RedactionError`, `redactedText`) is only
the masked copy shown back to the user. PI becomes `XXX`; threats, manipulation and
profanity become `###`. That way the user can see which part was rejected and rephrase.
`ChatAppContainer.js` renders it from `RedactionError.redactedText`.

#### Stage 1: Pattern-Based Blocking (No AI)
- Profanity detection → block question
- Threat detection → block question
- Manipulation patterns (word lists, scanner probes, paired tags, pasted URLs) → block question
- Basic PI patterns (phone numbers, emails, 9-digit numbers) → block question

**Files:**
- Redaction engine: [`agents/graphs/services/redactionService.js`](../../agents/graphs/services/redactionService.js)
- Guardrail wrapper/classification: [`agents/graphs/guardrails/redactionGuardrail.js`](../../agents/graphs/guardrails/redactionGuardrail.js)

#### Stage 2: AI-Powered PI Detection
- AI detects person names, personal IDs, US ZIP codes
- Uses Azure GPT-4o with a specialized prompt — pinned to gpt-4o regardless of the
  selected model family so PI detection stays in-region (Canada East)
- Detected PI is marked with `XXX` to show user what was found
- Question is then blocked programmatically (blocked questions are never logged or processed)

**Files:**
- Service: [`services/PIIAgentService.js`](../../services/PIIAgentService.js)
- Prompt: [`agents/prompts/piiAgentPrompt.js`](../../agents/prompts/piiAgentPrompt.js)
- Guardrail wrapper: [`agents/graphs/guardrails/piiGuardrail.js`](../../agents/graphs/guardrails/piiGuardrail.js)

---

### 4. Translation (`translate` node)

**Type:** AI-powered (Azure GPT-4.1 mini, `createTranslationAgent`)
**Status:** `moderatingQuestion`

**Purpose:** Detect language and translate to English for processing

**Process:**
- Detect original language (ISO 639-3 codes)
- Translate to English if needed
- Use conversation history for context on short queries
- Set `noTranslation: true` if already English

**Output:**
```javascript
{
  originalLanguage: 'fra',
  translatedLanguage: 'eng',
  translatedText: 'How do I apply for EI?',
  noTranslation: false
}
```

**Files:**
- Translation service: [`agents/graphs/services/translationService.js`](../../agents/graphs/services/translationService.js)
- Translation guardrails: [`agents/graphs/guardrails/translationGuardrail.js`](../../agents/graphs/guardrails/translationGuardrail.js)

#### Post-translation guardrail (non-EN/FR only)

After translation, `GraphWorkflowHelper.postTranslateGuard()` runs a second-stage check on the translated English text:

- **All languages:** word-list/regex redaction re-runs on the translated text to catch manipulation, threats, or profanity that the EN/FR word lists couldn't catch in the original
- **Non-EN/FR source languages only:** AI PI detection runs again on the translated text — threats or personal information written in another language may only be recognizable once rendered in English

This is a second-stage guardrail, not a replacement for the `redact` node. The `redact` node always runs first (on the original text, in the original language); `postTranslateGuard` adds an extra pass for languages where the first-pass word lists have limited coverage.

The same guardrail wrapper also maps translation-service blocks to `azureGuardrail`,
obfuscated `zxx` source language to `manipulation`, and unsupported `und` source
language to `unsupportedLanguage`.

The guardrail logs each hard block (`zxx`, `und`, unsupported Indigenous language) to
the chat logs as metadata only: detected language, block type, original length and
translated language. Its log never includes the text. These branches throw before the
stage-2 PII check, so the text was never fully screened, and the system card promises
blocked questions are never stored (AIA-018). The trade-off: the logs show which
languages are blocked, but not enough to judge whether a block was a false positive.

The same rule covers every log written before `postTranslateGuard` finishes, since any
of those questions may still be blocked. Every graph builds its `redact` and `translate`
nodes from the shared factories in `agents/graphs/nodes/questionNodes.js`, so the rule
lives in one place and a new graph gets it without code of its own. The
`node:redact output` and `node:translate input` events carry no question text, and the
translation service's "coerced to no-op" log records languages only. Dropping the
question text costs little for debugging: every stage-1 redaction blocks, so any
question that gets past `redact` is unchanged, and it is saved with the interaction if
it is answered.

When the translation model rewrites a question in the same language (for example, it
follows an instruction embedded in the question), the service discards the rewrite and
passes the original on. The rewrite is deliberately never logged, not even after the
guard passes: it is model output that no guardrail has checked, and it could turn
spelled-out or obfuscated PII into a readable form. The cost is that there is no record
of what the model produced when it followed an embedded instruction.

Translation logs are filed under the real `chatId`, which
`TranslationAgentService.translateQuestion` requires (there is no shared fallback
bucket).
`blockedQuestionLogs.security.test.js` runs every registered graph (from
`listGraphs()`, through `getGraphApp()` as production does) through each block type
after `redact`. It runs everything except the model call itself (agent orchestrator,
translation and PII services, strategies), and fails if any log call contains the
question text or is filed under a different chat. It also runs a question that passes
every guardrail, stopped after `translate`: no log before `node:translate output` may
contain the question, and `node:translate output` does — the question may appear only
after the guard. A same-language rewrite never appears in any log, whether the
question is blocked or passes. A guard test fails if a graph module in
`agents/graphs/` is not registered, since an unregistered graph would escape these
runs.

---

### 5. Context Derivation (`contextNode`)

**Type:** AI-powered (multi-step)
**Status:** `buildingContext` → `generatingAnswer`

**Purpose:** Generate search query, execute search, identify department

**Note:** In the short-circuit variant graphs this node is SKIPPED when a matching
verified answer is found

#### Sub-steps:

**5a. Query Rewrite**
- Craft optimized search query from translated text
- Consider conversation history
- Model: Azure GPT-4.1 mini (`createQueryRewriteAgent`)

**5b. Search Execution**
- Execute search using Canada.ca or Google
- Configurable via `searchProvider` parameter
- Tools: `canadaCaContextSearch.js`, `googleContextSearch.js`
- **Failover:** each provider is the other's fallback (`searchWithFailover` in
  `SearchContextService.js`). A failed search (an outage, a Coveo 429, or the daily cap below)
  is re-run on the other provider; the simplified-query retry fails over the same way.
  The context records the provider that actually searched (`context.searchProvider`);
  the chat keeps the requested one. The technical metrics dashboard's search count
  (`api/metrics/metrics-usage.js`) reads the context's value per question.
- **No answer without search:** when both providers fail, `search()` throws
  `SearchUnavailableError`. The run ends with an error event and `ChatAppContainer`
  shows the outage text as a chat message (not the outage page, so a brief outage
  doesn't end the session). The answer agent never runs without search results.
- **Health check:** the health monitor's search check (`testSearchProviders`) reports an
  error only when every configured provider fails, since failover keeps chats working
  while one is down. Each check sends one real search to each provider.
- **Health check timing** (Settings page). `systemHealth.intervalMinutes` and
  `systemHealth.failureWindowMinutes` are minutes; `systemHealth.fastIntervalSeconds`
  is seconds. Production uses an interval of 30, so there's a check every 30 minutes,
  or 48 a day per task. After a failure the monitor checks every
  `systemHealth.fastIntervalSeconds` = 60 seconds; a passing check ends that. Five
  failures in a row (`failureThreshold`) inside the 10-minute
  `systemHealth.failureWindowMinutes` count as an outage. During an outage it checks
  on the fast interval for 30 minutes, then on the normal interval, and after two cycles where every check passes it sets the site
  back to available (only if it disabled it). The code defaults (a 30-minute interval,
  a 5-minute window and a 30-second fast interval) only apply on an environment where
  the values were never saved. The monitor is also off by default
  (`systemHealth.enabled`). Full behaviour and email contract:
  [system-health-monitor.md](system-health-monitor.md).
- **Canada.ca daily cap** (`search.canadaca.dailyLimit`, default 10,000, UTC days):
  `services/CoveoQuotaService.js` takes one unit before every Coveo HTTP request,
  retries and health probes included. It never upserts the counter, so the cap holds
  even if the unique index on (date, service, type, event) is missing; the index
  only prevents duplicate counters when servers race to create the day's counter.
  Once it is used up, no request reaches Coveo: the search fails with
  `quotaExceeded` (not counted as a Coveo call or error) and goes to Google. One alert
  email is sent. At the cap the health probe reports a warning, not an error.
- **Throttling:** Coveo throttles at 5 queries a second. Nothing here throttles, and a
  429 is not retried, so a throttled search fails over too.
- **Planned: Google → Vertex AI Search.** Google search is deprecated on January 1, 2027. It
  will be replaced by Google Cloud Vertex AI Search
  (https://cloud.google.com/use-cases/site-search) as the second provider (and so as Canada.ca's fallback)
  once infrastructure support exists to set up a Vertex AI Search app. Until then, after
  January 1 a failed Canada.ca search has no working fallback, so the user gets
  the outage message. Swapping it in means a `vertexContextSearch.js` tool, a
  `SEARCH_PROVIDERS` entry in `src/config/searchProviders.js`, `FALLBACK_PROVIDER` in
  `SearchContextService.js`, and the health probe in `ConnectivityService.js`.

**5c. Institution Matching**
- Match question to a Government of Canada institution
- Identify relevant URLs
- Parse the institution code / `abbrKey` (e.g., `EDSC-ESDC`, `CRA-ARC`)
- The `abbrKey` is what loads that institution's scenarios into the answer prompt (step 7)
- `parseContextMessage` keeps the department only if it is an `abbrKey` in
  `departments_EN.js`/`departments_FR.js`, and the URL only if `isGovernmentUrl` accepts
  it (the citation host check). Anything else becomes `''` and is logged as
  `Context agent department rejected`. Both values go into the answer agent's system
  prompt, and the prompts treat `<department-url>`'s domain as an approved source, so a
  question that steers the context agent must not be able to set them.
- Categorizing *what the question was about* is not done here — that is the program/action
  classification, which runs after the answer
  ([After the Answer](#after-the-answer-evaluation-and-the-feedback-loop))

**5d. No context reuse — every graph**
- **No graph reuses context.** Every graph calls `deriveContext` directly and sets
  `usedExistingContext: false`
  ([`GenericWithQAGraph.js:123-139`](../../agents/graphs/GenericWithQAGraph.js#L123)), so
  fresh context is derived for **every** question, follow-ups included. This matters for
  institution identification on multi-turn conversations.
- Context feeds the system prompt, and the conversation history is held by the client, so
  context must never be read from the history. `DefaultWithVectorGraph` and
  `InstantAndQAGraph` used to reuse a previous turn's context; that helper has been
  removed.

**Files:**
- [`agents/graphs/services/contextService.js`](../../agents/graphs/services/contextService.js)
- [`services/ContextAgentService.js`](../../services/ContextAgentService.js)
- [`agents/prompts/contextSystemPrompt.js`](../../agents/prompts/contextSystemPrompt.js)

---

### 6. Eval-Informed Answering (`similarQuestions` node)

**Type:** Embedding + vector retrieval (no LLM call — the question is embedded via
`EmbeddingService`, but nothing is generated or reranked by an LLM. The reranker
(`rerankerPrompt.js` → `rankerStrategy.js` → `LLMRankerComparator`) belongs to the
short-circuit path only, through `SimilarAnswerService`.)
**Status:** `generatingAnswer`

**Purpose:** Retrieve expert-rated past Q/A pairs for this question and hand them to the
answer node as reference material, so the model can copy what experts marked correct and
avoid what they flagged as wrong. *This is the production graph's eval-driven step — the
system card calls it **eval-informed answering**.*

**Process:**
0. If context matched no department (`context.department` empty), skip the lookup and add no
   examples — generic questions ("when is the deadline?") would otherwise match evals from
   unrelated departments.
1. Call `QuestionAnswerService.getSimilarQuestionsContext(userMessage, opts)` with
   `department: context.department`, `k: 3`, `threshold: 0.75`, `expertFeedbackRating: 100`, `expertFeedbackComparison: 'lte'`,
   `recencyDays: 365`, `useDenormalizedPreFilter: true`, `returnDebugData: true`.
   `lte` means **both** perfect-score and lower-score pairs are eligible: perfect ones as a
   known-good model, lower ones with the expert's sentence-level comments as mistakes to avoid.
2. Only past Q/As whose context matched the **same department** are eligible (exact abbrKey,
   no scenario aliasing). Candidates below the `0.75` cosine-similarity floor are dropped at the vector layer, and
   hits whose expert feedback is older than 365 days are dropped (unless flagged `neverStale`).
3. Write the formatted block back into `context.similarQuestions`, plus `context.qaMatches`
   (chatId, interactionId, similarity, score, question/answer text) for ChatViewer.
4. Failures are non-fatal: the node logs a warning and continues with an empty block.

**How the model sees it:** `GraphWorkflowHelper.sendAnswerRequest` forwards
`context.similarQuestions` into `systemPrompt.js`, which renders it under a
**## Verified Similar Questions** heading with instructions on how to weight scores,
`correct-url=` corrections, and dates. An empty string renders no block at all.

**Inspecting it:** the `node:similarQuestions output` event carries the injected text, the
matched records, and the pre-threshold candidates —
`node scripts/check-chat-logs.js <file.json> --filter similarQuestions`.

**Files:**
- Node: [`agents/graphs/GenericWithQAGraph.js`](../../agents/graphs/GenericWithQAGraph.js#L146)
- Service: [`services/QuestionAnswerService.js`](../../services/QuestionAnswerService.js)
- Prompt assembly: [`agents/prompts/systemPrompt.js`](../../agents/prompts/systemPrompt.js)
- Full design notes: [Using Evals for Answers](./using-evals-for-answers.md)

---

### 7. Answer Generation (`answerNode`)

**Type:** AI-powered (configurable model)
**Status:** `generatingAnswer`

**Purpose:** Generate answer using context and conversation history (SKIPPED in the
short-circuit variants when a verified match was found)

**Input:**
- Translated question
- Derived context (department, search results)
- Expert-rated similar Q/A pairs from the `similarQuestions` node
- Conversation history
- Department-specific scenarios (if available)
- System prompt with instructions

**Available Tools:**
- `downloadWebPage`: Fetch and parse web page content
- `checkUrlStatus`: Validate URL accessibility
- `contextAgentTool`: Re-derive context if needed

Both fetch tools take a model-chosen URL, so they are restricted (AIA-010):
`normalizeFetchUrl` allows only Government of Canada hosts (`api/util/govHost.js`, the same
check citations get) plus `raw.githubusercontent.com/cds-snc/ai-answers/main/…` for scenario
files (no encoded `/`, `\` or `.` in the path), on default ports. `api/util/fetchGuard.js` refuses connections whose DNS answer
includes a private, loopback, link-local or reserved address (checked at connect time, so it
covers DNS rebinding and every hop) and re-checks the allowlist on each redirect, https only.
TLS certificates are verified, with one bundled intermediate that some GC servers omit. A
certificate failure is logged as `TLS verification failed: <host> <code> <tool> <url>`.

**Output Parsing:**
- `<answer>` block: Main content (1-4 sentences)
- `<citation-url>`: AI's proposed citation
- `<citation-head>`: Citation heading
- `<confidence>`: Confidence rating (0-10)
- Special tags: `<not-gc>`, `<pt-muni>`, `<clarifying-question>`

**Files:**
- Entry: [`api/chat/chat-message.js`](../../api/chat/chat-message.js)
- Agent Factory: [`agents/AgentFactory.js`](../../agents/AgentFactory.js)
- Prompts: [`agents/prompts/`](../../agents/prompts/)

---

### 8. Citation Verification (`verifyNode`)

**Type:** Programmatic URL validation
**Status:** `verifyingCitation`

**Purpose:** Gate the model's citation URL on host, then build the final result object

**Process** (`GraphWorkflowHelper.verifyCitation` → `UrlValidationService.validateUrlFormatting`;
no network request — the page is not fetched):
1. No URL → no citation (`verifyCitation` returns `{ url: null, fallbackUrl: null }`
   before reaching the validator).
2. URL must be absolute `http(s)`, carry no credentials, and have a Government of Canada
   host: `canada.ca`/`gc.ca` or a subdomain, or a host from `departments_EN.js` /
   `departments_FR.js` (`api/util/govHost.js`). Matching is exact or dot-boundary suffix,
   never substring. Department hosts the GC doesn't control (`NON_GC_DEPARTMENT_HOSTS`)
   match without subdomains, and `canada.multites.net` (shared vendor hosting) only under
   the thesaurus paths. Anything else → fallback, and a `warn` graph event is logged with the
   hostname only (AIA-007).
3. Allowed URL is passed through unchanged (no http→https upgrade).
4. If the validator throws → general/department search fallback (fails closed).

Reused answers (short circuit / instant answer) skip this node, so
`buildShortCircuitPayload` runs the same check (`UrlValidationService.checkCitationUrl`)
on the stored citation.

**Output:** `{ isValid: true, url }`, or on fallback `{ isValid: false, fallbackUrl, fallbackText }`

**Fallback:**
- Department search page (CRA, IRCC, ISC) or the general Canada.ca search, with the question as the query
- `src/utils/safeUrl.js` (`safeHttpHref`) remains the client-side scheme backstop

**File:** [`services/UrlValidationService.js`](../../services/UrlValidationService.js)

---

### 9. Persistence (`persistNode`)

**Type:** Database write
**Status:** `complete` or `needClarification`

**Purpose:** Save interaction to database and trigger evaluation (in the short-circuit
variants this is SKIPPED on a match, because the `shortCircuit` node already persisted)

**Operations:**
1. Create embeddings via `EmbeddingService` — retrievable by
   [step 6](#6-eval-informed-answering-similarquestions-node) only once a human expert
   evaluation is attached later; see
   [After the Answer](#after-the-answer-evaluation-and-the-feedback-loop)
2. Save to database:
   - Chat
   - Interaction
   - Context
   - Question
   - Answer
   - Citation
   - Tool usage
3. Classify program/action in the background (institution reporting)
4. Trigger auto-evaluation — awaited in `Vercel` deployment mode, dispatched to a worker
   pool in `CDS` mode. Not every interaction ends up with an evaluation; see
   [After the Answer](#after-the-answer-evaluation-and-the-feedback-loop)

**Metadata Tracked:**
- Referring URL, and `rejectedReferrerHost`: the site's domain only (e.g. `example.com`) of a non-GC referrer dropped
  for a signed-out visitor at the entry point (AIA-006). It is not graph state: it travels on
  the `graphRequestContext` store and `GraphWorkflowHelper.persistInteraction` adds it, so every
  graph saves it. Counted on the partner dashboard
  ([plan](../plans/referring-url-host-allowlist.md))
- Response time
- Search provider used
- AI model used
- Tool invocations
- Input/output tokens
- Confidence rating

**Files:** [`api/db/db-persist-interaction.js`](../../api/db/db-persist-interaction.js),
[`services/InteractionPersistenceService.js`](../../services/InteractionPersistenceService.js)

---

### 10. Return Result (`END`)

**Type:** Response streaming
**Status:** `complete`

**Purpose:** Stream final result to client

**Response Format (SSE):**
The `result` object is built by `verifyNode` (so the client gets it before `persistNode`
finishes) and emitted as a `result` SSE event with `chatId` merged in:

```javascript
{
  answer: {
    content: string,
    answerType: string,
    paragraphs: array,
    sentences: array,
    citationUrl: string
  },
  context: {
    department: string,      // a listed abbrKey or '' — parseContextMessage drops anything else
    departmentUrl: string,   // that department's EN/FR URL from the list, or ''
    searchResults: array,
    similarQuestions: string,   // injected eval block (GenericWithQAGraph)
    qaMatches: array            // matched past Q/A, for ChatViewer
  },
  question: string,
  citationUrl: string,
  historySignature: string,
  chatId: string
}
```

`status` events stream separately throughout the run; the stream is drained to the end
after the result so `persistNode` still completes.

**File:** [`api/chat/chat-graph-run.js`](../../api/chat/chat-graph-run.js)

---

## Optional Node: Short-Circuit Check (`shortCircuit`) — variant graphs only

**Type:** AI-powered (vector similarity + reranking)
**Status:** `generatingAnswer`
**Graphs:** `DefaultWithVectorGraph`, `InstantAndQAGraph`, `DefaultWithLocalModel` —
**not** the production graph. Public-facing name: **instant verified answers**.

**Status of this path:** experimental. In testing it has not been reliable enough to
deploy (risk of serving a near-match's answer to a subtly different question), so the
graphs that use it are held back.

**Purpose:** Detect if a similar question was already answered **perfectly** (runs after
`translate`, BEFORE context derivation)

**Process:**
1. Skip short-circuit if conversation already has prior AI replies
2. Generate embedding for current question
3. Search embeddings database for similar questions **filtered to `expertFeedback.totalScore === 100`** (perfect-score past answers only)
4. Use reranker agent to validate candidates against the current question
5. If a perfect-score candidate passes the reranker's `allPass(checks)` verdict:
   - Persist the interaction immediately, set `shortCircuitPayload` with the existing answer
   - Skip directly to `verifyNode` (bypass context and answer generation)
6. Otherwise: record `shortCircuitDebugPayload` and proceed to `contextNode`

**Why score=100 only:** Short-circuit serves a past answer verbatim with no opportunity for correction. Anything less than a perfect expert score means there is at least one flagged issue in that answer, so it must not be served as-is. The expert-score filter is enforced at the vector retrieval layer (`requestedRating: 100` in `GraphWorkflowHelper.checkSimilarAnswer`).

**Benefits (if deployed):**
- Faster responses (no context derivation or answer generation needed)
- Lower AI costs
- Consistent, high-quality answers to similar questions

**Files:** [`services/SimilarAnswerService.js`](../../services/SimilarAnswerService.js),
[`agents/graphs/workflows/GraphWorkflowHelper.js`](../../agents/graphs/workflows/GraphWorkflowHelper.js)
(`checkSimilarAnswer`)

---

## After the Answer: Evaluation and the Feedback Loop

The graph ends at `persistNode`. Everything below happens **after** the user has their
answer, on a separate track: some of it runs for every interaction, and the part that
matters most — human expert evaluation — happens only for the sampled chats an expert
reviews. This is the loop that supplies [step 6](#6-eval-informed-answering-similarquestions-node).

```
answerNode → verifyNode → persistNode
                              │
                              ├─ Embedding docs created (no feedback metadata yet
                              │    → NOT retrievable by step 6)
                              │
                              ├─ program/action classification (background)
                              │
                              ├─ auto-evaluation → ExpertFeedback(type:'ai') + Eval
                              │      → reporting and dashboards only; never denormalized
                              │        onto embeddings, so it can never be injected
                              │
                              └─ human expert evaluation (sampled, hours-to-weeks later)
                                     ├─ syncForInteraction → feedback metadata on Embedding
                                     └─ addExpertFeedbackEmbedding → live vector index
                                                  │
                                                  ▼
                                    retrievable by step 6 (and by the
                                    short-circuit path) for future questions
```

### Always: post-persistence work inside `persistNode`

`InteractionPersistenceService.persistInteraction` does three things after the documents
are saved:

1. **Program/action classification** — `ProgramActionClassificationService.classifyInteractionInBackground(...)`
   ([`services/InteractionPersistenceService.js:152`](../../services/InteractionPersistenceService.js#L152)),
   fire-and-forget; assigns a program and action (e.g. *IRCC account – sign in*) for
   institution reporting.
2. **Embedding creation** — `EmbeddingService.createEmbedding`
   ([`:163-169`](../../services/InteractionPersistenceService.js#L163)) writes one
   `Embedding` document (`questionsEmbedding`, `answerEmbedding`,
   `questionsAnswerEmbedding`) plus one `SentenceEmbedding` per answer sentence. A failure
   here is logged and swallowed — persistence continues without embeddings.
   **These embeddings are not yet retrievable by step 6.** They carry no expert-feedback
   metadata, and `QuestionAnswerService` drops every hit that has no `expertFeedbackId`.
   They become retrievable only once a human evaluation is attached (below).
3. **Auto-evaluation trigger** — `EvaluationService.evaluateInteraction`
   ([`:172-200`](../../services/InteractionPersistenceService.js#L172)); awaited in
   `Vercel` deployment mode, dispatched to a Piscina worker pool and not awaited in `CDS`
   mode (the default).

### Automatic AI evaluation (`services/evaluation.worker.js`)

- Skips the interaction if it already has an `autoEval` — e.g. one linked from a QA match
  ([`evaluation.worker.js:435-447`](../../services/evaluation.worker.js#L435)).
- Vector-searches similar past interactions **that carry human expert feedback**, matches
  the new answer sentence by sentence against that feedback, and checks the citation.
- On a match it writes a new `ExpertFeedback` with `type: 'ai'`, inheriting the matched
  human scores and explanations, recomputes `totalScore`, saves an `Eval`, and links it as
  `interaction.autoEval`. With no match, a no-match evaluation is recorded instead.
- **AI evaluations never enter the retrieval corpus — this is a deliberate invariant, not
  an implementation detail.** See the callout below.
- Full detail: [Evaluation Service Architecture](./evaluation-service.md).


> ### Invariant: AI evaluations never feed answer generation
>
> Only **human** expert evaluations may feed back into live answers. An `ExpertFeedback`
> written with `type: 'ai'` must never be denormalized onto an embedding or added to the
> vector index, so it can never be injected as an expert-rated example in step 6 and can
> never be served as an instant verified answer.
>
> **Why:** the system would grade its own output and then learn from that grade — errors
> compound with no person in the loop. Every example the model sees must trace back to a
> human judgement.
>
> **What enforces it — one guard, nothing else.** `isAutoEvalFeedback` in
> [`services/EmbeddingMetadataService.js:55-58`](../../services/EmbeddingMetadataService.js#L55)
> makes `syncForInteraction` *clear* metadata instead of writing it
> ([`:220-229`](../../services/EmbeddingMetadataService.js#L220)), and
> `services/evaluation.worker.js` never calls `addExpertFeedbackEmbedding`. Nothing
> downstream re-checks: `QuestionAnswerService`, `SimilarAnswerService` and both vector
> services filter on `expertFeedbackId`, rating and recency — **never** on `feedback.type`.
> Write the metadata and the AI eval becomes retrievable, silently.
>
> **Do not undo it silently.** Never add `syncForInteraction` or
> `addExpertFeedbackEmbedding` to the evaluation worker; never remove the clear-on-`ai`
> branch as dead code. Changing this is a policy decision for the prompt/eval maintainers,
> not a refactor. Recorded as a standing rule in
> [AGENTS.md](../../AGENTS.md#never-let-ai-evaluations-feed-answer-generation).
>
> **Test coverage today:** `services/__tests__/EmbeddingMetadataService.test.js:519`
> ("defensively clears metadata if an ai-typed feedback document is attached") covers the
> metadata guard through `backfillBatch`. Nothing asserts that the evaluation worker makes
> no vector-index call — a regression there would pass CI.

### Human expert evaluation — what actually makes an answer reusable

Not every chat is evaluated; experts review a sample, often well after the conversation
ended. When an evaluation is saved
([`api/feedback/feedback-persist-expert.js`](../../api/feedback/feedback-persist-expert.js)):

1. The `ExpertFeedback` document is saved (with `expertEmail` from the session) and linked
   on the interaction. The expert form leaves `type` unset — only `type: 'ai'` marks an
   auto-eval, so anything else counts as human.
2. `EmbeddingMetadataService.syncForInteraction` denormalizes `expertFeedbackId`,
   `expertFeedbackTotalScore`, `expertFeedbackCreatedAt`, `expertFeedbackNeverStale` and
   the `pageLanguage`/`interactionLanguage` onto the interaction's existing `Embedding`
   document. This is what `useDenormalizedPreFilter` filters on at retrieval time.
3. `VectorService.addExpertFeedbackEmbedding(...)` registers those already-created
   embeddings — questions, questions+answer, and sentence vectors — in the live vector
   index together with the feedback metadata.

Only after step 3 can the Q/A be returned by `matchQuestions` and reach the
`similarQuestions` node. Note the timestamp used downstream is `expertFeedback.createdAt`,
written here at evaluation time — which is why the 365-day recency filter measures the age
of the *judgement*, not of the conversation.

Editing an evaluation
([`api/feedback/feedback-update-expert.js`](../../api/feedback/feedback-update-expert.js))
updates the same `ExpertFeedback` document in place — its author or an admin in the AI Answers
QA group can edit (the rule is
[`api/util/expert-feedback-access.js`](../../api/util/expert-feedback-access.js), sent to the
screen as `canEdit` by `feedback-get-expert`). `expertEmail`, `type` and `createdAt` are kept;
the editor and time go in `lastEditedBy`/`lastEditedAt`. It re-runs step 2, then
`VectorService.updateExpertFeedbackMetadata` updates the entries already registered in step 3
rather than adding new ones. Auto-evals (`type: 'ai'`) can't be edited.

The "never stale" toggle and deleting an evaluation go through the same
`updateExpertFeedbackMetadata` (delete passes no feedback, which drops the interaction's
entries), so the in-memory `IMVectorService` never keeps serving a changed or deleted
evaluation. `DocDBVectorService` reads the `Embedding` metadata directly, so it's a no-op there.

Creating and editing an evaluation accept only the form's rating options. The server works out
`totalScore` and the `feedback` label itself
([`api/util/expert-feedback-scoring.js`](../../api/util/expert-feedback-scoring.js)), ignoring any
values in the request, and 100 is the only score labelled `positive`. Creating never replaces an
existing evaluation: a second save returns 409 `EXPERT_FEEDBACK_ALREADY_EXISTS`.

Each edit that changes something also saves the old values of the changed fields, with the editor,
to [`models/expertFeedbackRevision.js`](../../models/expertFeedbackRevision.js), so it can be undone
by hand. Nothing reads this collection to build answers or search data. It's kept if the evaluation
is deleted and removed with its interaction.

Edit and "never stale" sync through
[`api/util/expert-feedback-sync.js`](../../api/util/expert-feedback-sync.js), which re-reads the
evaluation first. This makes it unlikely, but not impossible, that an edit or delete landing at
the same moment gets overwritten with older values.

Older interactions are brought up to date by the backfill job
([`services/EmbeddingMetadataBackfillJobService.js`](../../services/EmbeddingMetadataBackfillJobService.js),
`EmbeddingMetadataService.backfillBatch`), not by this endpoint.

---

## State Management

### State Flow

```
User Question
    ↓
[init] → Initialize state with chatId, userMessage, lang
    ↓
[validate] → Validate query length
    ↓
[redact] → Detect PI, block question if found
    ↓
[translate] → Add translationData to state
    ↓
[contextNode] → Add context (department, searchResults) to state
    ↓
[similarQuestions] → Add context.similarQuestions + context.qaMatches
    ↓
[answerNode] → Add answer to state
    ↓
[verifyNode] → Set finalCitationUrl and build result
    ↓
[persistNode] → Save and return result
    ↓
END
```

In the short-circuit variant graphs, a `[shortCircuit]` node sits between `[translate]`
and `[contextNode]`: on a match it sets `shortCircuitPayload` and jumps straight to
`[verifyNode]`, skipping context and answer generation.

### State Mutations

Each node can:
- **Read** any field from state
- **Write** specific fields (defined in node implementation)
- **NOT modify** other nodes' outputs (ensures encapsulation)

### State Persistence

- State is **not persisted** between graph executions (stateless)
- Each user question triggers a new graph execution
- Conversation history passed as input, not stored in graph state
- The client holds the history, so the server checks it before any graph runs
  (`validateConversationIntegrity` in `middleware/chat-session.js`). The signature covers
  the question and answer text of every completed turn, and the chat ID. The graph
  receives a history rebuilt from that signed text only: nothing else the client sent
  (context, citations, extra fields, error messages, questions that never got an answer)
  reaches it. A history that does not match its signature is rejected with a 403.
- The signature is created in one place, where a completed turn leaves the server
  (`api/chat/chat-graph-run.js`). A failed turn returns no `historySignature`. Details:
  [conversation integrity](../plans/conversation_integrity_plan.md).
- **Service profile.** `chat-graph-run.js` picks the profile on every turn. The page's
  `?mode=` (sent as `requestedServiceProfile`) only asks: the server grants `canadalogin`
  only when `serviceProfiles.canadalogin.enabled` is on (off by default) and the normalized
  referring URL's host is `login.canada.ca`, `connexion.canada.ca` or
  `auth.login-connexion.canada.ca`. A profile that names a `workflow` runs that graph for
  everyone, admins included: `canadalogin` runs `GenericWithQAGraph`, so it is
  eval-informed: expert-rated examples, but no reused answers. The profile a chat started with is saved on
  `Chat.serviceProfileId` (via the request context, like `rejectedReferrerHost`).
- **Turn cap.** A conversation allows `maxTurns` questions (`config/service-profiles.js`;
  3 for `default`, 10 for `canadalogin`). The cap is there for accuracy: the more turns a conversation runs, the
  less reliably the model follows the system prompt. On the last allowed turn,
  `sendAnswerRequest` adds `<final-turn>true</final-turn>` to the answer request. After
  the signature check, `chat-graph-run.js` refuses a request whose history already holds
  `maxTurns` answered turns with 409 `turn_limit_reached`, before any AI call. Each
  `result` event carries `maxTurns`, and the client stops once it has that many answers,
  so users never see the 409. The client keeps no copy of the cap. This caps
  the history in any one request, not the requests per chat: a client can resend an older
  signed history or start a new chat.

---

## Monitoring & Observability

### Status Events

Emitted via SSE to client:

```javascript
{
  status: 'moderatingQuestion',    // Initial validation
  status: 'buildingContext',       // Context derivation
  status: 'generatingAnswer',      // Answer generation
  status: 'verifyingCitation',     // URL validation
  status: 'complete'               // Done (or 'needClarification' for clarifying questions)
}
```

### Logging

- **Server Logging**: `ServerLoggingService` logs to DocumentDB
- **Client Logging**: Error tracking and analytics
- **Tool Tracking**: `ToolTrackingHandler` logs all tool calls

### Metrics

Tracked per interaction:
- Total response time
- Time per node
- AI model used
- Input/output tokens
- Tool invocations
- Confidence rating
- Similar-questions hits injected (`qaMatches`)
- Short-circuit hit/miss (variant graphs only)

### Blocked-query counter (safety/security)

Queries blocked by the guardrails (`validate` and `redact` nodes, plus the
post-translation guard) throw before `persistNode` and are **never persisted** —
the question text is intentionally discarded. To still track guardrail volume, a
**text-free** counter records one increment per blocked query, classified to a
single primary bucket:

- `tooShort`, `threat`, `manipulation` (incl. obfuscated `zxx` input),
  `profanity`, `piStage1` (programmatic PI), `piStage2` (AI PI detection),
  `azureGuardrail`, `unsupportedLanguage` (`und`).

The block type is tagged on the thrown error (`blockType` on
`ShortQueryValidation` / `RedactionError`) from [`agents/graphs/guardrails/`](../../agents/graphs/guardrails/), and the
single catch block in [`api/chat/chat-graph-run.js`](../../api/chat/chat-graph-run.js)
fires a fire-and-forget `BlockedQueryService.record()`. Counts are day-bucketed
by `{ date, type, lang, userType }` in the `BlockedQueryCounter` collection
(no question text), surfaced via [`api/metrics/metrics-blocked.js`](../../api/metrics/metrics-blocked.js)
in the Safety section of the executive and technical dashboards. Blocks happen
before the department is known, so the table is global (hidden when a department
filter is applied).

**Files:** [`agents/graphs/guardrails/`](../../agents/graphs/guardrails/),
[`services/BlockedQueryService.js`](../../services/BlockedQueryService.js),
[`models/blockedQueryCounter.js`](../../models/blockedQueryCounter.js)

---

## Related Documentation

### Core Documentation
- **[System Prompts](../agents-prompts/system-prompt-documentation.md)**: Complete AI agent prompts for all steps
- **[Using Evals for Answers](./using-evals-for-answers.md)**: How expert evaluations feed back into live answers (eval-informed answering and instant verified answers)
- **[Evaluation Service Architecture](./evaluation-service.md)**: The auto-evaluation worker, its trigger modes and scoring flow
- **[SYSTEM_CARD.md](../../SYSTEM_CARD.md)**: System card with safety measures and evaluation framework

### API Documentation
- See `docs/api/` for API endpoint documentation (when available)

### How-To Guides
- See `docs/how-to/` for developer guides (when available)

---

## Troubleshooting

### Common Issues

**1. Graph execution hangs**
- Check for infinite loops in conditional edges
- Verify all nodes return updated state
- Check for missing edge definitions

**2. State not persisting between nodes**
- Ensure node returns complete state object
- Check the field is declared in `agents/graphs/graphState.js`: undeclared keys are dropped silently
- Verify field names match

**3. AI service timeouts**
- Increase timeout in agent configuration
- Check network connectivity
- Verify API keys are valid

**4. No similar questions injected**
- Confirm the workflow in use is `GenericWithQAGraph` (`workflow.default` setting)
- Check the embedding service is running and the vector index has embeddings
- Compare `preThresholdRecords` and `matchedRecords` in the `node:similarQuestions output`
  event — candidates present but unmatched means the `0.75` similarity floor or the
  365-day expert-feedback recency filter dropped them

---

## Summary

The LangGraph-based architecture provides:

✅ **Reliability**: Deterministic execution with clear error handling
✅ **Observability**: Complete state tracking and logging
✅ **Performance**: Prompt caching (plus short-circuit reuse in the experimental variants)
✅ **Maintainability**: Clear node boundaries, easy to extend
✅ **Scalability**: Stateless execution, horizontal scaling ready
✅ **Auditability**: Complete execution history for compliance

For questions or contributions, see the main [README.md](../../README.md).
