// The only input fields a graph receives from chat-graph-run. LangGraph copies
// every input key into graph state, so passing the request body through would
// let a client set fields the graph computes itself (answer, context,
// shortCircuitPayload, ...) and skip steps or supply its own answer. Add a
// field here only when the graph genuinely needs it from the request. Each one
// also needs a channel in graphState.js.
export const GRAPH_INPUT_FIELDS = [
  'chatId',
  'userMessage',
  'userMessageId',
  'conversationHistory',
  'lang',
  'department',
  'referringUrl',
  'selectedAI',
  'translationF',
  'searchProvider',
  'overrideUserId',
  // Set by the server, never taken from the client.
  'serviceProfileId',
];

export function buildGraphInput(input) {
  return Object.fromEntries(
    GRAPH_INPUT_FIELDS.filter((key) => Object.hasOwn(input, key)).map((key) => [key, input[key]])
  );
}
