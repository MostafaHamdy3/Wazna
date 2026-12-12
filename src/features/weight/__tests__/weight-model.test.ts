import { weightChartScale } from '../model/chart-scale';
import { downsample } from '../model/downsample';
import { roundKg } from '../model/weight-entry';
import { weightRangeStart } from '../model/weight-range';
import { isTowardGoal, summarizeWeight } from '../model/weight-summary';

describe('downsample', () => {
  const items = Array.from({ length: 500 }, (_, i) => i);

  it('keeps short lists as they are', () => {
    expect(downsample([1, 2, 3], 120)).toEqual([1, 2, 3]);
  });

  it('caps long lists and keeps the first and last items', () => {
    const result = downsample(items, 120);
    expect(result).toHaveLength(120);
    expect(result[0]).toBe(0);
    expect(result[119]).toBe(499);
    // Strictly increasing: evenly spaced, no duplicates.
    expect(result.every((v, i) => i === 0 || v > (result[i - 1] ?? -1))).toBe(true);
  });

  it('keeps only the last item when max is 1', () => {
    expect(downsample(items, 1)).toEqual([499]);
  });
});

describe('summarizeWeight', () => {
  it('compares the latest weigh-in with the first', () => {
    expect(
      summarizeWeight({ date: '2026-11-01', weightKg: 82 }, { date: '2026-11-20', weightKg: 79.5 }),
    ).toEqual({
      currentKg: 79.5,
      latestDate: '2026-11-20',
      startKg: 82,
      startDate: '2026-11-01',
      changeKg: -2.5,
      trend: 'down',
    });
  });

  it('is flat with a single weigh-in and null with none', () => {
    const one = { date: '2026-11-01', weightKg: 80 };
    expect(summarizeWeight(one, one)?.trend).toBe('flat');
    expect(summarizeWeight(null, null)).toBeNull();
  });

  it('rounds away float drift', () => {
    expect(roundKg(80.3 - 80.1)).toBe(0.2);
  });
});

describe('isTowardGoal', () => {
  it('follows the goal direction', () => {
    expect(isTowardGoal('down', 'lose')).toBe(true);
    expect(isTowardGoal('up', 'lose')).toBe(false);
    expect(isTowardGoal('up', 'gain')).toBe(true);
    expect(isTowardGoal('down', 'maintain')).toBeNull();
    expect(isTowardGoal('flat', 'lose')).toBeNull();
  });
});

describe('weightRangeStart', () => {
  it('covers the range including today', () => {
    expect(weightRangeStart('30', '2026-11-30')).toBe('2026-11-01');
    expect(weightRangeStart('90', '2026-11-30')).toBe('2026-09-02');
    expect(weightRangeStart('all', '2026-11-30')).toBeNull();
  });
});

describe('weightChartScale', () => {
  it('pads the axis by 1 kg around whole kilograms', () => {
    expect(weightChartScale([79.5, 82.2])).toEqual({ yAxisOffset: 78, maxValue: 6 });
  });

  it('never goes below zero', () => {
    expect(weightChartScale([0.5]).yAxisOffset).toBe(0);
  });
});
