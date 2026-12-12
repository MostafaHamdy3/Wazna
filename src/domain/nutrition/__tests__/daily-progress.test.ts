import { dailyProgress, waterGlasses } from '../daily-progress';
import { computeTargets } from '../targets';

// Sample user from SCREENS.md: 2,710 kcal · P 128 · C 381 · F 75.
const targets = computeTargets({
  sex: 'male',
  age: 30,
  heightCm: 175,
  weightKg: 80,
  activity: 'moderate',
  goal: 'maintain',
});

describe('dailyProgress', () => {
  it('matches the T1 design numbers', () => {
    const p = dailyProgress(targets, { kcal: 1361, protein: 100, carbs: 181, fat: 28 });
    expect(p.remainingKcal).toBe(1349);
    expect(p.isOver).toBe(false);
    expect(p.kcal.ratio).toBeCloseTo(0.502, 3);
    expect(Math.round(p.protein.ratio * 100)).toBe(78);
    expect(Math.round(p.carbs.ratio * 100)).toBe(48);
    expect(Math.round(p.fat.ratio * 100)).toBe(37);
  });

  it('goes negative over the target', () => {
    const p = dailyProgress(targets, { kcal: 2830, protein: 0, carbs: 0, fat: 0 });
    expect(p.remainingKcal).toBe(-120);
    expect(p.isOver).toBe(true);
    expect(p.kcal.ratio).toBeGreaterThan(1);
  });

  it('is zero on an empty day', () => {
    const p = dailyProgress(targets, { kcal: 0, protein: 0, carbs: 0, fat: 0 });
    expect(p.remainingKcal).toBe(targets.calories);
    expect(p.protein.ratio).toBe(0);
  });
});

describe('waterGlasses', () => {
  it('rounds the target up and the drunk glasses down', () => {
    expect(waterGlasses(2750, 250, 1500)).toEqual({ total: 11, filled: 6 });
    expect(waterGlasses(2000, 300, 400)).toEqual({ total: 7, filled: 1 });
  });

  it('caps filled glasses at the total', () => {
    expect(waterGlasses(2000, 250, 5000)).toEqual({ total: 8, filled: 8 });
  });

  it('handles empty input', () => {
    expect(waterGlasses(2000, 0, 500)).toEqual({ total: 0, filled: 0 });
    expect(waterGlasses(0, 250, 0)).toEqual({ total: 0, filled: 0 });
  });
});
