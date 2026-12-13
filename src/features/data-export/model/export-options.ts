/** S9 file formats: CSV for spreadsheets, JSON for a full backup that can be restored. */
export const EXPORT_FORMATS = ['csv', 'json'] as const;
export type ExportFormat = (typeof EXPORT_FORMATS)[number];

/** What a CSV export can contain: one file each (§20.5). */
export const CSV_PARTS = ['foodLogs', 'weight', 'water'] as const;
export type CsvPart = (typeof CSV_PARTS)[number];

/** Rows read from SQLite per step, so long histories never sit in memory at once (§20.5). */
export const EXPORT_PAGE_SIZE = 500;

/** Bumped only when the JSON shape changes in a way old readers can't handle. */
export const EXPORT_VERSION = 1;

/** A Wazna backup of years of logs stays far below this; anything larger isn't ours. */
export const RESTORE_MAX_BYTES = 30 * 1024 * 1024;

/** Row counts: shown next to the CSV checkboxes and used for the progress percentage. */
export interface ExportCounts {
  foodLogs: number;
  weight: number;
  /** Days with water logged (the CSV has one row per day). */
  water: number;
  /** Every water entry (the JSON keeps each glass). */
  waterEntries: number;
}
