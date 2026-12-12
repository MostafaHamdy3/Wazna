import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { BmiCategory } from '@/domain/nutrition';
import { Card, Chip, IconBadge, Text } from '@/shared/ui';

import { bmiTone } from '../../model/bmi-visuals';

interface BmiTileProps {
  bmi: number;
  category: BmiCategory;
}

/** BMI value + category chip. */
export const BmiTile = ({ bmi, category }: BmiTileProps) => {
  const { t } = useTranslation();
  const tone = bmiTone[category];
  return (
    <Card tone={tone} className="flex-1 flex-row items-center gap-3" testID="results-bmi">
      <IconBadge icon="scale" tone={tone} shape="square" />
      <View className="flex-1 gap-1">
        <Text variant="caption" className="text-muted">
          {t('onboarding.results.bmiTile')}
        </Text>
        <Text variant="h3">{bmi.toFixed(1)}</Text>
        <Chip label={t(`bmi.category.${category}`)} tone={tone} variant="outline" />
      </View>
    </Card>
  );
};
