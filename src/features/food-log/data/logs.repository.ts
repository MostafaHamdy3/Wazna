import type { MacroTotals, MealTime } from '@/domain/nutrition';
import { createRepositoryContext } from '@/shared/lib/create-repository-context';
import type { DateKey } from '@/shared/lib/date';

import type { LogEntry } from '../model/log-entry';

export interface NewLogEntry {
  foodId: string;
  date: DateKey;
  mealTime: MealTime;
  grams: number;
}

/** S4 edit: the new amount and meal. Macros are recomputed from the grams. */
export interface LogEntryPatch {
  grams: number;
  mealTime: MealTime;
}

/** The food log (§12.4). */
export interface LogsRepository {
  /**
   * Logs `grams` of a food, snapshotting its names and scaled macros (§12.2).
   * Returns the new entry's id, or null when the food doesn't exist.
   */
  add: (entry: NewLogEntry) => Promise<string | null>;
  /**
   * Changes an entry's amount and meal, rescaling its macros from the food (or, when the
   * food was deleted, from its own snapshot). Returns false when the entry doesn't exist.
   */
  update: (id: string, patch: LogEntryPatch) => Promise<boolean>;
  remove: (id: string) => Promise<void>;
  getById: (id: string) => Promise<LogEntry | null>;
  listByDate: (date: DateKey) => Promise<LogEntry[]>;
  dailyTotals: (date: DateKey) => Promise<MacroTotals>;
  /** Days in [from, to] that have at least one entry, ascending. */
  loggedDates: (from: DateKey, to: DateKey) => Promise<DateKey[]>;
}

export const [LogsRepositoryProvider, useLogsRepository] =
  createRepositoryContext<LogsRepository>('LogsRepository');
