import { keepNumeric, parseNumberInput } from '../numeric-input';

describe('parseNumberInput', () => {
  it.each([
    ['25', 25],
    [' 70.5 ', 70.5],
    ['٢٥', 25],
    ['٧٠٫٥', 70.5],
    ['70,5', 70.5],
    ['.5', 0.5],
  ])('parses %p', (raw, expected) => {
    expect(parseNumberInput(raw)).toBe(expected);
  });

  it.each(['', 'abc', '-5', '1.2.3', '7 0'])('rejects %p', (raw) => {
    expect(parseNumberInput(raw)).toBeNull();
  });
});

describe('keepNumeric', () => {
  it('keeps digits only for integers', () => {
    expect(keepNumeric('2a5.', false)).toBe('25');
  });

  it('keeps the first decimal separator only', () => {
    expect(keepNumeric('70.5.3', true)).toBe('70.53');
    expect(keepNumeric('٧٠٫٥x', true)).toBe('٧٠٫٥');
  });
});
