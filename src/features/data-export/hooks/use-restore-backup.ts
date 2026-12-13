import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useProfileStore } from '@/features/profile';
import { logger } from '@/shared/lib/logger';

import { useBackupRepository } from '../data/backup.repository';
import type { Backup } from '../model/backup.schema';

/**
 * Full replace from a validated backup (owner decision 2026-12-13): the SQLite data in one
 * transaction, then the profile (so the targets follow), then every cached query is refetched.
 * The profile changes only after the database write succeeded.
 */
export const useRestoreBackup = () => {
  const repository = useBackupRepository();
  const queryClient = useQueryClient();
  const setProfile = useProfileStore((s) => s.setProfile);

  return useMutation({
    mutationFn: (backup: Backup) => repository.replaceAll(backup),
    onSuccess: (_, backup) => {
      setProfile(backup.profile);
      // Restore touches every table: refetch everything rather than list each feature's keys.
      void queryClient.invalidateQueries();
    },
    onError: (error) => logger.error('restore failed', (error as Error)?.name),
  });
};
