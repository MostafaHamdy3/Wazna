import type { Language } from '@/shared/i18n';
import { localized } from '@/shared/lib/localized';

import type { BackupFoodLog, BackupWeight } from './backup.schema';
import type { CsvPart } from './export-options';
import type { CsvValue } from './csv';

/** One row of water.csv: the day's total. */
export interface WaterDayTotal {
  date: string;
  totalMl: number;
}

/** File name and header of each CSV (§20.5). Headers stay in English: they are column ids. */
export const CSV_FILES: Record<CsvPart, { fileName: string; header: readonly string[] }> = {
  foodLogs: {
    fileName: 'food_logs.csv',
    header: ['date', 'meal_time', 'food_name', 'grams', 'kcal', 'protein', 'carbs', 'fat'],
  },
  weight: { fileName: 'weight.csv', header: ['date', 'weight_kg'] },
  water: { fileName: 'water.csv', header: ['date', 'total_ml'] },
};

const oneDecimal = (n: number) => Math.round(n * 10) / 10;

export const foodLogCsvRow = (log: BackupFoodLog, language: Language): CsvValue[] => [
  log.date,
  log.mealTime,
  localized(log.nameAr, log.nameEn, language),
  oneDecimal(log.grams),
  Math.round(log.kcal),
  oneDecimal(log.protein),
  oneDecimal(log.carbs),
  oneDecimal(log.fat),
];

export const weightCsvRow = (entry: BackupWeight): CsvValue[] => [
  entry.date,
  oneDecimal(entry.weightKg),
];

export const waterCsvRow = (day: WaterDayTotal): CsvValue[] => [day.date, day.totalMl];
