import type { MealTime } from '@/domain/nutrition';
import type { DateKey } from '@/shared/lib/date';

/** One food_logs row (+ the food's serving, when the food still exists). */
export interface LogEntry {
  id: string;
  foodId: string | null;
  date: DateKey;
  nameAr: string | null;
  nameEn: string | null;
  mealTime: MealTime;
  grams: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  createdAt: number;
  servingG: number | null;
  servingLabelAr: string | null;
  servingLabelEn: string | null;
}
