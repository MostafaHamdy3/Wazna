import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { useSettings } from '@/features/settings';
import { formatMediumDate } from '@/shared/lib/date';
import { formatInt } from '@/shared/lib/format';
import { Card, IconBadge, Text } from '@/shared/ui';

import type { BackupSummary } from '../model/summarize-backup';

const ROWS = ['foodLogs', 'weights', 'waterDays', 'foods'] as const;

/** Restore sheet: what the picked file holds, shown before the user confirms. */
export const BackupSummaryCard = ({ summary }: { summary: BackupSummary }) => {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);

  return (
    <Card className="gap-4" testID="restore-summary">
      <View className="flex-row items-center gap-3">
        <IconBadge icon="file-text" tone="primary" shape="square" size="md" />
        <View className="flex-1 gap-0.5">
          <Text variant="body" weight="semibold">
            {t('settings.restore.summaryTitle')}
          </Text>
          <Text variant="caption" className="text-muted">
            {t('settings.restore.exportedOn', {
              date: formatMediumDate(summary.exportedOn, language),
            })}
          </Text>
        </View>
      </View>
      <View className="gap-2 border-t border-border pt-3">
        {ROWS.map((row) => (
          <View key={row} className="flex-row items-center justify-between gap-3">
            <Text variant="body-sm" className="flex-1">
              {t(`settings.restore.rows.${row}`)}
            </Text>
            <Text variant="body-sm" weight="semibold">
              {formatInt(summary[row])}
            </Text>
          </View>
        ))}
      </View>
    </Card>
  );
};
