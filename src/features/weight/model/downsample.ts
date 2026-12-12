/**
 * Picks at most `max` evenly spaced items, always keeping the first and the last (§7.5).
 * Returns a copy when there are already few enough items.
 */
export const downsample = <T>(items: readonly T[], max: number): T[] => {
  if (items.length <= max) return [...items];
  if (max <= 1) return items.slice(-1);
  const step = (items.length - 1) / (max - 1);
  return Array.from({ length: max }, (_, i) => Math.round(i * step)).flatMap((index) => {
    const item = items[index];
    return item === undefined ? [] : [item];
  });
};
