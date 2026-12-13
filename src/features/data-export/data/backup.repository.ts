import { createRepositoryContext } from '@/shared/lib/create-repository-context';

import type {
  BackupFood,
  BackupFoodLog,
  BackupRecords,
  BackupWater,
  BackupWeight,
} from '../model/backup.schema';
import type { WaterDayTotal } from '../model/csv-files';
import type { ExportCounts } from '../model/export-options';

/** One page of a history, oldest first (offset pagination, §7.3). */
export interface PageRequest {
  offset: number;
  limit: number;
}

/** Reads the user's data for export (in pages) and replaces it on restore (§20.5). */
export interface BackupRepository {
  counts: () => Promise<ExportCounts>;
  foodLogs: (page: PageRequest) => Promise<BackupFoodLog[]>;
  weights: (page: PageRequest) => Promise<BackupWeight[]>;
  water: (page: PageRequest) => Promise<BackupWater[]>;
  waterByDay: (page: PageRequest) => Promise<WaterDayTotal[]>;
  /** Custom foods + saved online foods: a short list, read at once. */
  ownFoods: () => Promise<BackupFood[]>;
  favoriteIds: () => Promise<string[]>;
  /**
   * Full replace in one transaction: logs, weights, water and own foods are deleted, then the
   * backup is written. Built-in foods stay; only their favorite flag follows the backup.
   * On any failure nothing changes.
   */
  replaceAll: (records: BackupRecords) => Promise<void>;
}

export const [BackupRepositoryProvider, useBackupRepository] =
  createRepositoryContext<BackupRepository>('BackupRepository');
