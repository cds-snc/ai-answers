import { contextSearch as canadaContextSearch } from '../agents/tools/canadaCaContextSearch.js';
import { contextSearch as googleContextSearch } from '../agents/tools/googleContextSearch.js';
import ServerLoggingService from './ServerLoggingService.js';
import ServiceCallMetricsService from './ServiceCallMetricsService.js';
import { AgentOrchestratorService } from '../agents/AgentOrchestratorService.js';
import { createQueryRewriteAgent } from '../agents/AgentFactory.js';
import { queryRewriteStrategy } from '../agents/strategies/queryRewriteStrategy.js';
import { SettingsService } from './SettingsService.js';
import { readSearchResultCache, writeSearchResultCache } from './SearchResultCacheService.js';
import { getSearchResultCacheGeneration } from './CacheCoordinator.js';
import { getSearchLanguage } from '../src/utils/searchLanguage.js';

async function performSearch(query, lang, searchService = 'canadaca', chatId = 'system') {
    const provider = searchService.toLowerCase() === 'google' ? 'google' : 'canadaca';
    const searchFunction = provider === 'google' ? googleContextSearch : canadaContextSearch;
    const cacheInput = { provider, query, lang };

    const cacheEnabled = SettingsService.get('searchContext.cache.enabled') === 'true';
    let cacheGeneration;
    if (cacheEnabled) {
        try {
            cacheGeneration = await getSearchResultCacheGeneration();
            const cached = await readSearchResultCache(cacheInput, cacheGeneration);
            if (cached !== null) {
                ServerLoggingService.debug('Search cache hit.', chatId, { ...cacheInput, cacheStatus: 'hit' });
                ServiceCallMetricsService.recordCacheHit({ service: 'search', type: provider });
                return { ...cached, cacheStatus: 'hit' };
            }
            ServiceCallMetricsService.recordCacheMiss({ service: 'search', type: provider });
        } catch (error) {
            ServerLoggingService.warn('Search cache read failed; using provider.', chatId, {
                ...cacheInput,
                error: error.message,
            });
        }
    }

    // Retry lives inside each search tool, not here: only the tool can tell a
    // dropped socket or a 5xx from a 404 or a bad API key, and a wrapper at this
    // level would retry all four — spending seconds of an interactive answer to
    // return the same permanent error. The tools call back here on each attempt
    // so the retry metric still gets recorded.
    try {
        let result;
        try {
            result = await searchFunction(query, lang, {
                // Fire-and-forget — not awaited, see ServiceCallMetricsService's contract.
                onRetry: () => ServiceCallMetricsService.recordRetry({ service: 'search', type: provider }),
            });
        } finally {
            // Recorded after the call so a search refused by the Canada.ca daily
            // limit, which never reached Coveo, isn't counted as a call (#2026).
            if (!result?.quotaExceeded) {
                ServiceCallMetricsService.recordProviderCall({ service: 'search', type: provider });
            }
        }
        // Both providers return `failed` with the error as their result text when
        // retries are exhausted, so the answer agent can still say the search failed.
        // Both are errors for metrics purposes — the dashboard's own note defines
        // this count as "calls that still failed after all retries".
        if (result?.failed && !result.quotaExceeded) {
            ServiceCallMetricsService.recordError({ service: 'search', type: provider });
        }
        if (!result?.failed && cacheGeneration) {
            try {
                const cacheWrite = writeSearchResultCache(cacheInput, result, cacheGeneration);
                // Vercel runs in Lambda, which can freeze unfinished work after responding.
                if (SettingsService.get('deploymentMode') === 'Vercel') {
                    await cacheWrite;
                } else {
                    void cacheWrite.catch((error) => {
                        ServerLoggingService.warn('Search cache write failed.', chatId, {
                            ...cacheInput,
                            error: error.message,
                        });
                    });
                }
            } catch (error) {
                ServerLoggingService.warn('Search cache write failed.', chatId, {
                    ...cacheInput,
                    error: error.message,
                });
            }
        }
        return { ...result, cacheStatus: 'downloaded' };
    } catch (error) {
        ServiceCallMetricsService.recordError({ service: 'search', type: provider });
        throw error;
    }
}

// Each provider is the other's fallback, so a failed search (an outage, a
// throttle, or the Canada.ca daily limit) still gets results. Google search is
// deprecated on January 1; Google Cloud Vertex AI Search is planned to take its place here.
const FALLBACK_PROVIDER = { canadaca: 'google', google: 'canadaca' };

