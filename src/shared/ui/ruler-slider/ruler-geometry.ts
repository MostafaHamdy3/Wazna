/** Distance between two 1-unit ticks. */
export const UNIT_PX = 10;
export const LABEL_WIDTH = 36;
export const RULER_HEIGHT = 96;
export const THUMB_SIZE = 32;
export const THUMB_TOP = 40;

export interface RulerScaleShape {
  /** Width of the whole strip in px. */
  span: number;
  majorPath: string;
  minorPath: string;
  /** Labelled values with their x position. */
  labels: { value: number; x: number }[];
}

/** x of a value on the strip. Values grow in the reading direction. */
export const positionOf = (value: number, min: number, max: number, rtl: boolean) =>
  (rtl ? max - value : value - min) * UNIT_PX;

/**
 * All ticks as two SVG paths (instead of one native view per unit) plus the label positions.
 * Pure: computed once per (min, max, labelEvery, rtl).
 */
export const buildRulerScale = (
  min: number,
  max: number,
  labelEvery: number,
  rtl: boolean,
): RulerScaleShape => {
  let majorPath = '';
  let minorPath = '';
  const labels: RulerScaleShape['labels'] = [];
  for (let value = min; value <= max; value += 1) {
    const x = positionOf(value, min, max, rtl);
    if (value % labelEvery === 0) {
      majorPath += `M${x} 45V67`;
      labels.push({ value, x });
    } else {
      minorPath += `M${x} 51V61`;
    }
  }
  return { span: (max - min) * UNIT_PX, majorPath, minorPath, labels };
};
