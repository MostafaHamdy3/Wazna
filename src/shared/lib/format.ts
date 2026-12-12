// Western digits in both languages (§10.5), with thousands separators.
// Formatters are created once (Intl construction is the expensive part).
const integer = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const oneDecimal = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const upToThreeDecimals = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });

/** 2710.4 → "2,710" */
export const formatInt = (n: number) => integer.format(Math.round(n));

/** 80 → "80.0" */
export const formatOneDecimal = (n: number) => oneDecimal.format(n);

/** 1748.75 → "1,748.75", 80 → "80", 1.375 → "1.375" */
export const formatNumber = (n: number) => upToThreeDecimals.format(n);

/** −2.5 → "−2.5", 0.4 → "+0.4", 0 → "0.0". The true minus sign reads better next to Arabic text. */
export const formatSignedOneDecimal = (n: number) => {
  const sign = n > 0 ? '+' : n < 0 ? '−' : '';
  return `${sign}${oneDecimal.format(Math.abs(n))}`;
};
