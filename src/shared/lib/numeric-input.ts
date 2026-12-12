const ARABIC_DIGITS = /[٠-٩]/g;
const PERSIAN_DIGITS = /[۰-۹]/g;
const DECIMAL_SEPARATORS = /[.,٫]/g;

/**
 * Parses what the user typed in a number field. Accepts Arabic-Indic / Persian digits
 * and `٫` or `,` as the decimal separator. Returns null when it isn't a number.
 */
export const parseNumberInput = (raw: string): number | null => {
  const s = raw
    .trim()
    .replace(ARABIC_DIGITS, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(PERSIAN_DIGITS, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٫,]/g, '.');
  if (!/^\d+(\.\d*)?$|^\.\d+$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
};

/** Drops anything that isn't a digit; keeps one decimal separator when decimals are allowed. */
export const keepNumeric = (text: string, allowDecimal: boolean): string => {
  const cleaned = text.replace(allowDecimal ? /[^0-9٠-٩۰-۹.,٫]/g : /[^0-9٠-٩۰-۹]/g, '');
  if (!allowDecimal) return cleaned;
  const i = cleaned.search(/[.,٫]/);
  return i < 0
    ? cleaned
    : cleaned.slice(0, i + 1) + cleaned.slice(i + 1).replace(DECIMAL_SEPARATORS, '');
};
