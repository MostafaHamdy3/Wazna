import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { formatInt } from '@/shared/lib/format';
import { Card, IconBadge, Text } from '@/shared/ui';

import { useTargets } from '../../hooks/use-targets';
import { targetTiles } from '../../model/target-tiles';
import { TargetTileView } from './target-tile';

/** T4 «أهدافك اليومية»: calories + protein, carbs, fat, water. */
export const TargetsCard = () => {
  const { t } = useTranslation();
  const targets = useTargets();
  if (!targets) return null;

  return (
    <Card className="gap-4" testID="targets-card">
      <Text variant="h3" accessibilityRole="header">
        {t('profile.targets.title')}
      </Text>
      <View className="flex-row items-center gap-3">
        <IconBadge icon="flame" tone="kcal" />
        <Text variant="body" className="flex-1 text-muted">
          {t('profile.targets.calories')}
        </Text>
        <Text variant="h2" className="text-kcal">
          {`${formatInt(targets.calories)} ${t('units.kcal')}`}
        </Text>
      </View>
      <View className="flex-row flex-wrap gap-3">
        {targetTiles(targets).map((tile) => (
          <TargetTileView
            key={tile.key}
            icon={tile.icon}
            tone={tile.tone}
            label={t(`profile.targets.${tile.key}`)}
            value={`${formatInt(tile.value)} ${t(`units.${tile.unit}`)}`}
          />
        ))}
      </View>
    </Card>
  );
};
