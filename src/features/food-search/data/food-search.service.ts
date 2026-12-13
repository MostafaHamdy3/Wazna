import { createRepositoryContext } from '@/shared/lib/create-repository-context';
import { err, type Result } from '@/shared/lib/result';

import type { NormalizedQuery } from '../model/normalized-query';
import {
  parseOnlineFoodId,
  type OnlineFood,
  type OnlineSource,
  type SearchError,
} from '../model/online-food';
import type { FoodSearchProvider } from './food-search-provider';
import type { SearchCacheRepository } from './search-cache.repository';

/** Wait after a server-side 429 before offering a retry. */
export const SERVER_RATE_LIMIT_BACKOFF_MS = 60_000;

export interface SourceFailure {
  source: OnlineSource;
  error: SearchError;
}

export interface OnlineSearchResult {
  /** Interleaved across sources, no duplicates. */
  foods: OnlineFood[];
  failures: SourceFailure[];
  /** Sources that can't handle this query (USDA with an untranslated Arabic query). */
  unsupported: OnlineSource[];
  /** When a rate-limited source can be tried again; null when none is limited. */
  retryAt: number | null;
}

export interface FoodSearchService {
  search: (query: NormalizedQuery, signal: AbortSignal) => Promise<OnlineSearchResult>;
  getById: (id: string, signal: AbortSignal) => Promise<Result<OnlineFood | null, SearchError>>;
}

type ProviderOutcome =
  | { kind: 'ok'; foods: OnlineFood[] }
  | { kind: 'unsupported' }
  | { kind: 'failed'; error: SearchError; retryAt: number | null };

/** Round-robin merge so every source shows near the top; first id wins. */
export const interleave = (lists: readonly OnlineFood[][]): OnlineFood[] => {
  const seen = new Set<string>();
  const merged: OnlineFood[] = [];
  const longest = Math.max(0, ...lists.map((list) => list.length));
  for (let i = 0; i < longest; i++) {
    for (const list of lists) {
      const food = list[i];
      if (food && !seen.has(food.id)) {
        seen.add(food.id);
        merged.push(food);
      }
    }
  }
  return merged;
};

interface ServiceDeps {
  providers: readonly FoodSearchProvider[];
  cache: SearchCacheRepository;
  now?: () => number;
}

/**
 * The orchestrator (§13.3): runs every supporting provider in parallel (cache → rate limit →
 * network), and one failing source never hides another's results. Knows nothing about any
 * specific provider.
 */
export const createFoodSearchService = ({
  providers,
  cache,
  now = Date.now,
}: ServiceDeps): FoodSearchService => {
  const runProvider = async (
    provider: FoodSearchProvider,
    query: NormalizedQuery,
    signal: AbortSignal,
  ): Promise<ProviderOutcome> => {
    if (!provider.supports(query)) return { kind: 'unsupported' };
    const cached = await cache.get(provider.id, query.normalized, now());
    if (cached) return { kind: 'ok', foods: cached };

    const limiter = provider.rateLimiter;
    if (limiter && !limiter.tryAcquire(now())) {
      return { kind: 'failed', error: 'rate_limited', retryAt: limiter.nextAvailableAt(now()) };
    }
    const result = await provider.search(query, signal);
    if (!result.ok) {
      const retryAt = result.error === 'rate_limited' ? now() + SERVER_RATE_LIMIT_BACKOFF_MS : null;
      return { kind: 'failed', error: result.error, retryAt };
    }
    if (!signal.aborted) await cache.set(provider.id, query.normalized, result.data, now());
    return { kind: 'ok', foods: result.data };
  };

  return {
    search: async (query, signal) => {
      const settled = await Promise.allSettled(
        providers.map((provider) => runProvider(provider, query, signal)),
      );
      const lists: OnlineFood[][] = [];
      const failures: SourceFailure[] = [];
      const unsupported: OnlineSource[] = [];
      let retryAt: number | null = null;

      settled.forEach((entry, i) => {
        const source = providers[i]?.id;
        if (!source) return;
        // A provider that throws despite the contract counts as an unknown failure.
        const outcome: ProviderOutcome =
          entry.status === 'fulfilled'
            ? entry.value
            : { kind: 'failed', error: 'unknown', retryAt: null };
        if (outcome.kind === 'ok') lists.push(outcome.foods);
        else if (outcome.kind === 'unsupported') unsupported.push(source);
        else {
          failures.push({ source, error: outcome.error });
          if (outcome.retryAt !== null) retryAt = Math.max(retryAt ?? 0, outcome.retryAt);
        }
      });

      return { foods: interleave(lists), failures, unsupported, retryAt };
    },

    getById: async (id, signal) => {
      const parsed = parseOnlineFoodId(id);
      const provider = parsed && providers.find((p) => p.id === parsed.source);
      if (!parsed || !provider) return err('unknown');
      try {
        return await provider.getById(parsed.ref, signal);
      } catch {
        return err('unknown');
      }
    },
  };
};

export const [FoodSearchServiceProvider, useFoodSearchService] =
  createRepositoryContext<FoodSearchService>('FoodSearchService');
