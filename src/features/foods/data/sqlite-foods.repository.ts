import { randomUUID } from 'expo-crypto';
import type { SQLiteDatabase } from 'expo-sqlite';

import { buildSearchText } from '@/shared/lib/arabic-normalize';

import type { CustomFoodInput } from '../model/custom-food-mapping';
import { buildFoodSearch, FOOD_SEARCH_LIMIT, MY_FOODS_SQL } from './food-search-sql';
import { FOOD_COLUMNS, toFood, type FoodRow } from './food-row';
import type { FoodsRepository } from './foods.repository';

/** Bound values shared by create and update, in this column order. */
const customValues = (input: CustomFoodInput, now: number) => [
  input.nameAr,
  input.nameEn,
  input.category,
  input.per100g.kcal,
  input.per100g.protein,
  input.per100g.carbs,
  input.per100g.fat,
  input.servingG,
  input.servingLabel,
  input.servingLabel,
  buildSearchText([input.nameAr, input.nameEn]),
  now,
];

/** SQLite implementation. Parameterized statements only (§9.3). */
export const createSqliteFoodsRepository = (db: SQLiteDatabase): FoodsRepository => ({
  search: async (query) => {
    const { sql, params } = buildFoodSearch(query);
    const rows = await db.getAllAsync<FoodRow>(sql, params);
    return rows.map(toFood);
  },

  counts: async () => {
    const row = await db.getFirstAsync<{ all: number; favorites: number; mine: number }>(
      `SELECT COUNT(*) AS "all", COALESCE(SUM(is_favorite), 0) AS favorites,
              COALESCE(SUM(${MY_FOODS_SQL}), 0) AS mine
         FROM foods`,
    );
    return row ?? { all: 0, favorites: 0, mine: 0 };
  },

  listForMeal: async (mealTime) => {
    // meal_times is a CSV ('breakfast,lunch'): wrap both sides in commas to match whole names.
    const rows = await db.getAllAsync<FoodRow>(
      `SELECT ${FOOD_COLUMNS} FROM foods
        WHERE meal_times IS NULL OR (',' || meal_times || ',') LIKE ?
        LIMIT ?`,
      [`%,${mealTime},%`, FOOD_SEARCH_LIMIT],
    );
    return rows.map(toFood);
  },

  getById: async (id) => {
    const row = await db.getFirstAsync<FoodRow>(`SELECT ${FOOD_COLUMNS} FROM foods WHERE id = ?`, [
      id,
    ]);
    return row ? toFood(row) : null;
  },

  setFavorite: async (id, favorite) => {
    await db.runAsync('UPDATE foods SET is_favorite = ?, updated_at = ? WHERE id = ?', [
      favorite ? 1 : 0,
      Date.now(),
      id,
    ]);
  },

  createCustom: async (input) => {
    const id = `custom:${randomUUID()}`;
    const now = Date.now();
    await db.runAsync(
      `INSERT INTO foods (name_ar, name_en, category, kcal_100g, protein_100g, carbs_100g,
                          fat_100g, serving_g, serving_label_ar, serving_label_en, search_text,
                          updated_at, id, source, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'custom', ?)`,
      [...customValues(input, now), id, now],
    );
    return id;
  },

  updateCustom: async (id, input) => {
    await db.runAsync(
      `UPDATE foods SET name_ar = ?, name_en = ?, category = ?, kcal_100g = ?, protein_100g = ?,
              carbs_100g = ?, fat_100g = ?, serving_g = ?, serving_label_ar = ?,
              serving_label_en = ?, search_text = ?, updated_at = ?
        WHERE id = ? AND source = 'custom'`,
      [...customValues(input, Date.now()), id],
    );
  },

  upsertOnline: async (food) => {
    const now = Date.now();
    await db.runAsync(
      `INSERT INTO foods (id, source, source_ref, name_ar, name_en, category, kcal_100g,
                          protein_100g, carbs_100g, fat_100g, serving_g, keywords, search_text,
                          created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'online', ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         name_ar = excluded.name_ar, name_en = excluded.name_en,
         kcal_100g = excluded.kcal_100g, protein_100g = excluded.protein_100g,
         carbs_100g = excluded.carbs_100g, fat_100g = excluded.fat_100g,
         serving_g = excluded.serving_g, keywords = excluded.keywords,
         search_text = excluded.search_text, updated_at = excluded.updated_at`,
      [
        food.id,
        food.source,
        food.sourceRef,
        food.nameAr,
        food.nameEn,
        food.per100g.kcal,
        food.per100g.protein,
        food.per100g.carbs,
        food.per100g.fat,
        food.servingG,
        food.brand,
        buildSearchText([food.nameAr, food.nameEn, food.brand]),
        now,
        now,
      ],
    );
  },

  deleteCustom: async (id) => {
    await db.runAsync("DELETE FROM foods WHERE id = ? AND source = 'custom'", [id]);
  },
});
