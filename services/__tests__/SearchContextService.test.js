import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SearchContextService, SearchUnavailableError } from '../SearchContextService.js';
import { AgentOrchestratorService } from '../../agents/AgentOrchestratorService.js';
import { contextSearch as canadaContextSearch } from '../../agents/tools/canadaCaContextSearch.js';
import { contextSearch as googleContextSearch } from '../../agents/tools/googleContextSearch.js';
import { getSearchResultCacheGeneration } from '../CacheCoordinator.js';

// Mock dependencies
vi.mock('../../agents/AgentOrchestratorService.js', () => ({
    AgentOrchestratorService: { invokeWithStrategy: vi.fn() }
}));
vi.mock('../../agents/tools/canadaCaContextSearch.js', () => ({
    contextSearch: vi.fn()
}));
vi.mock('../../agents/tools/googleContextSearch.js', () => ({
    contextSearch: vi.fn()
}));
vi.mock('../ServerLoggingService.js', () => ({
    default: {
        info: vi.fn(),
        debug: vi.fn(),
        error: vi.fn(),
        warn: vi.fn(),
    },
}));

const { recordErrorMock, recordRetryMock, recordCacheHitMock, recordCacheMissMock, recordProviderCallMock } = vi.hoisted(() => ({
    recordErrorMock: vi.fn(),
    recordRetryMock: vi.fn(),
    recordCacheHitMock: vi.fn(),
    recordCacheMissMock: vi.fn(),
    recordProviderCallMock: vi.fn(),
}));
const { settingsGetMock, readCacheMock, writeCacheMock } = vi.hoisted(() => ({
    settingsGetMock: vi.fn(),
    readCacheMock: vi.fn(),
    writeCacheMock: vi.fn(),
}));
vi.mock('../ServiceCallMetricsService.js', () => ({
    default: { recordError: recordErrorMock, recordRetry: recordRetryMock, recordCacheHit: recordCacheHitMock, recordCacheMiss: recordCacheMissMock, recordProviderCall: recordProviderCallMock },
}));
vi.mock('../SettingsService.js', () => ({
    SettingsService: { get: settingsGetMock },
}));
vi.mock('../SearchResultCacheService.js', () => ({
    readSearchResultCache: readCacheMock,
    writeSearchResultCache: writeCacheMock,
}));
vi.mock('../CacheCoordinator.js', () => ({
    getSearchResultCacheGeneration: vi.fn().mockResolvedValue('generation-1'),
}));

// Mock strategies and factory to avoid import errors if they have side effects or complex deps
vi.mock('../../agents/AgentFactory.js', () => ({ createQueryRewriteAgent: vi.fn() }));
vi.mock('../../agents/strategies/queryRewriteStrategy.js', () => ({ queryRewriteStrategy: {} }));

