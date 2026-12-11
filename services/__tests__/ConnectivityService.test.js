import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SettingsService } from '../SettingsService.js';
import { testAzureOpenAI, testCanadaCaSearch, testDocumentDB, testGoogleSearch, testSearchProviders } from '../ConnectivityService.js';

const { tryConsumeMock, googleListMock } = vi.hoisted(() => ({ tryConsumeMock: vi.fn(), googleListMock: vi.fn() }));
vi.mock('googleapis', () => ({
  google: { customsearch: () => ({ cse: { list: googleListMock } }) },
}));
vi.mock('../CoveoQuotaService.js', () => ({
  __esModule: true,
  default: { tryConsume: tryConsumeMock },
}));

let originalCache = {};

beforeEach(() => {
  originalCache = { ...SettingsService.cache };
});

afterEach(() => {
  SettingsService.cache = { ...originalCache };
});

describe('ConnectivityService simulation controls', () => {
  it('simulates a database connection failure when enabled', async () => {
    SettingsService.cache['connectivity.simulation.database'] = 'true';

    const result = await testDocumentDB();

    expect(result).toMatchObject({
      service: 'DocumentDB',
      status: 'error',
      statusCode: 503,
      message: 'Simulated connection failure',
      details: { simulated: true },
    });
  });

  it('simulates a search connection failure when enabled', async () => {
    SettingsService.cache['connectivity.simulation.search'] = 'true';

    const result = await testGoogleSearch();

    expect(result).toMatchObject({
      service: 'Google search',
      status: 'error',
      statusCode: 503,
      message: 'Simulated connection failure',
      details: { simulated: true },
    });
  });

  it('simulates a Canada.ca search connection failure when enabled', async () => {
    SettingsService.cache['connectivity.simulation.search'] = 'true';

    const result = await testCanadaCaSearch();

    expect(result).toMatchObject({
      service: 'Canada.ca search',
      status: 'error',
      statusCode: 503,
      message: 'Simulated connection failure',
      details: { simulated: true },
    });
  });

  it('simulates an llm connection failure when enabled', async () => {
    SettingsService.cache['connectivity.simulation.llm'] = 'true';

    const result = await testAzureOpenAI();

    expect(result).toMatchObject({
      service: 'Azure OpenAI',
      status: 'error',
      statusCode: 503,
      message: 'Simulated connection failure',
      details: { simulated: true },
    });
  });
});

describe('Canada.ca search connectivity probe', () => {
  beforeEach(() => {
    SettingsService.cache['connectivity.simulation.search'] = 'false';
    vi.stubEnv('CANADA_CA_SEARCH_URI', 'https://search.test/api');
    vi.stubEnv('CANADA_CA_SEARCH_API_KEY', 'test-api-key');
    vi.stubEnv('USER_AGENT', 'test-agent');
    vi.spyOn(AbortSignal, 'timeout').mockImplementation(() => new AbortController().signal);
    tryConsumeMock.mockReset().mockResolvedValue(true);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('sends the current Coveo request and reports a successful response', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ results: [{}, {}] }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const result = await testCanadaCaSearch();

    expect(result).toMatchObject({
      service: 'Canada.ca search',
      status: 'connected',
      configured: true,
      details: { resultCount: 2, endpoint: 'https://search.test/api' },
    });
    expect(fetchMock).toHaveBeenCalledWith('https://search.test/api', expect.objectContaining({
      method: 'POST',
      signal: expect.any(AbortSignal),
      headers: {
        Authorization: 'Bearer test-api-key',
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': 'test-agent',
      },
    }));
    expect(AbortSignal.timeout).toHaveBeenCalledWith(10000);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      q: '@language=English passport',
      locale: 'en-CA',
      forwardLanguageToCoveoIndex: true,
    });
  });

  it('reports an HTTP failure without exposing the response body', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
      statusText: 'Service Unavailable',
      text: async () => 'secret response details',
    });
    vi.stubGlobal('fetch', fetchMock);

    const result = await testCanadaCaSearch();

    expect(result).toMatchObject({
      service: 'Canada.ca search',
      status: 'error',
      configured: true,
      message: 'HTTP 503: Service Unavailable',
    });
    expect(result.message).not.toContain('secret response details');
  });

  it('reports malformed JSON as a probe failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => 'not-json',
    }));

    const result = await testCanadaCaSearch();

    expect(result).toMatchObject({
      service: 'Canada.ca search',
      status: 'error',
      configured: true,
    });
  });

  it('skips the probe with a warning, not an error, once the daily limit is reached (#2026)', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    tryConsumeMock.mockResolvedValue(false);

    const result = await testCanadaCaSearch();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(result).toMatchObject({ service: 'Canada.ca search', status: 'warning', configured: true });
  });
});

describe('health monitor search probe', () => {
  const coveoOk = { ok: true, status: 200, text: async () => '{"results":[]}' };
  const coveoDown = { ok: false, status: 503, statusText: 'Service Unavailable', text: async () => '' };

  beforeEach(() => {
    SettingsService.cache['connectivity.simulation.search'] = 'false';
    vi.stubEnv('CANADA_CA_SEARCH_URI', 'https://search.test/api');
    vi.stubEnv('CANADA_CA_SEARCH_API_KEY', 'test-api-key');
    vi.stubEnv('GOOGLE_API_KEY', 'google-key');
    vi.stubEnv('GOOGLE_SEARCH_ENGINE_ID', 'engine-id');
    tryConsumeMock.mockReset().mockResolvedValue(true);
    googleListMock.mockReset().mockResolvedValue({ data: { items: [] } });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  const googleNotConfigured = () => {
    vi.stubEnv('GOOGLE_API_KEY', '');
    vi.stubEnv('GOOGLE_SEARCH_ENGINE_ID', '');
  };

  it('reports search connected while Canada.ca is down but Google works, so auto-disable does not fire', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(coveoDown));

    const result = await testSearchProviders();

    expect(result).toMatchObject({ service: 'Google search', status: 'connected' });
  });

  it('reports search connected while Google is down but Canada.ca works', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(coveoOk));
    googleListMock.mockRejectedValue(new Error('403 forbidden'));

    const result = await testSearchProviders();

    expect(result).toMatchObject({ service: 'Canada.ca search', status: 'connected' });
  });

  it('reports an error when every configured provider is down', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(coveoDown));
    googleListMock.mockRejectedValue(new Error('403 forbidden'));

    expect((await testSearchProviders()).status).toBe('error');
  });

  it('leaves out a provider that is not configured (Google after January 1)', async () => {
    googleNotConfigured();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(coveoDown));

    expect(await testSearchProviders()).toMatchObject({ service: 'Canada.ca search', status: 'error' });
  });

  it('does not report an error while the only configured provider is at its daily limit', async () => {
    googleNotConfigured();
    vi.stubGlobal('fetch', vi.fn());
    tryConsumeMock.mockResolvedValue(false);

    expect((await testSearchProviders()).status).toBe('warning');
  });
});
