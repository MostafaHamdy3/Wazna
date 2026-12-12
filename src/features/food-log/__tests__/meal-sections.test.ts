import type { MealTime } from '@/domain/nutrition';

import { entryAmount, entryName } from '../model/entry-display';
import type { LogEntry } from '../model/log-entry';
import { buildMealSections } from '../model/meal-sections';

const entry = (
  id: string,
  mealTime: MealTime,
  kcal: number,
  extra: Partial<LogEntry> = {},
): LogEntry => ({
  id,
  foodId: null,
  date: '2026-12-12',
  nameAr: 'أكلة',
  nameEn: 'Food',
  mealTime,
  grams: 100,
  kcal,
  protein: 0,
  carbs: 0,
  fat: 0,
  createdAt: 0,
  servingG: null,
  servingLabelAr: null,
  servingLabelEn: null,
  ...extra,
});

describe('buildMealSections', () => {
  it('always returns the 4 meals in order, empty on a first day', () => {
    const sections = buildMealSections([]);
    expect(sections.map((s) => s.mealTime)).toEqual(['breakfast', 'lunch', 'dinner', 'snack']);
    expect(sections.every((s) => s.entries.length === 0 && s.kcal === 0)).toBe(true);
  });

  it('groups entries per meal with kcal totals, keeping order', () => {
    const [breakfast, lunch, , snack] = buildMealSections([
      entry('a', 'snack', 105),
      entry('b', 'breakfast', 280),
      entry('c', 'breakfast', 167),
    ]);
    expect(breakfast).toMatchObject({ kcal: 447 });
    expect(breakfast?.entries.map((e) => e.id)).toEqual(['b', 'c']);
    expect(lunch?.entries).toHaveLength(0);
    expect(snack?.kcal).toBe(105);
  });
});

describe('entry display', () => {
  const withServing = (grams: number) =>
    entry('x', 'lunch', 0, {
      grams,
      servingG: 50,
      servingLabelAr: 'بيضة',
      servingLabelEn: '1 egg',
    });

  it('shows the serving label for one serving', () => {
    expect(entryAmount(withServing(50), 'ar')).toEqual({ kind: 'serving', label: 'بيضة' });
  });

  it('shows a serving count for half steps', () => {
    expect(entryAmount(withServing(75), 'en')).toEqual({
      kind: 'servings',
      count: 1.5,
      label: '1 egg',
    });
  });

  it('falls back to grams', () => {
    expect(entryAmount(withServing(60), 'ar')).toEqual({ kind: 'grams', grams: 60 });
    expect(entryAmount(entry('y', 'lunch', 0, { grams: 150.4 }), 'ar')).toEqual({
      kind: 'grams',
      grams: 150,
    });
  });

  it('falls back to the other language for names', () => {
    expect(entryName(entry('z', 'lunch', 0, { nameAr: null }), 'ar')).toBe('Food');
    expect(entryName(entry('z', 'lunch', 0, { nameEn: null }), 'en')).toBe('أكلة');
  });
});
