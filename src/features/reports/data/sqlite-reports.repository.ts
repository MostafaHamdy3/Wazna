import type { SQLiteDatabase } from 'expo-sqlite';

import type { DayIntake, DayWater, DayWeight } from '../model/report-data';
import type { ReportsRepository } from './reports.repository';

interface WeightRow {
  date: string;
  weight_kg: number;
}

/**
 * SQLite implementation. Parameterized statements only (§9.3). Each query is a range on an
 * indexed `date` column (idx_logs_date, idx_water_date, weight_logs' primary key).
 */
export const createSqliteReportsRepository = (db: SQLiteDatabase): ReportsRepository => ({
  summary: async (from, to) => {
    const [intake, water, weights] = await Promise.all([
      db.getAllAsync<DayIntake>(
        `SELECT date, SUM(kcal) AS kcal, SUM(protein) AS protein, SUM(carbs) AS carbs, SUM(fat) AS fat
         FROM food_logs WHERE date BETWEEN ? AND ?
         GROUP BY date ORDER BY date`,
        [from, to],
      ),
      db.getAllAsync<DayWater>(
        `SELECT date, SUM(ml) AS ml FROM water_logs WHERE date BETWEEN ? AND ?
         GROUP BY date ORDER BY date`,
        [from, to],
      ),
      db.getAllAsync<WeightRow>(
        'SELECT date, weight_kg FROM weight_logs WHERE date BETWEEN ? AND ? ORDER BY date',
        [from, to],
      ),
    ]);
    const dayWeights: DayWeight[] = weights.map((row) => ({
      date: row.date,
      weightKg: row.weight_kg,
    }));
    return { intake, water, weights: dayWeights };
  },
});
