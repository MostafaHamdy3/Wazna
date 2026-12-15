import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { AnimatedNumber, Card, IconBadge, Text } from '@/shared/ui';

/** Daily water target tile. */
export const WaterTile = ({ waterMl }: { waterMl: number }) => {
  const { t } = useTranslation();
  return (
    <Card tone="water" className="flex-1 flex-row items-center gap-3" testID="results-water">
      <IconBadge icon="glass-water" tone="water" shape="square" />
      <View className="flex-1">
        <Text variant="caption" className="text-muted">
          {t('onboarding.results.water')}
        </Text>
        <View className="flex-row items-baseline gap-1">
          <AnimatedNumber value={waterMl} variant="h3" countUpOnMount />
          <Text variant="caption" className="text-water">
            {t('units.ml')}
          </Text>
        </View>
      </View>
    </Card>
  );
};
