import { gramsForServings, initialAmount, parseGrams } from '../model/food-amount';

describe('amount (S1, S4)', () => {
  it('converts servings to grams', () => {
    expect(gramsForServings(1.5, 350)).toBe(525);
  });

  it('accepts grams only within 1–5000', () => {
    expect(parseGrams('150')).toBe(150);
    expect(parseGrams('٢٥٠')).toBe(250);
    expect(parseGrams('0')).toBeNull();
    expect(parseGrams('6000')).toBeNull();
    expect(parseGrams('abc')).toBeNull();
  });

  it('starts a new log at 1 serving', () => {
    expect(initialAmount(250)).toEqual({ mode: 'servings', servings: 1, gramsText: '' });
  });

  it('starts an edit in servings when the grams are a half-step of the serving', () => {
    expect(initialAmount(100, 150)).toEqual({ mode: 'servings', servings: 1.5, gramsText: '' });
    expect(initialAmount(350, 350)).toMatchObject({ mode: 'servings', servings: 1 });
  });

  it('starts an edit in grams otherwise', () => {
    expect(initialAmount(100, 130)).toEqual({ mode: 'grams', servings: 1, gramsText: '130' });
    expect(initialAmount(0, 80)).toMatchObject({ mode: 'grams', gramsText: '80' });
    expect(initialAmount(10, 500)).toMatchObject({ mode: 'grams' }); // 50 servings > max
  });
});
