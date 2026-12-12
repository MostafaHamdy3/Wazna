import type { SQLiteDatabase } from 'expo-sqlite';

import { createSqliteWaterRepository } from '../data/sqlite-water.repository';

jest.mock('expo-crypto', () => ({ randomUUID: () => 'uuid-1' }));

const fakeDb = (first: unknown = null) => {
  const db = {
    runAsync: jest.fn(async () => ({ changes: 1, lastInsertRowId: 1 })),
    withTransactionAsync: jest.fn(async (task: () => Promise<void>) => task()),
    getFirstAsync: jest.fn(async () => first),
  };
  return db as typeof db & SQLiteDatabase;
};

const call = (mock: jest.Mock) => mock.mock.calls[0] as unknown as [string, unknown[]];

describe('SQLite water repository', () => {
  it('adds a glass with bound parameters', async () => {
    const db = fakeDb();
    await createSqliteWaterRepository(db).add('2026-11-27', 250);
    const [sql, params] = call(db.runAsync);
    expect(sql).toContain('INSERT INTO water_logs');
    expect(params.slice(0, 3)).toEqual(['uuid-1', '2026-11-27', 250]);
  });

  it('adds several glasses in one transaction', async () => {
    const db = fakeDb();
    await createSqliteWaterRepository(db).add('2026-11-27', 250, 3);
    expect(db.withTransactionAsync).toHaveBeenCalledTimes(1);
    expect(db.runAsync).toHaveBeenCalledTimes(3);
  });

  it('removes only the latest entries of the day', async () => {
    const db = fakeDb();
    await createSqliteWaterRepository(db).undoLast('2026-11-27', 2);
    const [sql, params] = call(db.runAsync);
    expect(sql).toMatch(/DELETE FROM water_logs WHERE id IN \(/);
    expect(sql).toContain('ORDER BY created_at DESC');
    expect(sql).toContain('LIMIT ?');
    expect(params).toEqual(['2026-11-27', 2]);
  });

  it('totals the day', async () => {
    await expect(
      createSqliteWaterRepository(fakeDb({ total: 1500 })).totalByDate('d'),
    ).resolves.toBe(1500);
    await expect(createSqliteWaterRepository(fakeDb()).totalByDate('d')).resolves.toBe(0);
  });
});
