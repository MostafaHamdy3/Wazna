import { clamp, snap } from '../math';

describe('clamp', () => {
  it.each([
    [5, 0, 10, 5],
    [-1, 0, 10, 0],
    [11, 0, 10, 10],
  ])('clamp(%p, %p, %p) = %p', (v, min, max, expected) => {
    expect(clamp(v, min, max)).toBe(expected);
  });
});

describe('snap', () => {
  it('rounds to the step without float drift', () => {
    expect(snap(70.15, 0.1, 10, 250)).toBe(70.2);
    expect(snap(0.1 + 0.2, 0.1, 0, 1)).toBe(0.3);
  });

  it('clamps after snapping', () => {
    expect(snap(260, 1, 10, 250)).toBe(250);
    expect(snap(2, 0.5, 3, 10)).toBe(3);
  });
});
