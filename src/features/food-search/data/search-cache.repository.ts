import type { SQLiteDatabase } from 'expo-sqlite';
import { z } from 'zod';

import { ONLINE_CACHE_TTL_MS } from '@/shared/db';
import { logger } from '@/shared/lib/logger';

import { onlineFoodSchema, type OnlineFood, type OnlineSource } from '../model/online-food';

/** `online_search_cache` per (provider, normalized query), 7 days (§13.6). Startup prunes it. */
export interface SearchCacheRepository {
  /** Fresh, valid results, or null (missing, expired or invalid = a miss). */
  get: (provider: OnlineSource, query: string, now: number) => Promise<OnlineFood[] | null>;
  set: (provider: OnlineSource, query: string, foods: OnlineFood[], now: number) => Promise<void>;
}

const payloadSchema = z.array(onlineFoodSchema);

export const createSqliteSearchCache = (db: SQLiteDatabase): SearchCacheRepository => ({
  get: async (provider, query, now) => {
    try {
      const row = await db.getFirstAsync<{ payload: string; fetched_at: number }>(
        'SELECT payload, fetched_at FROM online_search_cache WHERE provider = ? AND query = ?',
        [provider, query],
      );
      if (!row || row.fetched_at < now - ONLINE_CACHE_TTL_MS) return null;
      const parsed = payloadSchema.safeParse(JSON.parse(row.payload));
      if (!parsed.success || parsed.data.some((food) => food.source !== provider)) return null;
      return parsed.data;
    } catch (error) {
      logger.warn('Online search cache read failed', error);
      return null;
    }
  },

  set: async (provider, query, foods, now) => {
    try {
      await db.runAsync(
        `INSERT INTO online_search_cache (provider, query, payload, fetched_at) VALUES (?, ?, ?, ?)
         ON CONFLICT(provider, query) DO UPDATE SET payload = excluded.payload,
                                                    fetched_at = excluded.fetched_at`,
        [provider, query, JSON.stringify(foods), now],
      );
    } catch (error) {
      // A failed cache write only costs a future network call.
      logger.warn('Online search cache write failed', error);
    }
  },
});
