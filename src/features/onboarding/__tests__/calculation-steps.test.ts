import { explainTargets, type Profile } from '@/domain/nutrition';
import { i18n, initI18n } from '@/shared/i18n';

import { buildCalculationSteps } from '../model/calculation-steps';

const profile: Profile = {
  sex: 'male',
  age: 40,
  heightCm: 180,
  weightKg: 110,
  activity: 'sedentary',
  goal: 'lose',
};

beforeAll(() => {
  initI18n('en');
});

const build = (p: Profile) => buildCalculationSteps(p, explainTargets(p), i18n.t);

describe('buildCalculationSteps', () => {
  it('lists every step in order', () => {
    expect(build(profile).map((s) => s.key)).toEqual([
      'bmr',
      'tdee',
      'calories',
      'protein',
      'fat',
      'carbs',
      'water',
      'bmi',
    ]);
  });

  it("uses the user's numbers (§11.4 case 3)", () => {
    const steps = Object.fromEntries(build(profile).map((s) => [s.key, s]));
    expect(steps.bmr?.math).toEqual([
      '10',
      '×',
      '110',
      '+',
      '6.25',
      '×',
      '180',
      '−',
      '5',
      '×',
      '40',
      '+',
      '5',
    ]);
    expect(steps.bmr?.result[0]).toBe('2,030');
    expect(steps.calories?.math).toEqual(['2,436', '−', '500']);
    expect(steps.protein?.math).toEqual(['81', '×', '1.6']);
    expect(steps.protein?.note).toBeDefined(); // reference weight (BMI ≥ 30)
    expect(steps.carbs?.result[0]).toBe('234');
    expect(steps.water?.result[0]).toBe('3,750');
  });

  it('shows the floor note when the floor applies', () => {
    const floored = build({ ...profile, sex: 'female', age: 50, heightCm: 158, weightKg: 55 });
    const calories = floored.find((s) => s.key === 'calories');
    expect(calories?.result[0]).toBe('1,200');
    expect(calories?.note).toContain('1,200');
  });
});
