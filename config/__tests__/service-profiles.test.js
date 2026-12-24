import { describe, it, expect, vi } from 'vitest';
import { DEFAULT_SERVICE_PROFILE_ID, getServiceProfile, resolveServiceProfileId } from '../service-profiles.js';
import { WORKFLOW_VALUES } from '../../src/config/workflows.js';

describe('service profiles', () => {
  it('has a default profile that matches regular AI Answers', () => {
    const profile = getServiceProfile(DEFAULT_SERVICE_PROFILE_ID);

    expect(profile.id).toBe('default');
    expect(profile.maxTurns).toBe(3);
  });

  it.each([
    ['an unknown id', 'not-a-profile'],
    ['undefined', undefined],
    ['an empty string', ''],
    ['an inherited object key', 'toString'],
  ])('throws for %s instead of falling back to default', (_label, id) => {
    expect(() => getServiceProfile(id)).toThrow(/service profile/i);
  });
});

describe('resolveServiceProfileId', () => {
  const settingOn = () => true;
  const resolve = (requested, referringUrl, isSettingOn = settingOn) =>
    resolveServiceProfileId({ requested, referringUrl, isSettingOn });

  it.each([
    'https://login.canada.ca/en/users/get-started/',
    'https://connexion.canada.ca/fr/',
    'https://auth.login-connexion.canada.ca/',
  ])('grants canadalogin when asked for from an entry host (%s)', (url) => {
    expect(resolve('canadalogin', url)).toBe('canadalogin');
  });

  it('gives default when the setting is off', () => {
    const isSettingOn = vi.fn(() => false);
    expect(resolve('canadalogin', 'https://login.canada.ca/', isSettingOn)).toBe('default');
    expect(isSettingOn).toHaveBeenCalledWith('serviceProfiles.canadalogin.enabled');
  });

  it.each([
    ['no referring URL', ''],
    ['another GC host', 'https://www.canada.ca/en.html'],
    ['a look-alike host', 'https://login.canada.ca.evil.example/'],
    ['a subdomain of an entry host', 'https://x.login.canada.ca/'],
    ['the entry host in the path only', 'https://evil.example/login.canada.ca'],
  ])('gives default with %s', (_label, url) => {
    expect(resolve('canadalogin', url)).toBe('default');
  });

  it.each([
    ['nothing', undefined],
    ['default', 'default'],
    ['an unknown profile', 'not-a-profile'],
    ['an inherited object key', 'toString'],
    ['a non-string', ['canadalogin']],
  ])('gives default when the client asks for %s, without throwing', (_label, requested) => {
    expect(resolve(requested, 'https://login.canada.ca/')).toBe('default');
  });

  it('runs every profile with a workflow that exists', () => {
    expect(WORKFLOW_VALUES).toContain(getServiceProfile('canadalogin').workflow);
    expect(getServiceProfile('default').workflow).toBeNull();
  });
});
