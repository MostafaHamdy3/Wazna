/** Headroom above the tallest bar or the target line. */
const HEADROOM = 1.15;
/** In a 30-day chart only every 5th day gets a date label. */
const MONTH_LABEL_EVERY = 5;
/** Up to this many bars, every bar gets a label. */
const LABEL_EVERY_BAR_UP_TO = 7;

/** Top of the y axis: above every bar and the target, rounded up to a round number. */
export const barChartMax = (values: readonly number[], target: number): number => {
  const top = Math.max(target, ...values, 1) * HEADROOM;
  const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(top)) - 1);
  return Math.ceil(top / magnitude) * magnitude;
};

/** Whether bar `index` of `count` shows its date label (the last bar always does). */
export const showsBarLabel = (index: number, count: number): boolean =>
  count <= LABEL_EVERY_BAR_UP_TO || index % MONTH_LABEL_EVERY === 0 || index === count - 1;
