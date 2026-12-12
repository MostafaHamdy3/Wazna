/** Kilograms of air above and below the drawn line. */
const PADDING_KG = 1;

export interface ChartScale {
  /** Bottom of the y axis. The chart subtracts it from every value. */
  yAxisOffset: number;
  /** Height of the y axis above the offset. */
  maxValue: number;
}

/** A y axis around the weights (whole kg), so small changes stay visible. */
export const weightChartScale = (values: readonly number[]): ChartScale => {
  if (values.length === 0) return { yAxisOffset: 0, maxValue: PADDING_KG * 2 };
  const low = Math.max(0, Math.floor(Math.min(...values)) - PADDING_KG);
  const high = Math.ceil(Math.max(...values)) + PADDING_KG;
  return { yAxisOffset: low, maxValue: high - low };
};
