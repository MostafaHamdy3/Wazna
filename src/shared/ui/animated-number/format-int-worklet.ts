/** `formatInt` for the UI thread, where the shared Intl formatter can't be used. */
export const formatIntWorklet = (n: number): string => {
  'worklet';
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
