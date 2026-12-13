import { toDateKey, type DateKey } from '@/shared/lib/date';

import type { Backup } from './backup.schema';

/** What the restore sheet shows about a picked file before the user confirms. */
export interface BackupSummary {
  /** Local calendar day the file was made. */
  exportedOn: DateKey;
  foodLogs: number;
  weights: number;
  /** Days with water logged. */
  waterDays: number;
  /** Custom + saved online foods. */
  foods: number;
}

export const summarizeBackup = (backup: Backup): BackupSummary => ({
  exportedOn: toDateKey(new Date(backup.exportedAt)),
  foodLogs: backup.foodLogs.length,
  weights: backup.weights.length,
  waterDays: new Set(backup.water.map((entry) => entry.date)).size,
  foods: backup.customFoods.length + backup.onlineFoods.length,
});
