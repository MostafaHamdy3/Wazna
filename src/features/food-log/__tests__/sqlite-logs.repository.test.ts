import type { SQLiteDatabase } from 'expo-sqlite';

import { createSqliteLogsRepository } from '../data/sqlite-logs.repository';

jest.mock('expo-crypto', () => ({ randomUUID: () => 'uuid-1' }));

const row = {
  id: 'log-1',
  food_id: 'seed:foul',
  date: '2026-11-27',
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

  it('adds an entry by copying a scaled snapshot from the food', async () => {
    const runAsync = jest.fn(async () => ({ changes: 1, lastInsertRowId: 1 }));
    const db = { runAsync } as unknown as SQLiteDatabase;
    const id = await createSqliteLogsRepository(db).add({
      foodId: 'seed:koshary',
      date: '2026-12-12',
      mealTime: 'lunch',
      grams: 350,
    });

    expect(id).toBe('uuid-1');
    const [sql, params] = runAsync.mock.calls[0] as unknown as [string, unknown[]];
    expect(sql).toContain('INSERT INTO food_logs');
    expect(sql).toContain('FROM foods WHERE id = ?');
    expect(sql).toContain('ROUND(kcal_100g * ? / 100, 1)');
    expect(sql).not.toContain('koshary');
    expect(params[0]).toBe('uuid-1');
    expect(params.at(-1)).toBe('seed:koshary');
  });

  it('returns null when the food does not exist', async () => {
    const db = {
      runAsync: jest.fn(async () => ({ changes: 0, lastInsertRowId: 0 })),
    } as unknown as SQLiteDatabase;
    await expect(
      createSqliteLogsRepository(db).add({
        foodId: 'seed:missing',
        date: '2026-12-12',
        mealTime: 'lunch',
        grams: 100,
      }),
    ).resolves.toBeNull();
  });

  it('removes an entry by id', async () => {
    const runAsync = jest.fn(async () => ({ changes: 1, lastInsertRowId: 0 }));
    await createSqliteLogsRepository({ runAsync } as unknown as SQLiteDatabase).remove('log-1');
    expect(runAsync.mock.calls[0]).toEqual(['DELETE FROM food_logs WHERE id = ?', ['log-1']]);
  });

  it('gets one entry by id with its food serving, or null', async () => {
    const db = fakeDb([], row);
    const entry = await createSqliteLogsRepository(db).getById('log-1');
    const [sql, params] = db.getFirstAsync.mock.calls[0] as unknown as [string, unknown[]];
    expect(sql).toContain('LEFT JOIN foods f');
    expect(sql).toContain('WHERE l.id = ?');
    expect(params).toEqual(['log-1']);
    expect(entry).toMatchObject({ id: 'log-1', date: '2026-11-27', grams: 250, servingG: 250 });

    await expect(createSqliteLogsRepository(fakeDb()).getById('nope')).resolves.toBeNull();
  });

  it('updates amount and meal, rescaling macros from the food or the snapshot', async () => {
    const runAsync = jest.fn(async () => ({ changes: 1, lastInsertRowId: 0 }));
    const repo = createSqliteLogsRepository({ runAsync } as unknown as SQLiteDatabase);
    await expect(repo.update('log-1', { grams: 150, mealTime: 'lunch' })).resolves.toBe(true);

    const [sql, params] = runAsync.mock.calls[0] as unknown as [string, unknown[]];
    expect(sql).toContain('UPDATE food_logs');
    expect(sql).toContain('ROUND(f.kcal_100g * ? / 100, 1)');
    expect(sql).toContain('ROUND(kcal * ? / grams, 1)'); // food deleted → own snapshot
    expect(sql).not.toContain('150');
    expect(params).toEqual(['lunch', ...Array<number>(9).fill(150), 'log-1']);
    expect(sql.split('?').length - 1).toBe(params.length);
  });

  it('reports a missing entry on update', async () => {
    const runAsync = jest.fn(async () => ({ changes: 0, lastInsertRowId: 0 }));
    const repo = createSqliteLogsRepository({ runAsync } as unknown as SQLiteDatabase);
    await expect(repo.update('gone', { grams: 100, mealTime: 'snack' })).resolves.toBe(false);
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
