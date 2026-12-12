import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { DateKey } from '@/shared/lib/date';
import { formatInt } from '@/shared/lib/format';
import { Card, IconBadge, Text } from '@/shared/ui';

import { useWaterCard } from '../hooks/use-water-card';
import { GlassButton } from './glass-button';

interface WaterCardProps {
  date: DateKey;
}

/** T1 water counter: one glass per target step, tap to fill / empty. */
export const WaterCard = ({ date }: WaterCardProps) => {
  const { t } = useTranslation();
  const water = useWaterCard(date);

  return (
    <Card tone="water" className="gap-4" testID="water-card">
      <View className="flex-row items-center gap-3">
        <IconBadge icon="glass-water" tone="water" shape="square" size="sm" />
        <Text variant="h3" className="flex-1">
          {t('today.water.title')}
        </Text>
        <Text variant="body-sm" weight="semibold" className="text-water" testID="water-total">
          {formatInt(water.consumedMl)} / {formatInt(water.targetMl)} {t('units.ml')}
        </Text>
      </View>

      <View className="flex-row flex-wrap gap-2">
        {Array.from({ length: water.glasses.total }, (_, i) => (
          <GlassButton
            key={i}
            index={i}
            filled={i < water.glasses.filled}
            glassMl={water.glassMl}
            onPress={() => water.toggleGlass(i)}
          />
        ))}
      </View>

      <Text variant="caption" className="text-muted">
        {t('today.water.hint', { ml: water.glassMl })}
      </Text>
    </Card>
  );
};
