/** Limits `value` to [min, max]. */
export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** Rounds to the nearest `step` (2-decimal precision, avoids 0.1 float drift), then clamps. */
export const snap = (value: number, step: number, min: number, max: number) =>
  clamp(Number((Math.round(value / step) * step).toFixed(2)), min, max);
