import { proteinPlan, splitFatAndCarbs } from '../macros';

describe('splitFatAndCarbs', () => {
  it('uses 25% fat when carbs stay ≥ 50 g', () => {
    expect(splitFatAndCarbs(2710, 128)).toEqual({ fatG: 75, carbsG: 381, fatShare: 0.25 });
  });

  it('drops fat to 20% and keeps positive carbs', () => {
    expect(splitFatAndCarbs(1200, 230)).toEqual({ fatG: 27, carbsG: 9, fatShare: 0.2 });
  });

  it('drops fat to 20% when carbs would fall below 50 g', () => {
    // 1200 kcal, 300 g protein → carbs negative at 25% fat
    const split = splitFatAndCarbs(1200, 300);
    expect(split.fatShare).toBe(0.2);
    expect(split.fatG).toBe(27);
    expect(split.carbsG).toBe(0); // clamped at 0
  });
});

describe('proteinPlan', () => {
  it('uses the reference weight when BMI ≥ 30', () => {
    const plan = proteinPlan({
      weightKg: 110,
      heightCm: 180,
      bmi: 34,
      activity: 'sedentary',
      goal: 'lose',
    });
    expect(plan.usesReferenceWeight).toBe(true);
    expect(plan.proteinG).toBe(130);
  });

  it('uses actual weight and the active factor otherwise', () => {
    const plan = proteinPlan({
      weightKg: 80,
      heightCm: 175,
      bmi: 26.1,
      activity: 'moderate',
      goal: 'maintain',
    });
    expect(plan).toEqual({ proteinG: 128, factor: 1.6, weightKg: 80, usesReferenceWeight: false });
  });
});
