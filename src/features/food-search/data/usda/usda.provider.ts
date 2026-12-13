import { err, ok } from '@/shared/lib/result';

import { requestJson } from '../http';
import type { FoodSearchProvider } from '../food-search-provider';
import type { RateLimiter } from '../rate-limiter';
import { mapValid } from '../sanitize';
import { normalizeUsdaFood, usdaSearchResponseSchema } from './usda.normalize';

const BASE_URL = 'https://api.nal.usda.gov/fdc/v1';
const DATA_TYPES = ['Foundation', 'SR Legacy', 'Survey (FNDDS)'];
export const USDA_PAGE_SIZE = 20;

interface UsdaConfig {
  apiKey: string;
  rateLimiter: RateLimiter;
  fetchFn?: typeof fetch;
}

/** USDA FoodData Central (§13.4): generic foods, English only. Sends only the search text. */
export const createUsdaProvider = ({
  apiKey,
  rateLimiter,
  fetchFn,
}: UsdaConfig): FoodSearchProvider => {
  const key = encodeURIComponent(apiKey);
  return {
    id: 'usda',
    rateLimiter,
    supports: (query) => query.english !== null && query.english.length > 0,

    search: async (query, signal) => {
      const response = await requestJson(
        `${BASE_URL}/foods/search?api_key=${key}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            query: query.english,
            dataType: DATA_TYPES,
            pageSize: USDA_PAGE_SIZE,
          }),
        },
        signal,
        fetchFn,
      );
      if (!response.ok)
        return err(response.error === 'not_found' ? 'bad_response' : response.error);
      const parsed = usdaSearchResponseSchema.safeParse(response.data);
      if (!parsed.success) return err('bad_response');
      return ok(mapValid(parsed.data.foods, normalizeUsdaFood));
    },

    getById: async (ref, signal) => {
      const response = await requestJson(
        `${BASE_URL}/food/${encodeURIComponent(ref)}?api_key=${key}`,
        { method: 'GET', headers: { Accept: 'application/json' } },
        signal,
        fetchFn,
      );
      if (!response.ok) return response.error === 'not_found' ? ok(null) : err(response.error);
      return ok(normalizeUsdaFood(response.data));
    },
  };
};
