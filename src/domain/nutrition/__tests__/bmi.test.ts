import { BMI_THRESHOLDS, bmi, bmiCategory, referenceWeightKg } from '../bmi';

describe('bmi', () => {
  it('rounds to one decimal', () => {
    expect(bmi(80, 175)).toBe(26.1);
  });

  it('maps each threshold to the next category (upper bound exclusive)', () => {
    expect(bmiCategory(BMI_THRESHOLDS.underweight - 0.1)).toBe('underweight');
    expect(bmiCategory(BMI_THRESHOLDS.underweight)).toBe('normal');
    expect(bmiCategory(BMI_THRESHOLDS.normal)).toBe('overweight');
    expect(bmiCategory(BMI_THRESHOLDS.overweight)).toBe('obese');
  });

  it('reference weight is 25 × m²', () => {
    expect(referenceWeightKg(180)).toBeCloseTo(81);
  });
});
