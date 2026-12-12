export const round1 = (n: number) => Math.round(n * 10) / 10;
export const round2 = (n: number) => Math.round(n * 100) / 100;
export const roundTo = (n: number, step: number) => Math.round(n / step) * step;
