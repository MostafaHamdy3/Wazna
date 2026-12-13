import type { SQLiteDatabase } from 'expo-sqlite';

import { createSqliteFoodsRepository } from '../data/sqlite-foods.repository';
import type { CustomFoodInput } from '../model/custom-food-mapping';

jest.mock('expo-crypto', () => ({ randomUUID: () => 'uuid-1' }));

const row = {
  id: 'seed:koshary',
  source: 'seed',
  name_ar: 'كشري',
  name_en: 'Koshary',
  category: 'egyptian_dishes',
  meal_times: 'lunch,dinner',
  kcal_100g: 160,
  protein_100g: 5,
  carbs_100g: 28,
  fat_100g: 3.5,
  serving_g: 350,
  serving_label_ar: 'طبق متوسط',
  serving_label_en: '1 medium plate',
  is_estimate: 1,
  is_favorite: 0,
};

const input: CustomFoodInput = {
  nameAr: 'شاورما فراخ',
  nameEn: 'Chicken shawarma',
  category: 'fast_food',
  servingG: 200,
  servingLabel: 'سندوتش',
  per100g: { kcal: 190, protein: 16, carbs: 14, fat: 7 },
};

const fakeDb = (rows: unknown[] = [], first: unknown = null) => {
  const db = {
    getAllAsync: jest.fn(async () => rows),
    getFirstAsync: jest.fn(async () => first),
    runAsync: jest.fn(async () => ({ changes: 1, lastInsertRowId: 1 })),
  };
  return db as typeof db & SQLiteDatabase;
};

const lastRun = (db: ReturnType<typeof fakeDb>) =>
  db.runAsync.mock.calls.at(-1) as unknown as [string, unknown[]];

describe('SQLite foods repository', () => {
  it('maps search rows to foods', async () => {
    const db = fakeDb([row]);
    const [food] = await createSqliteFoodsRepository(db).search({
      text: 'كشري',
      category: null,
      tab: 'all',
      language: 'ar',
    });
    expect(food).toEqual({
      id: 'seed:koshary',
      source: 'seed',
      nameAr: 'كشري',
      nameEn: 'Koshary',
      category: 'egyptian_dishes',
      mealTimes: ['lunch', 'dinner'],
      per100g: { kcal: 160, protein: 5, carbs: 28, fat: 3.5 },
      servingG: 350,
      servingLabelAr: 'طبق متوسط',
      servingLabelEn: '1 medium plate',
      isEstimate: true,
      isFavorite: false,
    });
  });

  it('lists foods for a meal with a bound, whole-name meal match', async () => {
    const db = fakeDb([row]);
    const foods = await createSqliteFoodsRepository(db).listForMeal('lunch');
    expect(foods.map((f) => f.id)).toEqual(['seed:koshary']);
    const [sql, params] = db.getAllAsync.mock.calls[0] as unknown as [string, unknown[]];
    expect(sql).toContain("meal_times IS NULL OR (',' || meal_times || ',') LIKE ?");
    expect(params).toEqual(['%,lunch,%', 300]);
  });

  it('returns null for a missing food', async () => {
    await expect(createSqliteFoodsRepository(fakeDb()).getById('seed:x')).resolves.toBeNull();
  });

  it('falls back to zero counts', async () => {
    await expect(createSqliteFoodsRepository(fakeDb()).counts()).resolves.toEqual({
      all: 0,
      favorites: 0,
      mine: 0,
    });
  });

  it('sets a favorite with bound values', async () => {
    const db = fakeDb();
    await createSqliteFoodsRepository(db).setFavorite('seed:koshary', true);
    const [sql, params] = lastRun(db);
    expect(sql).toContain('UPDATE foods SET is_favorite = ?');
    expect(params[0]).toBe(1);
    expect(params[2]).toBe('seed:koshary');
  });

  it('creates a custom food with a search text and a custom id', async () => {
    const db = fakeDb();
    await expect(createSqliteFoodsRepository(db).createCustom(input)).resolves.toBe(
      'custom:uuid-1',
    );
    const [sql, params] = lastRun(db);
    expect(sql).toContain("'custom'");
    expect(sql).not.toContain('شاورما');
    expect(params).toContain('شاورما فراخ chicken shawarma');
    expect(params).toContain('custom:uuid-1');
    expect((sql.match(/\?/g) ?? []).length).toBe(params.length);
  });

  it('upserts an online food, keeping favorite and created_at on conflict', async () => {
    const db = fakeDb();
    await createSqliteFoodsRepository(db).upsertOnline({
      id: 'off:3560071458720',
      source: 'off',
      sourceRef: '3560071458720',
      nameAr: 'حلوم',
      nameEn: 'Halloumi',
      brand: 'Carrefour',
      per100g: { kcal: 332, protein: 22, carbs: 2.1, fat: 26 },
      servingG: 60,
    });
    const [sql, params] = lastRun(db);
    expect(sql).toContain("'online'");
    expect(sql).toContain('ON CONFLICT(id) DO UPDATE SET');
    const updateClause = sql.slice(sql.indexOf('DO UPDATE'));
    expect(updateClause).not.toContain('is_favorite');
    expect(updateClause).not.toContain('created_at');
    expect(params.slice(0, 11)).toEqual([
      'off:3560071458720',
      'off',
      '3560071458720',
      'حلوم',
      'Halloumi',
      332,
      22,
      2.1,
      26,
      60,
      'Carrefour',
    ]);
    expect(params[11]).toBe('حلوم halloumi carrefour');
  });

  it('only updates and deletes custom foods', async () => {
    const db = fakeDb();
    const repo = createSqliteFoodsRepository(db);

    await repo.updateCustom('custom:1', input);
    const [updateSql, updateParams] = lastRun(db);
    expect(updateSql).toContain("WHERE id = ? AND source = 'custom'");
    expect(updateParams.at(-1)).toBe('custom:1');
    expect((updateSql.match(/\?/g) ?? []).length).toBe(updateParams.length);

    await repo.deleteCustom('seed:koshary');
    expect(lastRun(db)).toEqual([
      "DELETE FROM foods WHERE id = ? AND source = 'custom'",
      ['seed:koshary'],
    ]);
  });
});
