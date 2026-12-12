import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { Goal } from '@/domain/nutrition';
import { Icon } from '@/shared/icons';
import { formatInt } from '@/shared/lib/format';
import { Card, Chip, ProgressRing, Text } from '@/shared/ui';

interface CalorieHeroProps {
  calories: number;
  goal: Goal;
}

/** Big daily-calories card with a small ring. */
export const CalorieHero = ({ calories, goal }: CalorieHeroProps) => {
  const { t } = useTranslation();
  return (
    <Card tone="kcal" className="flex-row items-center gap-4" testID="results-calories">
      <View className="flex-1 gap-2">
        <Chip label={t('onboarding.results.heroChip')} tone="kcal" />
        <View className="flex-row flex-wrap items-baseline gap-x-2">
          <Text variant="display">{formatInt(calories)}</Text>
          <Text variant="h3" className="text-kcal">
            {t('onboarding.results.perDay')}
          </Text>
        </View>
        <Text variant="body-sm" className="text-muted">
          {t(`onboarding.results.heroNote.${goal}`)}
        </Text>
      </View>
      <ProgressRing progress={1} size={88} strokeWidth={9} color="kcal">
        <Icon name="flame" size={24} color="kcal" />
        <Text variant="caption">100%</Text>
      </ProgressRing>
    </Card>
  );
};
