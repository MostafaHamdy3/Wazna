import type { SQLiteDatabase } from 'expo-sqlite';

import { createSqliteWeightRepository } from '../data/sqlite-weight.repository';

const fakeDb = ({ first = null, all = [] }: { first?: unknown; all?: unknown[] } = {}) => {
  const db = {
    runAsync: jest.fn(async () => ({ changes: 1, lastInsertRowId: 1 })),
    getFirstAsync: jest.fn(async () => first),
    getAllAsync: jest.fn(async () => all),
  };
  return db as typeof db & SQLiteDatabase;
};

const call = (mock: jest.Mock) => mock.mock.calls[0] as unknown as [string, unknown[]];

describe('SQLite weight repository', () => {
  it('upserts one entry per day with bound, rounded values', async () => {
    const db = fakeDb();
    await createSqliteWeightRepository(db).upsert('2026-11-27', 80.04);
    const [sql, params] = call(db.runAsync);
    expect(sql).toContain('INSERT INTO weight_logs');
    expect(sql).toContain('ON CONFLICT(date) DO UPDATE SET weight_kg = excluded.weight_kg');
    expect(params.slice(0, 2)).toEqual(['2026-11-27', 80]);
  });

  it('adds the start weight only when the log is empty', async () => {
    const db = fakeDb();
    const repo = createSqliteWeightRepository(db);
    await expect(repo.addFirstIfEmpty('2026-11-27', 82)).resolves.toBe(true);
    const [sql, params] = call(db.runAsync);
    expect(sql).toContain('WHERE NOT EXISTS (SELECT 1 FROM weight_logs)');
    expect(params.slice(0, 2)).toEqual(['2026-11-27', 82]);

    db.runAsync.mockResolvedValueOnce({ changes: 0, lastInsertRowId: 0 });
    await expect(repo.addFirstIfEmpty('2026-11-27', 82)).resolves.toBe(false);
  });

  it('reads one day by its bound date', async () => {
    const db = fakeDb({ first: { date: '2026-11-27', weight_kg: 80 } });
    await expect(createSqliteWeightRepository(db).byDate('2026-11-27')).resolves.toEqual({
      date: '2026-11-27',
      weightKg: 80,
    });
    expect(call(db.getFirstAsync)).toEqual([
      expect.stringContaining('WHERE date = ?'),
      ['2026-11-27'],
    ]);
  });

  it('deletes a day only while another entry exists', async () => {
    const db = fakeDb();
    const repo = createSqliteWeightRepository(db);
    await expect(repo.remove('2026-11-27')).resolves.toBe(true);
    const [sql, params] = call(db.runAsync);
    expect(sql).toContain('DELETE FROM weight_logs');
    expect(sql).toContain('EXISTS (SELECT 1 FROM weight_logs WHERE date <> ?)');
    expect(params).toEqual(['2026-11-27', '2026-11-27']);

    db.runAsync.mockResolvedValueOnce({ changes: 0, lastInsertRowId: 0 });
    await expect(repo.remove('2026-11-27')).resolves.toBe(false);
  });
  it('maps the latest and first entries', async () => {
    const row = { date: '2026-11-27', weight_kg: 80 };
    const repo = createSqliteWeightRepository(fakeDb({ first: row }));
    await expect(repo.latest()).resolves.toEqual({ date: '2026-11-27', weightKg: 80 });
    await expect(repo.first()).resolves.toEqual({ date: '2026-11-27', weightKg: 80 });
    await expect(createSqliteWeightRepository(fakeDb()).latest()).resolves.toBeNull();
  });

  it('pages the history by date keyset with the change from the previous entry', async () => {
    const db = fakeDb({
      all: [
        { date: '2026-11-27', weight_kg: 79.6, previous_kg: 80 },
        { date: '2026-11-20', weight_kg: 80, previous_kg: null },
      ],
    });
    const rows = await createSqliteWeightRepository(db).list({ limit: 30, cursor: '2026-11-28' });
    const [sql, params] = call(db.getAllAsync);
    expect(sql).toContain('w.date < ?');
    expect(sql).toContain('ORDER BY w.date DESC');
    expect(sql).toContain('LIMIT ?');
    expect(params).toEqual(['2026-11-28', '2026-11-28', 30]);
    expect(rows).toEqual([
      { date: '2026-11-27', weightKg: 79.6, diffKg: -0.4 },
      { date: '2026-11-20', weightKg: 80, diffKg: null },
    ]);
  });

  it('reads a range oldest first, or everything for null', async () => {
    const db = fakeDb();
    await createSqliteWeightRepository(db).since(null);
    const [sql, params] = call(db.getAllAsync);
    expect(sql).toContain('ORDER BY date ASC');
    expect(params).toEqual([null, null]);
  });
});
