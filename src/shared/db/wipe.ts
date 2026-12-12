import { File } from 'expo-file-system';
import { defaultDatabaseDirectory, deleteDatabaseAsync } from 'expo-sqlite';

import { logger } from '@/shared/lib/logger';

import { DATABASE_NAME } from './constants';

const toUri = (path: string) => (path.startsWith('file://') ? path : `file://${path}`);

/**
 * Deletes the database file (+ WAL/SHM). Used by E1 «ابدأ من جديد» and delete-all (§9.1).
 * Falls back to deleting the files directly when the connection is still held open.
 */
export const deleteDatabaseFiles = async (): Promise<void> => {
  try {
    await deleteDatabaseAsync(DATABASE_NAME);
    return;
  } catch (error) {
    logger.warn('deleteDatabaseAsync failed, deleting files directly', (error as Error)?.name);
  }
  const dir = toUri(String(defaultDatabaseDirectory));
  for (const suffix of ['', '-wal', '-shm']) {
    const file = new File(dir, `${DATABASE_NAME}${suffix}`);
    if (file.exists) file.delete();
  }
};
