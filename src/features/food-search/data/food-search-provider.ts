import type { Result } from '@/shared/lib/result';

import type { NormalizedQuery } from '../model/normalized-query';
import type { OnlineFood, OnlineSource, SearchError } from '../model/online-food';
import type { RateLimiter } from './rate-limiter';

/**
 * One online food source (§13.3). Adding a source = implementing this; the orchestrator's
 * logic does not change. Expected failures come back as values, never thrown.
 */
export interface FoodSearchProvider {
  id: OnlineSource;
  /** e.g. USDA needs English terms. */
  supports: (query: NormalizedQuery) => boolean;
  search: (
    query: NormalizedQuery,
    signal: AbortSignal,
  ) => Promise<Result<OnlineFood[], SearchError>>;
  /** One food by its source ref (S1 opened without search results, e.g. a link). null = gone. */
  getById: (ref: string, signal: AbortSignal) => Promise<Result<OnlineFood | null, SearchError>>;
  /** Client-side limit for `search`, checked by the orchestrator before a network call. */
  rateLimiter?: RateLimiter;
}
