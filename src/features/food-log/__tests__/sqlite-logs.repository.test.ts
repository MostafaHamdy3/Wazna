import type { SQLiteDatabase } from 'expo-sqlite';

import { createSqliteLogsRepository } from '../data/sqlite-logs.repository';

const row = {
  id: 'log-1',
  food_id: 'seed:foul',
  food_name_ar: 'فول مدمس',
  food_name_en: 'Foul',
  meal_time: 'breakfast',
  grams: 250,
  kcal: 280,
  protein: 15,
  carbs: 30,
  fat: 10,
  created_at: 1,
  serving_g: 250,
  serving_label_ar: 'طبق',
  serving_label_en: '1 plate',
};

const fakeDb = (rows: unknown[] = [], first: unknown = null) => {
  const db = {
    getAllAsync: jest.fn(async () => rows),
    getFirstAsync: jest.fn(async () => first),
  };
  return db as typeof db & SQLiteDatabase;
};

describe('SQLite logs repository', () => {
  it('lists a day with bound parameters and maps rows', async () => {
    const db = fakeDb([row]);
    const entries = await createSqliteLogsRepository(db).listByDate('2026-11-27');

    const [sql, params] = db.getAllAsync.mock.calls[0] as unknown as [string, unknown[]];
    expect(sql).toContain('WHERE l.date = ?');
    expect(sql).not.toContain('2026-11-27'); // never interpolated (§9.3)
    expect(params).toEqual(['2026-11-27']);
    expect(entries[0]).toMatchObject({
      id: 'log-1',
      nameAr: 'فول مدمس',
      mealTime: 'breakfast',
      kcal: 280,
      servingG: 250,
      servingLabelEn: '1 plate',
    });
  });

  it('sums the day in SQL and falls back to zeros', async () => {
    const totals = { kcal: 1361, protein: 100, carbs: 181, fat: 28 };
    const db = fakeDb([], totals);
    const repo = createSqliteLogsRepository(db);
    await expect(repo.dailyTotals('2026-11-27')).resolves.toEqual(totals);

    const [sql, params] = db.getFirstAsync.mock.calls[0] as unknown as [string, unknown[]];
    expect(sql).toContain('SUM(kcal)');
    expect(params).toEqual(['2026-11-27']);

    await expect(createSqliteLogsRepository(fakeDb()).dailyTotals('x')).resolves.toEqual({
      kcal: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
    });
  });

  it('returns logged dates in range', async () => {
    const db = fakeDb([{ date: '2026-11-22' }, { date: '2026-11-27' }]);
    const dates = await createSqliteLogsRepository(db).loggedDates('2026-11-21', '2026-11-27');
    expect(dates).toEqual(['2026-11-22', '2026-11-27']);
    expect((db.getAllAsync.mock.calls[0] as unknown as [string, unknown[]])[1]).toEqual([
      '2026-11-21',
      '2026-11-27',
    ]);
  });
});
