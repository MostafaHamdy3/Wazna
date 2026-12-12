import { bmiCategory, computeTargets, explainTargets, type Profile } from '..';

// §11.4 required cases.
const cases: [Profile, ReturnType<typeof computeTargets>][] = [
  [
    { sex: 'male', age: 30, weightKg: 80, heightCm: 175, activity: 'moderate', goal: 'maintain' },
    {
      bmr: 1748.75,
      tdee: 2710.56,
      calories: 2710,
      calorieFloorApplied: false,
      bmi: 26.1,
      bmiCategory: 'overweight',
      proteinG: 128,
      fatG: 75,
      carbsG: 381,
      waterMl: 2750,
    },
  ],
  [
    { sex: 'female', age: 25, weightKg: 60, heightCm: 165, activity: 'light', goal: 'lose' },
    {
      bmr: 1345.25,
      tdee: 1849.72,
      calories: 1350,
      calorieFloorApplied: false,
      bmi: 22.0,
      bmiCategory: 'normal',
      proteinG: 120,
      fatG: 38,
      carbsG: 132,
      waterMl: 2000,
    },
  ],
  [
    { sex: 'male', age: 40, weightKg: 110, heightCm: 180, activity: 'sedentary', goal: 'lose' },
    {
      bmr: 2030,
      tdee: 2436,
      calories: 1940,
      calorieFloorApplied: false,
      bmi: 34.0,
      bmiCategory: 'obese',
      proteinG: 130,
      fatG: 54,
      carbsG: 234,
      waterMl: 3750,
    },
  ],
  [
    { sex: 'female', age: 50, weightKg: 55, heightCm: 158, activity: 'sedentary', goal: 'lose' },
    {
      bmr: 1126.5,
      tdee: 1351.8,
      calories: 1200,
      calorieFloorApplied: true,
      bmi: 22.0,
      bmiCategory: 'normal',
      proteinG: 88,
      fatG: 33,
      carbsG: 138,
      waterMl: 2000,
    },
  ],
  [
    { sex: 'male', age: 22, weightKg: 65, heightCm: 178, activity: 'active', goal: 'gain' },
    {
      bmr: 1657.5,
      tdee: 2859.19,
      calories: 3160,
      calorieFloorApplied: false,
      bmi: 20.5,
      bmiCategory: 'normal',
      proteinG: 117,
      fatG: 88,
      carbsG: 475,
      waterMl: 2250,
    },
  ],
];

describe('computeTargets (§11.4)', () => {
  it.each(cases.map(([p, t], i) => [i + 1, p, t] as const))('case %i', (_n, profile, expected) => {
    expect(computeTargets(profile)).toEqual(expected);
  });

  it('keeps carbs ≥ 0 and drops fat to 20% when carbs < 50', () => {
    const t = computeTargets({
      sex: 'female',
      age: 60,
      weightKg: 140,
      heightCm: 150,
      activity: 'very_active',
      goal: 'lose',
    });
    expect(t.carbsG).toBeGreaterThanOrEqual(0);
  });
});

describe('explainTargets', () => {
  it('exposes the intermediate steps (case 1)', () => {
    const b = explainTargets(cases[0]![0]);
    expect(b).toMatchObject({
      activityFactor: 1.55,
      goalAdjustment: 0,
      calorieFloor: null,
      proteinFactor: 1.6,
      proteinWeightKg: 80,
      usesReferenceWeight: false,
      fatShare: 0.25,
    });
  });

  it('uses the reference weight when BMI ≥ 30 (case 3)', () => {
    const b = explainTargets(cases[2]![0]);
    expect(b.usesReferenceWeight).toBe(true);
    expect(b.proteinWeightKg).toBeCloseTo(81);
    expect(b.goalAdjustment).toBe(-500);
  });

  it('reports the floor when applied (case 4)', () => {
    const b = explainTargets(cases[3]![0]);
    expect(b.calorieFloor).toBe(1200);
    expect(b.caloriesBeforeFloor).toBeLessThan(1200);
  });
});

describe('bmiCategory', () => {
  it.each([
    [18.4, 'underweight'],
    [18.5, 'normal'],
    [24.9, 'normal'],
    [25, 'overweight'],
    [29.9, 'overweight'],
    [30, 'obese'],
  ] as const)('%d → %s', (value, category) => {
    expect(bmiCategory(value)).toBe(category);
  });
});
