import { bmiMarkerPercent } from '../model/bmi-visuals';

describe('bmiMarkerPercent', () => {
  it.each([
    [15, 'underweight', 0],
    [18.5, 'normal', 25],
    [21.75, 'normal', 37.5],
    [30, 'obese', 75],
    [55, 'obese', 100],
    [10, 'underweight', 0],
  ] as const)('BMI %p (%s) → %p%%', (bmi, category, expected) => {
    expect(bmiMarkerPercent(bmi, category)).toBeCloseTo(expected);
  });
});
