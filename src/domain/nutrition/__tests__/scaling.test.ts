import { mealTimeAt } from '../meal-time';
import { hasKcalMismatch, macroSplit, per100g, scale } from '../scaling';

const koshary = { kcal: 160, protein: 5, carbs: 28, fat: 3.5 };

describe('scale (§11.3)', () => {
  it('returns zeros at 0 g', () => {
    expect(scale(koshary, 0)).toEqual({ kcal: 0, protein: 0, carbs: 0, fat: 0 });
  });

  it('halves at 50 g', () => {
    expect(scale(koshary, 50)).toEqual({ kcal: 80, protein: 2.5, carbs: 14, fat: 1.8 });
  });

  it('scales up at 250 g, 1 decimal', () => {
    expect(scale(koshary, 250)).toEqual({ kcal: 400, protein: 12.5, carbs: 70, fat: 8.8 });
  });

  it('treats negative grams as 0', () => {
    expect(scale(koshary, -10).kcal).toBe(0);
  });
});

describe('per100g', () => {
  it('converts one serving to per 100 g', () => {
    expect(per100g({ kcal: 380, protein: 32, carbs: 28, fat: 14 }, 200)).toEqual({
      kcal: 190,
      protein: 16,
      carbs: 14,
      fat: 7,
    });
  });

  it('returns zeros for a 0 g serving', () => {
    expect(per100g(koshary, 0).kcal).toBe(0);
  });
});

describe('macroSplit', () => {
  it('splits calories 4/4/9 and sums to 100', () => {
    const split = macroSplit({ kcal: 560, protein: 17.5, carbs: 98, fat: 12.3 });
    // 70 + 392 + 110.7 kcal → 12.2% / 68.4% / rest
    expect(split).toEqual({ protein: 12, carbs: 68, fat: 20 });
    expect(split.protein + split.carbs + split.fat).toBe(100);
  });

  it('is all zeros without macros', () => {
    expect(macroSplit({ kcal: 0, protein: 0, carbs: 0, fat: 0 })).toEqual({
      protein: 0,
      carbs: 0,
      fat: 0,
    });
  });
});

describe('hasKcalMismatch (S3 soft warning)', () => {
  it('passes when kcal match the macros within 20%', () => {
    expect(hasKcalMismatch({ kcal: 380, protein: 32, carbs: 28, fat: 14 })).toBe(false); // 366
  });

  it('warns when the gap is above 20%', () => {
    expect(hasKcalMismatch({ kcal: 500, protein: 10, carbs: 10, fat: 5 })).toBe(true); // 125
  });

  it('warns when kcal are 0 but macros are not', () => {
    expect(hasKcalMismatch({ kcal: 0, protein: 10, carbs: 0, fat: 0 })).toBe(true);
    expect(hasKcalMismatch({ kcal: 0, protein: 0, carbs: 0, fat: 0 })).toBe(false);
  });
});

describe('mealTimeAt (§15 step 2)', () => {
  it.each([
    [4, 'snack'],
    [5, 'breakfast'],
    [10, 'breakfast'],
    [11, 'lunch'],
    [15, 'lunch'],
    [16, 'snack'],
    [17, 'snack'],
    [18, 'dinner'],
    [22, 'dinner'],
    [23, 'snack'],
  ])('hour %i → %s', (hour, meal) => {
    expect(mealTimeAt(hour)).toBe(meal);
  });
});
