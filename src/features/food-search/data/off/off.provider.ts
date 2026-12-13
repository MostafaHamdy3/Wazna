import { err, ok } from '@/shared/lib/result';

import { requestJson } from '../http';
import type { FoodSearchProvider } from '../food-search-provider';
import type { RateLimiter } from '../rate-limiter';
import { mapValid } from '../sanitize';
import {
  normalizeOffProduct,
  offProductResponseSchema,
  offSearchResponseSchema,
} from './off.normalize';

const BASE_URL = 'https://world.openfoodfacts.org';
const FIELDS =
  'code,product_name,product_name_ar,product_name_en,brands,nutriments,serving_quantity';
export const OFF_PAGE_SIZE = 20;

interface OffConfig {
  userAgent: string;
  rateLimiter: RateLimiter;
  fetchFn?: typeof fetch;
}

/**
 * Open Food Facts (§13.5): packaged products. Full-text search is only on the legacy
 * `cgi/search.pl` (checked 2026-12-13: still served; the v2/v3 APIs have no text search).
 * Product reads use v3.
 */
export const createOffProvider = ({
  userAgent,
  rateLimiter,
  fetchFn,
}: OffConfig): FoodSearchProvider => {
  const headers = { 'User-Agent': userAgent, Accept: 'application/json' };
  return {
    id: 'off',
    rateLimiter,
    supports: (query) => query.text.length > 0,

    search: async (query, signal) => {
      const params = [
        `search_terms=${encodeURIComponent(query.text)}`,
        'search_simple=1',
        'action=process',
        'json=1',
        `page_size=${OFF_PAGE_SIZE}`,
        `fields=${FIELDS}`,
      ].join('&');
      const response = await requestJson(
        `${BASE_URL}/cgi/search.pl?${params}`,
        { method: 'GET', headers },
        signal,
        fetchFn,
      );
      if (!response.ok)
        return err(response.error === 'not_found' ? 'bad_response' : response.error);
      const parsed = offSearchResponseSchema.safeParse(response.data);
      if (!parsed.success) return err('bad_response');
      return ok(mapValid(parsed.data.products, normalizeOffProduct));
    },

    getById: async (ref, signal) => {
      const response = await requestJson(
        `${BASE_URL}/api/v3/product/${encodeURIComponent(ref)}?fields=${FIELDS}`,
        { method: 'GET', headers },
        signal,
        fetchFn,
      );
      if (!response.ok) return response.error === 'not_found' ? ok(null) : err(response.error);
      const parsed = offProductResponseSchema.safeParse(response.data);
      return parsed.success ? ok(normalizeOffProduct(parsed.data.product)) : err('bad_response');
    },
  };
};
