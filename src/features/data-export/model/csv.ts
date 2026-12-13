/** Byte-order mark: makes Excel read the file as UTF-8, so Arabic shows correctly (§20.5). */
export const CSV_BOM = '﻿';

/** Excel and most spreadsheet apps expect CRLF line endings. */
export const CSV_NEWLINE = '\r\n';

const NEEDS_QUOTES = /[",\r\n]/;

/**
 * Formula injection guard: a cell starting with one of these runs as a formula in Excel.
 * Food names come from the user and from online sources, so they are treated as untrusted.
 */
const FORMULA_START = /^[=+\-@\t\r]/;

export type CsvValue = string | number | null;

/** One escaped cell: quotes doubled, quoted when it holds a comma, quote or newline. */
export const csvCell = (value: CsvValue): string => {
  if (value === null) return '';
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : '';
  const text = FORMULA_START.test(value) ? `'${value}` : value;
  return NEEDS_QUOTES.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/** One CSV line, newline included. */
export const csvLine = (values: readonly CsvValue[]): string =>
  values.map(csvCell).join(',') + CSV_NEWLINE;
