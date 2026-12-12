import type { MacroTotals } from '@/domain/nutrition';
import { createRepositoryContext } from '@/shared/lib/create-repository-context';
import type { DateKey } from '@/shared/lib/date';

import type { LogEntry } from '../model/log-entry';

/** Read side of the food log (§12.4). Writes arrive with T2/S1/S4. */
export interface LogsRepository {
  listByDate: (date: DateKey) => Promise<LogEntry[]>;
  dailyTotals: (date: DateKey) => Promise<MacroTotals>;
  /** Days in [from, to] that have at least one entry, ascending. */
  loggedDates: (from: DateKey, to: DateKey) => Promise<DateKey[]>;
}

export const [LogsRepositoryProvider, useLogsRepository] =
  createRepositoryContext<LogsRepository>('LogsRepository');
