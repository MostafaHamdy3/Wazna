import type { SQLiteDatabase } from 'expo-sqlite';

import {
  ONLINE_CACHE_MAX_ROWS,
  ONLINE_CACHE_TTL_MS,
  pruneOnlineSearchCache,
} from '../online-cache';

describe('pruneOnlineSearchCache', () => {
  it('drops rows older than 7 days, then keeps the newest 200', async () => {
    const runAsync = jest.fn(async () => ({ changes: 0, lastInsertRowId: 0 }));
    const db = { runAsync } as unknown as SQLiteDatabase;
    await pruneOnlineSearchCache(db, 1_000_000_000_000);

    expect(runAsync).toHaveBeenNthCalledWith(1, expect.stringContaining('fetched_at < ?'), [
      1_000_000_000_000 - ONLINE_CACHE_TTL_MS,
    ]);
    expect(runAsync).toHaveBeenNthCalledWith(2, expect.stringContaining('LIMIT ?'), [
      ONLINE_CACHE_MAX_ROWS,
    ]);
    expect(ONLINE_CACHE_TTL_MS).toBe(7 * 24 * 60 * 60 * 1000);
    expect(ONLINE_CACHE_MAX_ROWS).toBe(200);
  });
});
