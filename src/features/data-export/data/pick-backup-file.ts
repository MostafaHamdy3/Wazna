import { File } from 'expo-file-system';

import { logger } from '@/shared/lib/logger';
import { err, type Result } from '@/shared/lib/result';

import type { Backup } from '../model/backup.schema';
import { RESTORE_MAX_BYTES } from '../model/export-options';
import { parseBackup, type RestoreError } from '../model/parse-backup';

// Some file managers label .json files as plain text or a generic binary: allow those too.
// The content check (parseBackup) is what decides.
const PICKABLE_TYPES = ['application/json', 'text/plain', 'application/octet-stream'];

/** `null` = the user closed the picker. */
export type PickedBackup = Result<Backup, RestoreError> | null;

/**
 * Opens the system file picker and reads the chosen backup (§20.5). The file is untrusted: it is
 * size-checked before it is read and fully validated after. Never throws.
 */
export const pickBackupFile = async (): Promise<PickedBackup> => {
  let file: File;
  try {
    const picked = await File.pickFileAsync({ mimeTypes: PICKABLE_TYPES });
    if (picked.canceled) return null;
    file = picked.result;
  } catch (error) {
    logger.warn('backup pick failed', (error as Error)?.name);
    return err('read_failed');
  }

  try {
    if (file.size > RESTORE_MAX_BYTES) return err('too_large');
    return parseBackup(await file.text());
  } catch (error) {
    logger.warn('backup read failed', (error as Error)?.name);
    return err('read_failed');
  }
};
