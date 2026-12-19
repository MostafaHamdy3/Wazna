/**
 * Horizontal layout for the weight line (react-native-gifted-charts LineChart).
 *
 * In RTL the library mirrors the line's SVG (`scaleX: -1`) but not the date labels, and it mirrors
 * around a width of `initialSpacing + n × spacing + endSpacing` (one spacing more than the line).
 * Our chart runs left → right in both languages (§16), so in RTL we hand it the values reversed
 * and an `endSpacing` that puts the mirror axis at the center of the line: point i then lands
 * back on slot i, under its own label.
 */
export interface LineLayout {
  spacing: number;
  initialSpacing: number;
  endSpacing: number;
  /**
   * Length of the x axis and the rules. The library defaults it to `width + endSpacing`, which the
   * RTL `endSpacing` would shorten, so it is set to the LTR length in both directions.
   */
  axisLength: number;
}

export const weightLineLayout = (
  plotWidth: number,
  pointCount: number,
  edge: number,
  mirrored: boolean,
): LineLayout => {
  const spacing = pointCount > 1 ? Math.max(0, plotWidth - edge * 2) / (pointCount - 1) : 0;
  return {
    spacing,
    initialSpacing: edge,
    endSpacing: mirrored ? edge - spacing : edge,
    axisLength: plotWidth + edge,
  };
};

/** Values in the order the library should draw them (reversed when it mirrors the SVG). */
export const lineValueOrder = <T>(items: readonly T[], mirrored: boolean): T[] =>
  mirrored ? [...items].reverse() : [...items];

/**
 * Whether point `index` gets its weight + date label. Every point is labeled when the labels fit
 * side by side; otherwise every n-th one, counted back from the latest weigh-in so it is always
 * labeled and the labels never overlap.
 */
export const isLabeledPoint = (
  index: number,
  pointCount: number,
  spacing: number,
  labelWidth: number,
): boolean => {
  const every = spacing > 0 ? Math.max(1, Math.ceil(labelWidth / spacing)) : pointCount;
  return (pointCount - 1 - index) % every === 0;
};

/**
 * Converts between the library's data index and the point (slot) index. They differ only when
 * the library mirrors the SVG: data item i is then drawn on slot n − 1 − i. The same formula
 * works both ways. Labels aren't mirrored, so they need no conversion.
 */
export const lineDataIndex = (index: number, pointCount: number, mirrored: boolean): number =>
  mirrored ? pointCount - 1 - index : index;
