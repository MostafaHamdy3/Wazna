import type { BackupRepository, PageRequest } from '../data/backup.repository';
import type { ExportFile } from '../data/export-file';
import type { Backup, BackupRecords } from '../model/backup.schema';

const page = <T>(rows: readonly T[], { offset, limit }: PageRequest) =>
  rows.slice(offset, offset + limit);

/** In-memory repository over a backup's data; `replaceAll` records what it was given. */
export const createFakeBackupRepository = (data: Backup) => {
  const replaced: BackupRecords[] = [];
  const repository: BackupRepository = {
    counts: async () => ({
      foodLogs: data.foodLogs.length,
      weight: data.weights.length,
      water: new Set(data.water.map((w) => w.date)).size,
      waterEntries: data.water.length,
    }),
    foodLogs: async (request) => page(data.foodLogs, request),
    weights: async (request) => page(data.weights, request),
    water: async (request) => page(data.water, request),
    waterByDay: async (request) => {
      const totals = new Map<string, number>();
      for (const w of data.water) totals.set(w.date, (totals.get(w.date) ?? 0) + w.ml);
      return page(
        [...totals].map(([date, totalMl]) => ({ date, totalMl })),
        request,
      );
    },
    ownFoods: async () => [...data.customFoods, ...data.onlineFoods],
    favoriteIds: async () => data.favorites,
    replaceAll: async (records) => {
      replaced.push(records);
    },
  };
  return { repository, replaced };
};

/** Collects everything appended, instead of writing to disk. */
export const createMemoryFile = () => {
  let text = '';
  const file: ExportFile = {
    append: async (chunk) => {
      text += chunk;
    },
    finish: () => undefined,
    share: async () => undefined,
    remove: () => undefined,
  };
  return { file, text: () => text };
};
