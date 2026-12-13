import type { SQLiteDatabase } from 'expo-sqlite';

import { getEnv } from '@/shared/config/env';
import { getStorage, storageKeys } from '@/shared/storage';

import { createFoodSearchService, type FoodSearchService } from './food-search.service';
import type { FoodSearchProvider } from './food-search-provider';
import { createOffProvider } from './off/off.provider';
import { createRateLimiter } from './rate-limiter';
import { createSqliteSearchCache } from './search-cache.repository';
import { createUsdaProvider } from './usda/usda.provider';

/**
 * Client limits (§13.5). OFF allows 10 searches/min per user: we stop at 8. USDA allows about
 * 1,000/hour per IP: 15/min keeps any user under 900/hour with a tiny stored window.
 */
export const OFF_RATE_LIMIT = { limit: 8, windowMs: 60_000 };
export const USDA_RATE_LIMIT = { limit: 15, windowMs: 60_000 };

const buildService = (db: SQLiteDatabase): FoodSearchService => {
  const env = getEnv();
  const storage = getStorage();
  const providers: FoodSearchProvider[] = [];
  if (env.usdaApiKey) {
    providers.push(
      createUsdaProvider({
        apiKey: env.usdaApiKey,
        rateLimiter: createRateLimiter(storage, storageKeys.usdaRate, USDA_RATE_LIMIT),
      }),
    );
  }
  if (env.offUserAgent) {
    providers.push(
      createOffProvider({
        userAgent: env.offUserAgent,
        rateLimiter: createRateLimiter(storage, storageKeys.offRate, OFF_RATE_LIMIT),
      }),
    );
  }
  return createFoodSearchService({ providers, cache: createSqliteSearchCache(db) });
};

/**
 * The real service, created once at the root. Env is read on the first search, not at startup
 * (§7.7). A provider whose config is missing (invalid env in a release build) is left out, so
 * the other one still works.
 */
export const createAppFoodSearchService = (db: SQLiteDatabase): FoodSearchService => {
  let service: FoodSearchService | null = null;
  const get = () => (service ??= buildService(db));
  return {
    search: (query, signal) => get().search(query, signal),
    getById: (id, signal) => get().getById(id, signal),
  };
};
