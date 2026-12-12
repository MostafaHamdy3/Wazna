import type { SQLiteDatabase } from 'expo-sqlite';

import { createSqliteReportsRepository } from '../data/sqlite-reports.repository';

const fakeDb = (results: unknown[][]) => {
  const db = { getAllAsync: jest.fn(async () => results.shift() ?? []) };
  return db as typeof db & SQLiteDatabase;
};

describe('SQLite reports repository', () => {
  it('aggregates each table by date in SQL with bound ranges', async () => {
    const db = fakeDb([
      [{ date: '2026-11-22', kcal: 2100, protein: 95, carbs: 250, fat: 70 }],
      [{ date: '2026-11-22', ml: 2000 }],
      [{ date: '2026-11-21', weight_kg: 80 }],
    ]);

    const data = await createSqliteReportsRepository(db).summary('2026-11-21', '2026-11-27');

    const calls = db.getAllAsync.mock.calls as unknown as [string, unknown[]][];
    expect(calls).toHaveLength(3);
    for (const [sql, params] of calls) {
      expect(sql).toContain('date BETWEEN ? AND ?');
      expect(params).toEqual(['2026-11-21', '2026-11-27']);
    }
    expect(calls[0]?.[0]).toContain('SUM(kcal)');
    expect(calls[0]?.[0]).toContain('GROUP BY date');
    expect(calls[1]?.[0]).toContain('SUM(ml)');
    expect(data).toEqual({
      intake: [{ date: '2026-11-22', kcal: 2100, protein: 95, carbs: 250, fat: 70 }],
      water: [{ date: '2026-11-22', ml: 2000 }],
      weights: [{ date: '2026-11-21', weightKg: 80 }],
    });
  });
});