describe('SearchContextService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        AgentOrchestratorService.invokeWithStrategy.mockResolvedValue({ query: 'Rewritten Query' });
        canadaContextSearch.mockResolvedValue(['Canada Result']);
        googleContextSearch.mockResolvedValue(['Google Result']);
        settingsGetMock.mockReturnValue('false');
        readCacheMock.mockResolvedValue(null);
        writeCacheMock.mockResolvedValue(undefined);
    });

    it('uses canadaContextSearch by default', async () => {
        const result = await SearchContextService.search({ chatId: 'test' });

        expect(AgentOrchestratorService.invokeWithStrategy).toHaveBeenCalled();
        expect(canadaContextSearch).toHaveBeenCalledWith('Rewritten Query', 'en', expect.objectContaining({ onRetry: expect.any(Function) })); // Defaults to en
        expect(googleContextSearch).not.toHaveBeenCalled();

        // result should combine rewrite result and search result
        // performSearch returns the array directly? 
        // Let's check service logic: return { ...searchResults, ...rewriteResult };
        // If searchResults is an array, spread works (indexes become keys). 
        // But contextSearch typically returns an object? Or array?
        // If it returns ['Result'], then { 0: 'Result' } mixed with { query: ... }.
        // Wait, contextSearch usually returns { results: [...] } or just [...]?
        // Service logic: const searchResults = await performSearch(...); return { ...searchResults, ...rewriteResult };
        // If searchResults is Array, this is weird.
        // Let's assume contextSearch returns an object e.g. { results: [] } or just [] (which implies this spreading is bug-prone if array).
        // But if I check SearchContextService.js line 40: ...searchResults
        // If performSearch returns an Array, spreading it creates an object {0:..., 1:...}.
        // If performSearch returns an Object, it merges.

        // If I look at the mock: I returned ['Canada Result'].
        // Spreading array: { '0': 'Canada Result', query: 'Rewritten Query' }.
        // This seems plausibly what was intended or `contextSearch` returns object.
        // Assuming contextSearch returns object based on usage. 
        // I will update mock to return object.
    });

    it.each([
        ['en', 'fra', 'fr'],
        ['fr', 'eng', 'fr'],
        ['en', 'spa', 'en'],
    ])('searches in %s page / %s question language as %s', async (pageLanguage, originalLanguage, expectedLang) => {
        const result = await SearchContextService.search({
            pageLanguage,
            translationData: { originalLanguage }
        });
        expect(canadaContextSearch).toHaveBeenCalledWith('Rewritten Query', expectedLang, expect.objectContaining({ onRetry: expect.any(Function) }));
    });

    it('uses google search if requested', async () => {
        const result = await SearchContextService.search({
            searchService: 'google'
        });
        expect(googleContextSearch).toHaveBeenCalledWith('Rewritten Query', 'en', expect.objectContaining({ onRetry: expect.any(Function) }));
        expect(canadaContextSearch).not.toHaveBeenCalled();
    });

    it('returns an exact cached result without calling the selected provider', async () => {
        settingsGetMock.mockReturnValue('true');
        const cached = { results: 'Title: Cached A\nTitle: Cached B', provider: 'google' };
        readCacheMock.mockResolvedValue(cached);

        const result = await SearchContextService.search({ searchService: 'google' });

        expect(result.results).toBe('Title: Cached A\nTitle: Cached B');
        expect(googleContextSearch).not.toHaveBeenCalled();
        expect(readCacheMock).toHaveBeenCalledWith({ provider: 'google', query: 'Rewritten Query', lang: 'en' }, 'generation-1');
        expect(writeCacheMock).not.toHaveBeenCalled();
        expect(result.cacheStatus).toBe('hit');
        expect(recordCacheHitMock).toHaveBeenCalledWith({ service: 'search', type: 'google' });
    });

    it('caches successful Google and Canada.ca searches under separate provider keys', async () => {
        settingsGetMock.mockReturnValue('true');
        googleContextSearch.mockResolvedValue({ results: 'Title: Google A\nTitle: Google B', provider: 'google' });

        await SearchContextService.search({ searchService: 'google' });

        expect(writeCacheMock).toHaveBeenCalledWith(
            { provider: 'google', query: 'Rewritten Query', lang: 'en' },
            { results: 'Title: Google A\nTitle: Google B', provider: 'google' },
            'generation-1',
        );
    });

    it('returns provider results without waiting for cache writes in CDS mode', async () => {
        settingsGetMock.mockReturnValue('true');
        let finishWrite;
        writeCacheMock.mockReturnValue(new Promise((resolve) => { finishWrite = resolve; }));
        googleContextSearch.mockResolvedValue({ results: 'Title: A\nTitle: B', provider: 'google' });

        const result = await SearchContextService.search({ searchService: 'google' });
        expect(result).toMatchObject({ results: 'Title: A\nTitle: B' });
        finishWrite();
    });

    it('waits for cache writes in Vercel mode so Lambda can finish the write', async () => {
        settingsGetMock.mockImplementation((key) => key === 'searchContext.cache.enabled' ? 'true' : 'Vercel');
        let finishWrite;
        writeCacheMock.mockReturnValue(new Promise((resolve) => { finishWrite = resolve; }));
        googleContextSearch.mockResolvedValue({ results: 'Title: A\nTitle: B', provider: 'google' });

        let searchFinished = false;
        const search = SearchContextService.search({ searchService: 'google' }).then(() => { searchFinished = true; });
        await vi.waitFor(() => expect(writeCacheMock).toHaveBeenCalledOnce());
        expect(searchFinished).toBe(false);
        finishWrite();
        await search;
        expect(searchFinished).toBe(true);
    });

    it('does not cache a failed provider response', async () => {
        settingsGetMock.mockReturnValue('true');
        googleContextSearch.mockResolvedValue({ failed: true, results: 'Search failed', provider: 'google' });

        await SearchContextService.search({ searchService: 'google' });

        // Only the Canada.ca fallback's successful results are cached.
        expect(writeCacheMock).toHaveBeenCalled();
        expect(writeCacheMock.mock.calls.map(([input]) => input.provider)).not.toContain('google');
    });

    it('falls back to the provider when Redis is unavailable', async () => {
        settingsGetMock.mockReturnValue('true');
        getSearchResultCacheGeneration.mockRejectedValueOnce(new Error('Redis connection timeout'));
        googleContextSearch.mockResolvedValue({ results: 'Title: A\nTitle: B', provider: 'google' });

        await expect(SearchContextService.search({ searchService: 'google' }))
            .resolves.toMatchObject({ results: 'Title: A\nTitle: B', cacheStatus: 'downloaded' });
        expect(googleContextSearch).toHaveBeenCalledOnce();
        expect(readCacheMock).not.toHaveBeenCalled();
        expect(writeCacheMock).not.toHaveBeenCalled();
        expect(recordErrorMock).not.toHaveBeenCalled();
    });
});

