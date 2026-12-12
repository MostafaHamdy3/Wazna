import { EMPTY_TOTALS } from '../daily-progress';
import { suggestFoods, type SuggestionCandidate } from '../suggestions';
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

const food = (
  id: string,
  kcal: number,
  protein: number,
  carbs: number,
  fat: number,
  extra: Partial<SuggestionCandidate> = {},
): SuggestionCandidate => ({
  id,
  serving: { kcal, protein, carbs, fat },
  isFavorite: false,
  loggedToday: false,
  ...extra,
});

const tuna = food('tuna', 139, 31, 0, 1);
const cottage = food('cottage', 90, 14, 3, 2);
const koshary = food('koshary', 560, 17, 98, 12);
const rice = food('rice', 195, 4, 43, 0.5);

const run = (candidates: SuggestionCandidate[], consumed = EMPTY_TOTALS, limit = 10) =>
  suggestFoods({ targets, consumed, mealTime: 'lunch', candidates, limit });

const ids = (result: ReturnType<typeof run>) =>
  result.status === 'ready' ? result.items.map((s) => s.id) : null;

describe('suggestFoods', () => {
  it('is done with nothing suggested when fewer than 100 kcal are left', () => {
    const result = run([cottage], { kcal: 2620, protein: 100, carbs: 300, fat: 60 });
    expect(result.status).toBe('done');
    expect(result.remaining.kcal).toBe(90);
  });

  it('prefers protein while a lot of protein is left', () => {
    expect(ids(run([rice, koshary, tuna, cottage]))).toEqual([
      'tuna',
      'cottage',
      'koshary',
      'rice',
    ]);
  });

  it('never suggests a serving that passes any remaining target', () => {
    // 400 kcal left, but only 10 g protein and 5 g fat.
    const consumed = { kcal: 2310, protein: 118, carbs: 200, fat: 70 };
    expect(ids(run([tuna, cottage, koshary, rice], consumed))).toEqual(['rice']);
  });

  it('returns an empty list when nothing fits', () => {
    const consumed = { kcal: 2400, protein: 128, carbs: 381, fat: 75 };
    expect(run([tuna, rice], consumed)).toEqual({
      status: 'ready',
      remaining: { kcal: 310, protein: 0, carbs: 0, fat: 0 },
      items: [],
    });
  });

  it('scores by calories when protein is mostly covered', () => {
    // 900 kcal left → lunch budget 900; protein left 10 g (< 20% of 128).
    const consumed = { kcal: 1810, protein: 118, carbs: 200, fat: 40 };
    const big = food('big', 800, 5, 150, 15);
    const small = food('small', 150, 2, 30, 2);
    expect(ids(run([small, big], consumed))).toEqual(['big', 'small']);
  });

  it('boosts favorites and lowers foods already logged today', () => {
    const a = food('a', 200, 10, 30, 5);
    const b = food('b', 200, 10, 30, 5);
    expect(ids(run([b, a]))).toEqual(['a', 'b']);
    expect(ids(run([a, { ...b, isFavorite: true }]))).toEqual(['b', 'a']);
    expect(ids(run([{ ...a, loggedToday: true }, b]))).toEqual(['b', 'a']);
  });

  it('gives each item one reason', () => {
    const result = run([tuna, food('fav', 300, 5, 50, 8, { isFavorite: true }), rice, cottage]);
    const reasons = result.status === 'ready' ? result.items.map((s) => [s.id, s.reason]) : [];
    expect(Object.fromEntries(reasons)).toEqual({
      tuna: 'high_protein',
      fav: 'favorite',
      rice: 'fits_calories',
      cottage: 'high_protein',
    });
  });

  it('marks low-calorie servings as light', () => {
    const cucumber = food('cucumber', 15, 0.7, 3, 0.1);
    const result = run([cucumber]);
    expect(result.status === 'ready' && result.items[0]?.reason).toBe('light');
  });

  it('respects the limit', () => {
    expect(ids(run([tuna, cottage, koshary, rice], EMPTY_TOTALS, 3))).toHaveLength(3);
  });
});
