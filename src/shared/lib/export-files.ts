import { Directory, Paths } from 'expo-file-system';

import { logger } from './logger';

/** Export files live only here, inside the app cache (§9.12), never in shared storage. */
const EXPORTS_FOLDER = 'exports';

/** The exports folder in the app cache, created when missing. */
export const exportDirectory = (): Directory => {
  const directory = new Directory(Paths.cache, EXPORTS_FOLDER);
  if (!directory.exists) directory.create({ intermediates: true });
  return directory;
};

/**
 * Deletes every export file left behind (a share sheet that never returned, a crash).
 * Runs on startup and with delete-all (§9.1, §9.12). Never throws.
 */
export const deleteExportFiles = (): void => {
  try {
    const directory = new Directory(Paths.cache, EXPORTS_FOLDER);
    if (directory.exists) directory.delete();
  } catch (error) {
    logger.warn('deleteExportFiles failed', (error as Error)?.name);
  }
};
