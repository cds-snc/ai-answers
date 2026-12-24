// Service profiles: one plain config object per service built on AI Answers.
// The server picks a chat's profile; graph nodes read its fields and never
// check the profile id. See docs/plans/canadalogin-assistant.md §1a.
//
// `default` is regular AI Answers and must reproduce today's behaviour exactly.

import { parseHttpUrl } from '../api/util/parseHttpUrl.js';

export const DEFAULT_SERVICE_PROFILE_ID = 'default';
export const CANADALOGIN_SERVICE_PROFILE_ID = 'canadalogin';

const SERVICE_PROFILES = {
  [DEFAULT_SERVICE_PROFILE_ID]: {
    id: DEFAULT_SERVICE_PROFILE_ID,
    // Sent to the client with each answer (chat-graph-run.js); the client
    // has no copy of it.
    maxTurns: 3,
    // null: the workflow.default setting (or an admin's choice) picks the graph.
    workflow: null,
  },
  [CANADALOGIN_SERVICE_PROFILE_ID]: {
    id: CANADALOGIN_SERVICE_PROFILE_ID,
    maxTurns: 10,
    // Eval-informed: expert-rated past answers are shown to the model as
    // examples, but never served as the answer. Named here rather than left to
    // workflow.default, so a change to that setting can't switch it.
    workflow: 'GenericWithQAGraph',
    // The server grants this profile only when the setting is on and the
    // referring host is one of these (exact match). The sign-up flow is the
    // same for every portal, so the host can't tell portals apart. The French
    // help pages are on connexion.canada.ca (login.canada.ca/fr/ redirects there).
    enabledSetting: 'serviceProfiles.canadalogin.enabled',
    entryHosts: ['login.canada.ca', 'connexion.canada.ca', 'auth.login-connexion.canada.ca'],
  },
};

// Fail fast: an unknown or missing id is a bug, never a silent fallback to
// `default`.
export function getServiceProfile(id) {
  if (!Object.hasOwn(SERVICE_PROFILES, id)) {
    throw new Error(`Unknown service profile: ${String(id)}`);
  }
  return SERVICE_PROFILES[id];
}

/**
 * The profile a chat request gets. `requested` (the page's ?mode=) only asks:
 * any value that isn't a profile with an entry check that passes gets
 * `default`. This is client input, so an unknown value is not an error.
 *
 * Runs on every turn; nothing is looked up from earlier turns. A client that
 * changes what it sends mid-chat gets nothing a new chat wouldn't give it.
 *
 * @param {object} args
 * @param {unknown} args.requested the client's requested profile id
 * @param {string} args.referringUrl the referring URL already normalized by
 *   classifyReferringUrl ('' when absent or dropped)
 * @param {(key: string) => boolean} args.isSettingOn
 * @returns {string} a profile id
 */
export function resolveServiceProfileId({ requested, referringUrl, isSettingOn }) {
  if (typeof requested !== 'string' || requested === DEFAULT_SERVICE_PROFILE_ID
    || !Object.hasOwn(SERVICE_PROFILES, requested)) {
    return DEFAULT_SERVICE_PROFILE_ID;
  }
  const profile = SERVICE_PROFILES[requested];
  if (!profile.enabledSetting || !isSettingOn(profile.enabledSetting)) {
    return DEFAULT_SERVICE_PROFILE_ID;
  }
  const host = parseHttpUrl(referringUrl)?.hostname;
  return host && profile.entryHosts.includes(host) ? profile.id : DEFAULT_SERVICE_PROFILE_ID;
}
