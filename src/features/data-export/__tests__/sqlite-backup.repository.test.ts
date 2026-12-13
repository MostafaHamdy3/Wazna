import type { SQLiteDatabase } from 'expo-sqlite';

import { createSqliteBackupRepository } from '../data/sqlite-backup.repository';
import { validBackup } from '../test-utils/backup-fixtures';

/** Records every statement in order, as one log of SQL + params. */
const fakeDb = (all: unknown[] = []) => {
  const log: { sql: string; params?: unknown[] }[] = [];
  const db = {
    log,
    execAsync: jest.fn(async (sql: string) => {
      log.push({ sql });
    }),
    getAllAsync: jest.fn(async () => all),
    getFirstAsync: jest.fn(async () => null),
    prepareAsync: jest.fn(async (sql: string) => ({
      executeAsync: jest.fn(async (params: unknown[]) => {
        log.push({ sql, params });
      }),
      finalizeAsync: jest.fn(async () => undefined),
    })),
    withTransactionAsync: jest.fn(async (task: () => Promise<void>) => task()),
  };
  return db as typeof db & SQLiteDatabase;
};

describe('SQLite backup repository', () => {
  it('replaces everything in one transaction: deletes first, then foods, favorites, logs', async () => {
    const db = fakeDb();
    await createSqliteBackupRepository(db).replaceAll(validBackup());

    expect(db.withTransactionAsync).toHaveBeenCalledTimes(1);
    const sql = db.log.map((entry) => entry.sql);
    expect(sql[0]).toContain('DELETE FROM food_logs');
    expect(sql[0]).toContain("DELETE FROM foods WHERE source <> 'seed'");
    expect(sql[0]).toContain('UPDATE foods SET is_favorite = 0');

    const order = [
      'INTO foods',
      'SET is_favorite = 1',
      'INTO food_logs',
      'INTO weight_logs',
      'INTO water_logs',
    ];
    const firstIndex = order.map((part) => sql.findIndex((s) => s.includes(part)));
    expect(firstIndex.every((i) => i > 0)).toBe(true);
    expect([...firstIndex].sort((a, b) => a - b)).toEqual(firstIndex);
  });

  it('binds every value and rebuilds the search text of restored foods', async () => {
    const db = fakeDb();
    await createSqliteBackupRepository(db).replaceAll(validBackup());
    const food = db.log.find((entry) => entry.sql.includes('INTO foods'));
    expect(food?.params).toContain('custom:1111');
    expect(food?.params).toContain('فول بالزيت');
    // Every statement uses placeholders only: no value is ever in the SQL text (§9.3).
    for (const entry of db.log) expect(entry.sql).not.toContain('custom:1111');
  });

  it('keeps a log linked to its food only when that food exists here', async () => {
    const db = fakeDb();
    await createSqliteBackupRepository(db).replaceAll(validBackup());
    const log = db.log.find((entry) => entry.sql.includes('INTO food_logs'));
    expect(log?.sql).toContain('(SELECT id FROM foods WHERE id = ?)');
    expect(log?.params?.slice(0, 2)).toEqual(['log-1', 'seed:koshary']);
  });

  it('pages histories oldest first with bound limit and offset', async () => {
    const db = fakeDb();
    await createSqliteBackupRepository(db).foodLogs({ offset: 500, limit: 500 });
    const [sql, params] = db.getAllAsync.mock.calls[0] as unknown as [string, unknown[]];
    expect(sql).toContain('ORDER BY date, created_at, id LIMIT ? OFFSET ?');
    expect(params).toEqual([500, 500]);
  });

  it('maps own foods back to the backup shape', async () => {
    const db = fakeDb([
      {
        id: 'custom:1111',
        source: 'custom',
        source_ref: null,
        name_ar: 'فول',
        name_en: null,
        category: 'breakfast',
        meal_times: 'breakfast,lunch',
        kcal_100g: 120,
        protein_100g: 7,
        carbs_100g: 15,
        fat_100g: 4,
        serving_g: 200,
        serving_label_ar: null,
        serving_label_en: null,
        keywords: null,
        is_estimate: 0,
        created_at: 1,
        updated_at: 2,
      },
    ]);
    const [food] = await createSqliteBackupRepository(db).ownFoods();
    expect(food).toMatchObject({
      id: 'custom:1111',
      mealTimes: ['breakfast', 'lunch'],
      per100g: { kcal: 120, protein: 7, carbs: 15, fat: 4 },
      isEstimate: false,
    });
  });
});
