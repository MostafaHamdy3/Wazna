import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { showToast } from '@/shared/toast';

import { CSV_PARTS, type CsvPart, type ExportFormat } from '../model/export-options';
import { useExportCounts } from './use-export-counts';
import { useRunExport } from './use-run-export';

const EMPTY_COUNTS = { foodLogs: 0, weight: 0, water: 0, waterEntries: 0 };

/**
 * S9 «تصدير بياناتي»: format (CSV by default, as in the design), the CSV files to make (all on),
 * and «تصدير» → progress → share sheet → close.
 */
export const useExportSheet = () => {
  const { t } = useTranslation();
  const counts = useExportCounts();
  const exporter = useRunExport();
  const [format, setFormat] = useState<ExportFormat>('csv');
  const [parts, setParts] = useState<readonly CsvPart[]>(CSV_PARTS);

  const togglePart = (part: CsvPart) =>
    setParts((current) =>
      current.includes(part)
        ? current.filter((p) => p !== part)
        : CSV_PARTS.filter((p) => p === part || current.includes(p)),
    );

  const canExport = format === 'json' || parts.length > 0;

  const submit = () => {
    if (!canExport || exporter.isRunning) return;
    exporter.run(
      { format, parts, counts: counts.data ?? EMPTY_COUNTS },
      {
        onSuccess: (outcome) => {
          if (outcome === 'share_unavailable') {
            showToast({ message: t('settings.export.shareUnavailable'), tone: 'danger' });
            return;
          }
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          router.back();
        },
        onError: () => showToast({ message: t('settings.export.failed'), tone: 'danger' }),
      },
    );
  };

  return {
    format,
    setFormat,
    parts,
    togglePart,
    counts: counts.data ?? null,
    isExporting: exporter.isRunning,
    progressPercent: Math.round(exporter.progress * 100),
    canExport,
    needsPart: format === 'csv' && parts.length === 0,
    submit,
    close: () => router.back(),
  };
};