// Thrown when every provider failed. The question is not answered without
// search results: the client shows the outage message instead.
export class SearchUnavailableError extends Error {
    constructor() {
        super('No search provider returned results');
        this.name = 'SearchUnavailableError';
    }
}

// performSearch reports most failures as `failed: true`, but can also throw;
// both mean "try the other provider".
async function trySearch(query, lang, provider, chatId) {
    try {
        return await performSearch(query, lang, provider, chatId);
    } catch (error) {
        return { failed: true, provider, results: `Search failed: ${error?.message || error}` };
    }
}

// `failedProviders` is shared across the searches for one question: a provider
// that failed once is not called again for the simplified-query retry.
async function searchWithFailover(query, lang, searchService, chatId, failedProviders) {
    const primary = searchService.toLowerCase() === 'google' ? 'google' : 'canadaca';
    const providers = [primary, FALLBACK_PROVIDER[primary]].filter((p) => !failedProviders.has(p));

    let result = { failed: true, results: 'Search failed: every provider already failed' };
    for (const provider of providers) {
        result = await trySearch(query, lang, provider, chatId);
        if (!result?.failed) return result;
        failedProviders.add(provider);
        ServerLoggingService.warn('Search provider failed.', chatId, {
            provider,
            quotaExceeded: Boolean(result.quotaExceeded),
        });
    }
    return result;
}

function countSearchResults(resultsString) {
    if (!resultsString || resultsString === 'No results found.') return 0;
    // Coveo results use "Summary:", Google results use "Title:"
    const summaryCount = (resultsString.match(/^Summary: /gm) || []).length;
    const titleCount = (resultsString.match(/^Title: /gm) || []).length;
    return Math.max(summaryCount, titleCount);
}

export const SearchContextService = {
    async search({ chatId = 'system', searchService = 'canadaca', agentType = 'openai-gpt51', referringUrl = '', translationData = null, pageLanguage = '' }) {
        ServerLoggingService.info('Received request to search.', chatId, { searchService, referringUrl });

        const lang = getSearchLanguage(pageLanguage || '', translationData?.originalLanguage || '');

        const orchestratorRequest = { translationData, referringUrl, pageLanguage: lang };
        const rewriteResult = await AgentOrchestratorService.invokeWithStrategy({
            chatId,
            agentType,
            request: orchestratorRequest,
            createAgentFn: createQueryRewriteAgent,
            strategy: queryRewriteStrategy,
        });
        const searchQuery = rewriteResult.query;
        ServerLoggingService.info('SearchContextAgent rewrite result:', chatId, { pageLanguage, ...rewriteResult });

        const failedProviders = new Set();
        let searchResults = await searchWithFailover(searchQuery, lang, searchService, chatId, failedProviders);
        ServerLoggingService.debug('Search results:', chatId, searchResults);
        if (searchResults?.failed) {
            ServerLoggingService.error('Every search provider failed; question not answered.', chatId, {
                searchService,
            });
            throw new SearchUnavailableError();
        }

        // Retry with a simplified query if search returned 0 or 1 results.
        // (A failed search never gets here: it threw above.)
        const resultCount = countSearchResults(searchResults?.results);
        if (resultCount <= 1) {
            try {
                ServerLoggingService.info('Search returned too few results, retrying with simplified query', chatId, {
                    failedQuery: searchQuery,
                    resultCount,
                });

                const retryRequest = { translationData, referringUrl, pageLanguage: lang, failedQuery: searchQuery };
                const retryRewrite = await AgentOrchestratorService.invokeWithStrategy({
                    chatId,
                    agentType,
                    request: retryRequest,
                    createAgentFn: createQueryRewriteAgent,
                    strategy: queryRewriteStrategy,
                });
                const retryQuery = retryRewrite.query;
                ServerLoggingService.info('SearchContextAgent retry rewrite result:', chatId, { retryQuery, originalFailedQuery: searchQuery });

                const retryResults = await searchWithFailover(retryQuery, lang, searchService, chatId, failedProviders);
                const retryCount = countSearchResults(retryResults?.results);
                ServerLoggingService.info('Retry search results:', chatId, { retryQuery, retryResultCount: retryCount });

                // Use retry results if they're better, otherwise keep original
                if (retryCount > resultCount) {
                    return {
                        ...retryResults,
                        ...retryRewrite,
                        query: retryQuery,
                    };
                }
            } catch (retryError) {
                ServerLoggingService.error('Search retry failed, using original results', chatId, retryError);
            }
        }

        return {
            ...searchResults,
            ...rewriteResult,
            query: searchQuery,
        };
    }
};
