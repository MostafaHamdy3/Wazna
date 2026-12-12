import { buildRulerScale, positionOf, UNIT_PX } from '../ruler-geometry';

describe('ruler geometry', () => {
  it('places values in the reading direction', () => {
    expect(positionOf(12, 10, 20, false)).toBe(2 * UNIT_PX);
    expect(positionOf(12, 10, 20, true)).toBe(8 * UNIT_PX);
  });

  it('labels every N units and draws a tick per unit', () => {
    const scale = buildRulerScale(10, 20, 5, false);
    expect(scale.span).toBe(10 * UNIT_PX);
    expect(scale.labels.map((l) => l.value)).toEqual([10, 15, 20]);
    expect(scale.majorPath.match(/M/g)).toHaveLength(3);
    expect(scale.minorPath.match(/M/g)).toHaveLength(8);
  });
});
