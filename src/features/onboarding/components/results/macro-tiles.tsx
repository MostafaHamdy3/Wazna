import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { Targets } from '@/domain/nutrition';
import { formatInt } from '@/shared/lib/format';
import { Text } from '@/shared/ui';

import { macroTiles } from '../../model/macro-tile-config';
import { StatTile } from './stat-tile';

/** Protein / carbs / fat tiles, each in its nutrient color. */
export const MacroTiles = ({ targets }: { targets: Targets }) => {
  const { t } = useTranslation();
  return (
    <View className="gap-3">
      <Text variant="h3">{t('onboarding.results.macrosTitle')}</Text>
      <View className="flex-row gap-3">
        {macroTiles.map((tile) => (
          <StatTile
            key={tile.key}
            tone={tile.tone}
            icon={tile.icon}
            label={t(`onboarding.results.${tile.key}`)}
            value={formatInt(tile.grams(targets))}
            unit={t('units.g')}
            testID={`results-${tile.key}`}
          />
        ))}
      </View>
    </View>
  );
};
