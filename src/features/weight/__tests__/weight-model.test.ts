import { WEIGHT_CHART_SECTIONS, weightChartScale } from '../model/chart-scale';
import {
  isLabeledPoint,
  lineDataIndex,
  lineValueOrder,
  weightLineLayout,
} from '../model/line-layout';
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
  it('fits the weights tightly in whole-kg sections', () => {
    // The bug report: 70.3–72.6 kg drew 68–76, so the line looked flat.
    expect(weightChartScale([72.6, 72.1, 71.6, 71, 70.3])).toEqual({
      yAxisOffset: 69,
      maxValue: 4,
    });
    expect(weightChartScale([79.5, 82.2])).toEqual({ yAxisOffset: 79, maxValue: 4 });
  });

  it('keeps a margin so no point sits on the axis or the top rule', () => {
    // 70 exactly would touch the bottom with a 1 kg step, so it widens.
    const { yAxisOffset, maxValue } = weightChartScale([70, 73]);
    expect(yAxisOffset).toBeLessThan(70);
    expect(yAxisOffset + maxValue).toBeGreaterThan(73);
  });

  it('uses bigger whole-kg sections for a wide spread', () => {
    // 15 kg needs 5 kg sections: 58, 63, 68, 73, 78.
    expect(weightChartScale([60, 75])).toEqual({ yAxisOffset: 58, maxValue: 20 });
  });

  it('always splits into whole-kg sections', () => {
    const { maxValue } = weightChartScale([70.5, 71, 71.5, 72, 72.5]);
    expect(maxValue % WEIGHT_CHART_SECTIONS).toBe(0);
  });

  it('never goes below zero', () => {
    expect(weightChartScale([0.5]).yAxisOffset).toBe(0);
  });
});

describe('isLabeledPoint', () => {
  const labeled = (count: number, spacing: number) =>
    Array.from({ length: count }, (_, i) => i).filter((i) => isLabeledPoint(i, count, spacing, 60));

  it('labels every point when the labels fit', () => {
    expect(labeled(5, 70)).toEqual([0, 1, 2, 3, 4]);
  });

  it('thins the labels from the latest point back when they would overlap', () => {
    expect(labeled(10, 25)).toEqual([0, 3, 6, 9]);
    expect(labeled(9, 25)).toEqual([2, 5, 8]);
  });

  it('labels a single point', () => {
    expect(labeled(1, 0)).toEqual([0]);
  });
});

describe('weightLineLayout', () => {
  // The library mirrors the SVG around initialSpacing + n × spacing + endSpacing.
  const mirror = (x: number, n: number, l: ReturnType<typeof weightLineLayout>) =>
    l.initialSpacing + n * l.spacing + l.endSpacing - x;
  const slot = (i: number, l: ReturnType<typeof weightLineLayout>) =>
    l.initialSpacing + i * l.spacing;

  it('spreads the points edge to edge', () => {
    const layout = weightLineLayout(300, 5, 12, false);
    expect(layout).toEqual({ spacing: 69, initialSpacing: 12, endSpacing: 12, axisLength: 312 });
    expect(slot(4, layout)).toBe(288);
  });

  it('in RTL, puts drawn point i back on slot n-1-i after the mirror', () => {
    const n = 5;
    const layout = weightLineLayout(300, n, 12, true);
    for (let i = 0; i < n; i++) {
      expect(mirror(slot(i, layout), n, layout)).toBeCloseTo(slot(n - 1 - i, layout));
    }
    // The axis and rules keep their LTR length.
    expect(layout.axisLength).toBe(weightLineLayout(300, n, 12, false).axisLength);
  });

  it('keeps a single point at the start edge', () => {
    const layout = weightLineLayout(300, 1, 12, true);
    expect(mirror(slot(0, layout), 1, layout)).toBe(12);
  });
});

describe('lineValueOrder', () => {
  it('reverses only when mirrored, without touching the input', () => {
    const input = [1, 2, 3];
    expect(lineValueOrder(input, true)).toEqual([3, 2, 1]);
    expect(lineValueOrder(input, false)).toEqual([1, 2, 3]);
    expect(input).toEqual([1, 2, 3]);
  });
});

describe('lineDataIndex', () => {
  it('keeps the index when the chart is not mirrored', () => {
    expect(lineDataIndex(1, 5, false)).toBe(1);
  });

  it('maps a tapped slot to its point when the library mirrors the line (RTL)', () => {
    // The bug report: tapping day 10 (slot 1 of 5) selected day 16 (slot 3).
    expect(lineDataIndex(3, 5, true)).toBe(1);
    expect(lineDataIndex(1, 5, true)).toBe(3);
    expect(lineDataIndex(2, 5, true)).toBe(2);
  });
});
