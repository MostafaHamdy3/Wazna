import { computeTargets, type Profile } from '@/domain/nutrition';

import type { Backup } from '../model/backup.schema';
import { EXPORT_VERSION } from '../model/export-options';
import type { BackupRepository, PageRequest } from './backup.repository';
import type { ExportFile } from './export-file';
import { forEachPage } from './for-each-page';

interface WriteBackupOptions {
  repository: BackupRepository;
  file: ExportFile;
  profile: Profile;
  /** Called after each page with the number of rows written. */
  onRows: (count: number) => void;
}

type ArrayKey = 'foodLogs' | 'weights' | 'water';

/**
 * Writes the JSON backup (§20.5) as a stream: the header, then each history page by page.
 * The result parses into `Backup` (+ `targets`, for reading only; restore recomputes them).
 * No cache tables, no keys.
 */
export const writeBackup = async ({
  repository,
  file,
  profile,
  onRows,
}: WriteBackupOptions): Promise<void> => {
  const head: Pick<Backup, 'exportVersion' | 'exportedAt' | 'profile'> & { targets: unknown } = {
    exportVersion: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    profile,
    targets: computeTargets(profile),
  };
  // Drop the closing brace: the arrays follow as more properties of the same object.
  await file.append(JSON.stringify(head).slice(0, -1));

  const writeArray = async <T>(key: ArrayKey, read: (page: PageRequest) => Promise<T[]>) => {
    await file.append(`,"${key}":[`);
    let first = true;
    await forEachPage(read, async (rows) => {
      const items = rows.map((row) => JSON.stringify(row)).join(',');
      await file.append(first ? items : `,${items}`);
      first = false;
      onRows(rows.length);
    });
    await file.append(']');
  };

  await writeArray('foodLogs', repository.foodLogs);
  await writeArray('weights', repository.weights);
  await writeArray('water', repository.water);

  const foods = await repository.ownFoods();
  const favorites = await repository.favoriteIds();
  const tail: Pick<Backup, 'customFoods' | 'onlineFoods' | 'favorites'> = {
    customFoods: foods.filter((food) => food.source === 'custom'),
    onlineFoods: foods.filter((food) => food.source !== 'custom'),
    favorites,
  };
  // Same trick in reverse: drop the opening brace and close the whole object.
  await file.append(`,${JSON.stringify(tail).slice(1)}`);
};
