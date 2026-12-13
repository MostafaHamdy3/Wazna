import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useProfile } from '@/features/profile';
import { useSettings } from '@/features/settings';
import { logger } from '@/shared/lib/logger';

import { useBackupRepository } from '../data/backup.repository';
import { runExport } from '../data/run-export';
import type { CsvPart, ExportCounts, ExportFormat } from '../model/export-options';

export interface ExportChoice {
  format: ExportFormat;
  parts: readonly CsvPart[];
  counts: ExportCounts;
}

/** Runs an export and tracks its progress (0 → 1) for the S9 button. */
export const useRunExport = () => {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);
  const repository = useBackupRepository();
  const profile = useProfile();
  const [progress, setProgress] = useState(0);

  const mutation = useMutation({
    mutationFn: async (choice: ExportChoice) => {
      // The sheet is only reachable after onboarding, so a profile always exists here.
      if (!profile) throw new Error('export without a profile');
      setProgress(0);
      return runExport({
        ...choice,
        repository,
        profile,
        language,
        shareTitle: t('settings.export.title'),
        onProgress: setProgress,
      });
    },
    onError: (error) => logger.error('export failed', (error as Error)?.name),
  });

  return { run: mutation.mutate, isRunning: mutation.isPending, progress };
};