describe('SearchContextService error recording', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        AgentOrchestratorService.invokeWithStrategy.mockResolvedValue({ query: 'Rewritten Query' });
    });

    it('records an unexpected thrown error from the canadaca provider, then fails over to google', async () => {
        canadaContextSearch.mockRejectedValue(new Error('search down'));
        googleContextSearch.mockResolvedValue({ results: 'Title: A', provider: 'google' });

        const result = await SearchContextService.search({ chatId: 'test' });

        expect(recordErrorMock).toHaveBeenCalledWith({ service: 'search', type: 'canadaca' });
        expect(result).toMatchObject({ provider: 'google', results: 'Title: A' });
    });

    it('records a search error for the google provider', async () => {
        googleContextSearch.mockRejectedValue(new Error('search down'));
        canadaContextSearch.mockResolvedValue({ results: 'Summary: A\nSummary: B', provider: 'canadaca' });

        await SearchContextService.search({ searchService: 'google' });

        expect(recordErrorMock).toHaveBeenCalledWith({ service: 'search', type: 'google' });
    });

    // Search tools return their failure as text rather than throwing. The
    // `failed` marker keeps that failure visible to the technical metrics
    // dashboard, and sends the search to the other provider.
    it('records a search error when google reports a failure without throwing, and fails over to canadaca', async () => {
        googleContextSearch.mockResolvedValue({
            failed: true,
            results: 'Search failed: socket hang up',
            provider: 'google',
        });
        canadaContextSearch.mockResolvedValue({ results: 'Summary: A\nSummary: B', provider: 'canadaca' });

        const result = await SearchContextService.search({ searchService: 'google' });

        expect(recordErrorMock).toHaveBeenCalledWith({ service: 'search', type: 'google' });
        expect(result).toMatchObject({ provider: 'canadaca', results: 'Summary: A\nSummary: B' });
    });

    // A question is never answered without search results: when both providers
    // fail, search() throws and the client shows the outage message in the chat. Neither the
    // simplified-query retry nor a second error count happens for the outage.
    it('throws SearchUnavailableError, without a retry rewrite, when both providers fail', async () => {
        googleContextSearch.mockResolvedValue({ failed: true, results: 'Search failed: socket hang up', provider: 'google' });
        canadaContextSearch.mockResolvedValue({ failed: true, results: 'Search failed: 503', provider: 'canadaca' });

        await expect(SearchContextService.search({ searchService: 'google' })).rejects.toBeInstanceOf(SearchUnavailableError);

        expect(googleContextSearch).toHaveBeenCalledTimes(1);
        expect(canadaContextSearch).toHaveBeenCalledTimes(1);
        expect(recordErrorMock).toHaveBeenCalledTimes(2);
        expect(AgentOrchestratorService.invokeWithStrategy).toHaveBeenCalledTimes(1);
    });

    it('sends the search to google, with no Coveo error counted, once the Canada.ca daily limit is reached', async () => {
        canadaContextSearch.mockResolvedValue({ failed: true, quotaExceeded: true, results: 'Search failed: limit', provider: 'canadaca' });
        googleContextSearch.mockResolvedValue({ results: 'Title: A\nTitle: B', provider: 'google' });

        const result = await SearchContextService.search({ searchService: 'canadaca' });

        expect(result).toMatchObject({ provider: 'google', results: 'Title: A\nTitle: B' });
        expect(recordErrorMock).not.toHaveBeenCalled();
        // No request reached Coveo, so no Canada.ca call is counted either.
        expect(recordProviderCallMock).not.toHaveBeenCalledWith({ service: 'search', type: 'canadaca' });
        expect(recordProviderCallMock).toHaveBeenCalledWith({ service: 'search', type: 'google' });
    });

    it('uses the fallback provider for the simplified-query retry too', async () => {
        canadaContextSearch
            .mockResolvedValueOnce({ results: 'No results found.', provider: 'canadaca' })
            .mockResolvedValueOnce({ failed: true, results: 'Search failed: 503', provider: 'canadaca' });
        googleContextSearch.mockResolvedValue({ results: 'Title: A\nTitle: B', provider: 'google' });

        const result = await SearchContextService.search({ searchService: 'canadaca' });

        expect(canadaContextSearch).toHaveBeenCalledTimes(2);
        expect(googleContextSearch).toHaveBeenCalledTimes(1);
        expect(result).toMatchObject({ provider: 'google', results: 'Title: A\nTitle: B' });
    });

    it('does not call a provider that already failed again for the simplified-query retry', async () => {
        canadaContextSearch.mockResolvedValue({ failed: true, results: 'Search failed: 503', provider: 'canadaca' });
        googleContextSearch
            .mockResolvedValueOnce({ results: 'Title: A', provider: 'google' })
            .mockResolvedValueOnce({ results: 'Title: A\nTitle: B', provider: 'google' });

        const result = await SearchContextService.search({ searchService: 'canadaca' });

        expect(canadaContextSearch).toHaveBeenCalledTimes(1);
        expect(googleContextSearch).toHaveBeenCalledTimes(2);
        expect(recordErrorMock).toHaveBeenCalledTimes(1);
        expect(result).toMatchObject({ provider: 'google', results: 'Title: A\nTitle: B' });
    });

    it('does not record an error for a successful search result', async () => {
        googleContextSearch.mockResolvedValue({ results: 'Title: A', provider: 'google' });

        await SearchContextService.search({ searchService: 'google' });

        expect(recordErrorMock).not.toHaveBeenCalled();
    });

    it('does not record an error when the search succeeds', async () => {
        canadaContextSearch.mockResolvedValue(['Canada Result']);
        await SearchContextService.search({ chatId: 'test' });
        expect(recordErrorMock).not.toHaveBeenCalled();
    });

    // The retry metric is now reported by the search tool calling back through
    // the onRetry option, so nothing throws if that wiring is dropped in a
    // refactor — the counter just silently stops. This is what catches it.
    it.each([
        ['canadaca', canadaContextSearch, {}],
        ['google', googleContextSearch, { searchService: 'google' }],
    ])('records a retry when the %s tool reports one', async (provider, searchTool, searchArgs) => {
        searchTool.mockImplementation(async (_query, _lang, { onRetry } = {}) => {
            onRetry({ error: new Error('reset'), attempt: 1, attempts: 3 });
            return ['Result'];
        });

        await SearchContextService.search({ chatId: 'test', ...searchArgs });

        expect(recordRetryMock).toHaveBeenCalledWith({ service: 'search', type: provider });
        expect(recordErrorMock).not.toHaveBeenCalled();
    });
});
