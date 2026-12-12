import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { MacroProgress } from '@/domain/nutrition';
import type { DateKey } from '@/shared/lib/date';
import { formatInt } from '@/shared/lib/format';
import { Card, MacroBar, Text } from '@/shared/ui';

import { useDayProgress } from '../../hooks/use-day-progress';

interface MacrosCardProps {
  date: DateKey;
}

/** Protein / carbs / fat eaten against the targets. */
export const MacrosCard = ({ date }: MacrosCardProps) => {
  const { t } = useTranslation();
  const progress = useDayProgress(date);
  if (!progress) return null;

  const grams = (m: MacroProgress) =>
    `${formatInt(m.consumed)} / ${formatInt(m.target)} ${t('units.g')}`;

  return (
    <Card className="gap-4" testID="macros-card">
      <View className="flex-row items-center justify-between gap-2">
        <Text variant="h3" className="flex-1">
          {t('today.macros.title')}
        </Text>
        <Text variant="caption" className="text-muted">
          {t('today.macros.caption')}
        </Text>
      </View>
      <MacroBar
        label={t('today.macros.protein')}
        value={grams(progress.protein)}
        progress={progress.protein.ratio}
        tone="protein"
      />
      <MacroBar
        label={t('today.macros.carbs')}
        value={grams(progress.carbs)}
        progress={progress.carbs.ratio}
        tone="carbs"
      />
      <MacroBar
        label={t('today.macros.fat')}
        value={grams(progress.fat)}
        progress={progress.fat.ratio}
        tone="fat"
      />
    </Card>
  );
};
