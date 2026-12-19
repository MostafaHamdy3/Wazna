import { createRepositoryContext } from '@/shared/lib/create-repository-context';
import type { DateKey } from '@/shared/lib/date';

import type { WeightEntry, WeightHistoryRow } from '../model/weight-entry';

export interface WeightHistoryPage {
  limit: number;
  /** Return entries strictly before this date (keyset pagination, §7.3). null = from the latest. */
  cursor: DateKey | null;
}

/** The weight log (§12.4). One entry per day. */
export interface WeightRepository {
  /** Logs the day's weight, replacing that day's earlier entry. */
  upsert: (date: DateKey, weightKg: number) => Promise<void>;
  /** Logs the weight only when the log is empty (the start weight). Resolves to whether it did. */
  addFirstIfEmpty: (date: DateKey, weightKg: number) => Promise<boolean>;
  /** The day's weigh-in, or null when that day has none. */
  byDate: (date: DateKey) => Promise<WeightEntry | null>;
  /**
   * Deletes the day's weigh-in, never the only one left (the log keeps its baseline).
   * Resolves to whether it deleted.
   */
  remove: (date: DateKey) => Promise<boolean>;
  latest: () => Promise<WeightEntry | null>;
  /** The first weigh-in: the «من البداية» baseline. */
  first: () => Promise<WeightEntry | null>;
  /** Newest first, each with its change from the previous weigh-in. */
  list: (page: WeightHistoryPage) => Promise<WeightHistoryRow[]>;
  /** Entries on or after `from` (null = all), oldest first. */
  since: (from: DateKey | null) => Promise<WeightEntry[]>;
}

export const [WeightRepositoryProvider, useWeightRepository] =
  createRepositoryContext<WeightRepository>('WeightRepository');
