import { err, ok, type Result } from '@/shared/lib/result';

import { backupSchema, type Backup } from './backup.schema';
import { EXPORT_VERSION } from './export-options';

/** Why a picked file can't be restored. Each one has its own message (settings.restore.errors). */
export type RestoreError = 'too_large' | 'read_failed' | 'invalid' | 'newer_version';

const versionOf = (value: unknown): unknown =>
  typeof value === 'object' && value !== null && 'exportVersion' in value
    ? value.exportVersion
    : undefined;

/**
 * Parses and validates a backup file's text (§9.2). Never throws: not JSON, the wrong shape or
 * one bad value all reject the whole file, so nothing half-valid is ever written.
 */
export const parseBackup = (text: string): Result<Backup, RestoreError> => {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return err('invalid');
  }

  const version = versionOf(raw);
  if (typeof version === 'number' && version > EXPORT_VERSION) return err('newer_version');

  const parsed = backupSchema.safeParse(raw);
  return parsed.success ? ok(parsed.data) : err('invalid');
};
