import type { SQLiteDatabase } from 'expo-sqlite';

import { EMPTY_TOTALS, isMealTime } from '@/domain/nutrition';

import type { LogEntry } from '../model/log-entry';
import type { LogsRepository } from './logs.repository';

interface LogRow {
  id: string;
  food_id: string | null;
  food_name_ar: string | null;
  food_name_en: string | null;
  meal_time: string;
  grams: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  created_at: number;
  serving_g: number | null;
  serving_label_ar: string | null;
  serving_label_en: string | null;
}

const toEntry = (row: LogRow): LogEntry => ({
  id: row.id,
  foodId: row.food_id,
  nameAr: row.food_name_ar,
  nameEn: row.food_name_en,
  // The CHECK constraint guarantees a valid value; the guard keeps the type honest.
  mealTime: isMealTime(row.meal_time) ? row.meal_time : 'snack',
  grams: row.grams,
  kcal: row.kcal,
  protein: row.protein,
  carbs: row.carbs,
  fat: row.fat,
  createdAt: row.created_at,
  servingG: row.serving_g,
  servingLabelAr: row.serving_label_ar,
  servingLabelEn: row.serving_label_en,
});

/** SQLite implementation. Parameterized statements only; sums in SQL (§7.5, §9.3). */
export const createSqliteLogsRepository = (db: SQLiteDatabase): LogsRepository => ({
  listByDate: async (date) => {
    const rows = await db.getAllAsync<LogRow>(
      `SELECT l.id, l.food_id, l.food_name_ar, l.food_name_en, l.meal_time, l.grams,
              l.kcal, l.protein, l.carbs, l.fat, l.created_at,
              f.serving_g, f.serving_label_ar, f.serving_label_en
         FROM food_logs l
         LEFT JOIN foods f ON f.id = l.food_id
        WHERE l.date = ?
        ORDER BY l.created_at ASC, l.rowid ASC`,
      [date],
    );
    return rows.map(toEntry);
  },

  dailyTotals: async (date) => {
    const row = await db.getFirstAsync<typeof EMPTY_TOTALS>(
      `SELECT COALESCE(SUM(kcal), 0) AS kcal, COALESCE(SUM(protein), 0) AS protein,
              COALESCE(SUM(carbs), 0) AS carbs, COALESCE(SUM(fat), 0) AS fat
         FROM food_logs WHERE date = ?`,
      [date],
    );
    return row ?? EMPTY_TOTALS;
  },

  loggedDates: async (from, to) => {
    const rows = await db.getAllAsync<{ date: string }>(
      'SELECT DISTINCT date FROM food_logs WHERE date BETWEEN ? AND ? ORDER BY date',
      [from, to],
    );
    return rows.map((r) => r.date);
  },
});
