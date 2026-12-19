/** Horizontal rules on the weight chart. */
export const WEIGHT_CHART_SECTIONS = 4;

/** Free room kept above the highest and below the lowest weigh-in, as a share of one section. */
const MARGIN_SECTIONS = 0.1;

export interface ChartScale {
  /** Bottom of the y axis. The chart subtracts it from every value. */
  yAxisOffset: number;
  /** Height of the y axis above the offset. */
  maxValue: number;
}

/**
 * The tightest y axis around the weights: the smallest whole-kg section that fits them (so every
 * label is a whole kg) and the line as centered as that allows, so a change of a few hundred
 * grams is still visible.
 */
export const weightChartScale = (values: readonly number[]): ChartScale => {
  if (values.length === 0) return { yAxisOffset: 0, maxValue: WEIGHT_CHART_SECTIONS };
  const min = Math.min(...values);
  const max = Math.max(...values);
  const center = (min + max) / 2;

  // Real weights fit within a few steps; `step >= max` only stops the loop for odd values.
  for (let step = 1; ; step++) {
    const margin = step * MARGIN_SECTIONS;
    const range = step * WEIGHT_CHART_SECTIONS;
    // Every whole-kg offset that keeps both ends inside with their margin.
    const lowest = Math.ceil(max + margin - range);
    const highest = Math.floor(min - margin);
    if (lowest <= highest || step >= max) {
      const centered = Math.round(center - range / 2);
      const offset = Math.min(highest, Math.max(lowest, centered));
      return { yAxisOffset: Math.max(0, offset), maxValue: range };
    }
  }
};
