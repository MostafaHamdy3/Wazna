import { barChartMax, showsBarLabel } from '../model/bar-chart-layout';
import { buildReport } from '../model/build-report';
import { periodRange } from '../model/report-period';

const TARGETS = { kcal: 2000, protein: 100 };

describe('periodRange', () => {
  it('ends the current week today and pages back by whole periods', () => {
    const current = periodRange('week', 0, '2026-11-27');
    expect(current).toMatchObject({ from: '2026-11-21', to: '2026-11-27' });
    expect(current.days).toHaveLength(7);
    expect(periodRange('week', 1, '2026-11-27')).toMatchObject({
      from: '2026-11-14',
      to: '2026-11-20',
    });
  });

  it('uses 30 days for a month', () => {
    const month = periodRange('month', 0, '2026-11-30');
    expect(month).toMatchObject({ from: '2026-11-01', to: '2026-11-30' });
    expect(month.days).toHaveLength(30);
  });
});

describe('buildReport', () => {
  const { days } = periodRange('week', 0, '2026-11-27');

  const report = buildReport(
    {
      intake: [
        // On target (within ±10%), protein reached (≥ 90%).
        { date: '2026-11-22', kcal: 2100, protein: 95, carbs: 250, fat: 70 },
        // Over by 20%: not on target. Protein below 90%.
        { date: '2026-11-24', kcal: 2400, protein: 60, carbs: 300, fat: 90 },
        // Within the lower bound exactly (1800).
        { date: '2026-11-27', kcal: 1800, protein: 120, carbs: 180, fat: 60 },
      ],
      water: [
        { date: '2026-11-22', ml: 2000 },
        { date: '2026-11-24', ml: 1000 },
      ],
      weights: [
        { date: '2026-11-21', weightKg: 80 },
        { date: '2026-11-27', weightKg: 79.4 },
      ],
    },
    days,
    TARGETS,
  );

  it('averages over logged days only', () => {
    expect(report.kpis.avgKcal).toBe(2100);
    expect(report.kpis.avgProtein).toBeCloseTo(91.67, 2);
    expect(report.kpis.avgWaterMl).toBe(1500);
  });

  it('counts logged, on-target and protein days', () => {
    expect(report.kpis).toMatchObject({
      daysLogged: 3,
      totalDays: 7,
      daysOnTarget: 2,
      proteinDays: 2,
      weightChangeKg: -0.6,
    });
  });

  it('gives one bar per day, 0 for days without entries', () => {
    expect(report.kcalByDay).toEqual([0, 2100, 0, 2400, 0, 0, 1800]);
    expect(report.proteinByDay).toEqual([0, 95, 0, 60, 0, 0, 120]);
  });

  it('splits the period calories by macro and sums to 100', () => {
    const { protein, carbs, fat } = report.split;
    expect(protein + carbs + fat).toBe(100);
  });

  it('has no averages or weight change without data', () => {
    const empty = buildReport({ intake: [], water: [], weights: [] }, days, TARGETS);
    expect(empty.kpis).toMatchObject({
      avgKcal: null,
      avgProtein: null,
      avgWaterMl: null,
      weightChangeKg: null,
      daysLogged: 0,
    });
    expect(empty.split).toEqual({ protein: 0, carbs: 0, fat: 0 });
  });
});

describe('bar chart layout', () => {
  it('rounds the axis top above the bars and the target', () => {
    expect(barChartMax([2100, 2400, 1800], 2000)).toBe(2800);
    expect(barChartMax([0, 0], 120)).toBe(140);
    expect(barChartMax([], 0)).toBe(2);
  });

  it('labels every bar of a week and every 5th of a month', () => {
    expect(Array.from({ length: 7 }, (_, i) => showsBarLabel(i, 7)).every(Boolean)).toBe(true);
    const month = Array.from({ length: 30 }, (_, i) => showsBarLabel(i, 30));
    expect(month.filter(Boolean)).toHaveLength(7); // 0, 5, 10, 15, 20, 25 + the last day
  });
});
