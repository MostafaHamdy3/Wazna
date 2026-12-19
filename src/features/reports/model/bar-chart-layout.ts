/** Headroom above the tallest bar or the target line. */
const HEADROOM = 1.15;
/** Narrowest day slot (bar + gap): wide enough for a two-digit date label under every bar. */
export const MIN_BAR_SLOT = 28;

/** Top of the y axis: above every bar and the target, rounded up to a round number. */
export const barChartMax = (values: readonly number[], target: number): number => {
  const top = Math.max(target, ...values, 1) * HEADROOM;
  const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(top)) - 1);
  return Math.ceil(top / magnitude) * magnitude;
};

/**
 * Width of one day's slot: the bars share the plot width, but never get narrower than
 * {@link MIN_BAR_SLOT}. When they would, the chart scrolls sideways instead (a 30-day month).
 */
export const barSlotWidth = (plotWidth: number, count: number): number =>
  Math.max(plotWidth / Math.max(count, 1), MIN_BAR_SLOT);
