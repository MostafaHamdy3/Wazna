import type { SQLiteDatabase } from 'expo-sqlite';

/** `online_search_cache` limits (§7.6, §13.6). */
export const ONLINE_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const ONLINE_CACHE_MAX_ROWS = 200;

/** Startup cleanup: drop rows older than 7 days, then keep only the newest 200. */
export const pruneOnlineSearchCache = async (db: SQLiteDatabase, now: number): Promise<void> => {
  await db.runAsync('DELETE FROM online_search_cache WHERE fetched_at < ?', [
    now - ONLINE_CACHE_TTL_MS,
  ]);
  await db.runAsync(
    `DELETE FROM online_search_cache WHERE rowid NOT IN (
       SELECT rowid FROM online_search_cache ORDER BY fetched_at DESC LIMIT ?)`,
    [ONLINE_CACHE_MAX_ROWS],
  );
};
