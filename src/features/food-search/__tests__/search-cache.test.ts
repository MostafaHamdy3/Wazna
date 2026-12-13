import type { SQLiteDatabase } from 'expo-sqlite';

import { ONLINE_CACHE_TTL_MS } from '@/shared/db';

import { createSqliteSearchCache } from '../data/search-cache.repository';
import { offFood, usdaFood } from '../test-utils/online-foods';

const fakeDb = (row: unknown) => {
  const db = {
    getFirstAsync: jest.fn(async () => row),
    runAsync: jest.fn(async () => ({ changes: 1, lastInsertRowId: 1 })),
  };
  return db as typeof db & SQLiteDatabase;
};

const NOW = 10 * ONLINE_CACHE_TTL_MS;

describe('online search cache', () => {
  it('returns fresh, valid payloads', async () => {
    const db = fakeDb({ payload: JSON.stringify([usdaFood]), fetched_at: NOW - 1000 });
    await expect(createSqliteSearchCache(db).get('usda', 'broccoli', NOW)).resolves.toEqual([
      usdaFood,
    ]);
    expect(db.getFirstAsync).toHaveBeenCalledWith(expect.stringContaining('provider = ?'), [
      'usda',
      'broccoli',
    ]);
  });

  it.each([
    ['expired', { payload: JSON.stringify([usdaFood]), fetched_at: NOW - ONLINE_CACHE_TTL_MS - 1 }],
    ['invalid JSON', { payload: '{', fetched_at: NOW }],
    ['invalid shape', { payload: JSON.stringify([{ id: 1 }]), fetched_at: NOW }],
    ['another source', { payload: JSON.stringify([offFood]), fetched_at: NOW }],
    ['missing', null],
  ])('treats %s as a miss', async (_, row) => {
    await expect(createSqliteSearchCache(fakeDb(row)).get('usda', 'q', NOW)).resolves.toBeNull();
  });

  it('upserts with bound values only', async () => {
    const db = fakeDb(null);
    await createSqliteSearchCache(db).set('off', 'halloumi', [offFood], NOW);
    expect(db.runAsync).toHaveBeenCalledWith(expect.stringContaining('ON CONFLICT'), [
      'off',
      'halloumi',
      JSON.stringify([offFood]),
      NOW,
    ]);
  });
});
