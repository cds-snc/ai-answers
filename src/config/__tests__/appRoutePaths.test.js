import { describe, expect, it } from 'vitest';
import {
  PUBLIC_AUTH_ALWAYS_EXEMPT_PATHS,
  PUBLIC_HOME_ROUTE_PATHS,
  getPublicAuthExemptPaths,
  isPublicAuthExemptPath,
} from '../appRoutePaths.js';

describe('appRoutePaths', () => {
  it('treats the home routes as public when chat does not require auth', () => {
    const publicPaths = getPublicAuthExemptPaths(false);

    expect(publicPaths.has('/')).toBe(true);
    expect(publicPaths.has('/en')).toBe(true);
    expect(publicPaths.has('/fr')).toBe(true);

    for (const path of PUBLIC_HOME_ROUTE_PATHS) {
      expect(publicPaths.has(path)).toBe(true);
    }
  });

  it('keeps the always-exempt auth and about routes public even when chat requires auth', () => {
    const protectedPaths = getPublicAuthExemptPaths(true);

    for (const path of PUBLIC_HOME_ROUTE_PATHS) {
      expect(protectedPaths.has(path)).toBe(false);
    }

    for (const path of PUBLIC_AUTH_ALWAYS_EXEMPT_PATHS) {
      expect(protectedPaths.has(path)).toBe(true);
    }
  });

  it('normalizes trailing slashes when checking exempt paths', () => {
    expect(isPublicAuthExemptPath('/en/')).toBe(true);
    expect(isPublicAuthExemptPath('/fr/')).toBe(true);
    expect(isPublicAuthExemptPath('/en/signin/')).toBe(true);
    expect(isPublicAuthExemptPath('/fr/deconnexion/')).toBe(true);
  });

  // Opened from the sign-up email, possibly in a browser that is signed in.
  // A session check there would send the person to sign-in mid-form.
  it('keeps the sign-up "choose your password" page public in both languages', () => {
    expect(isPublicAuthExemptPath('/en/register-complete', true)).toBe(true);
    expect(isPublicAuthExemptPath('/fr/finaliser-inscription', true)).toBe(true);
  });

  it('treats the home routes as protected when chat requires auth', () => {
    expect(isPublicAuthExemptPath('/', true)).toBe(false);
    expect(isPublicAuthExemptPath('/en', true)).toBe(false);
    expect(isPublicAuthExemptPath('/fr', true)).toBe(false);
  });

  it('keeps always-exempt routes public regardless of the auth requirement', () => {
    expect(isPublicAuthExemptPath('/en/signin', false)).toBe(true);
    expect(isPublicAuthExemptPath('/en/signin', true)).toBe(true);
    expect(isPublicAuthExemptPath('/fr/a-propos', false)).toBe(true);
    expect(isPublicAuthExemptPath('/fr/a-propos', true)).toBe(true);
  });
});
