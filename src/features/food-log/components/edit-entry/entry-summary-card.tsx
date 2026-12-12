import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { formatInt, formatOneDecimal } from '@/shared/lib/format';
import { Card, Text } from '@/shared/ui';

import type { LogEntry } from '../../model/log-entry';

interface EntrySummaryCardProps {
  name: string;
  /** «متسجّل في الغداء · النهاردة». */
  subtitle: string;
  /** What is logged now (before this edit). */
  macros: Pick<LogEntry, 'kcal' | 'protein' | 'carbs' | 'fat'>;
}

/** S4 top card: the food, where it's logged, and its current kcal and macros. */
export const EntrySummaryCard = ({ name, subtitle, macros }: EntrySummaryCardProps) => {
  const { t } = useTranslation();
  const macro = (key: 'protein' | 'carbs' | 'fat') =>
    t('today.entry.macro', { label: t(`today.macros.${key}`), value: formatOneDecimal(macros[key]) });

  return (
    <Card className="gap-3" testID="entry-summary">
      <View className="flex-row items-start gap-3">
        <View className="flex-1 gap-1">
          <Text variant="h3">{name}</Text>
          <Text variant="body-sm" className="text-muted">
            {subtitle}
          </Text>
        </View>
        <View className="items-end">
          <Text variant="h3" className="text-kcal">
            {formatInt(macros.kcal)} {t('units.kcal')}
          </Text>
          <Text variant="caption" className="text-protein">
            {macro('protein')}
          </Text>
        </View>
      </View>
      <View className="flex-row flex-wrap gap-x-3 gap-y-1 border-t border-border pt-3">
        <Text variant="caption" className="text-muted">
          {t('today.entry.currentMacros')}
        </Text>
        <Text variant="caption" className="text-protein">
          {macro('protein')}
        </Text>
        <Text variant="caption" className="text-carbs">
          {macro('carbs')}
        </Text>
        <Text variant="caption" className="text-fat">
          {macro('fat')}
        </Text>
      </View>
    </Card>
  );
};
