import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Card, Chip, Text } from '@/shared/ui';

import { useLiveBmi } from '../../hooks/use-live-bmi';
import { BmiScale } from '../bmi-scale';

/** Live BMI from the height + weight fields; other fields don't re-render it. */
export const LiveBmiCard = () => {
  const { t } = useTranslation();
  const { value, category, tone } = useLiveBmi();

  return (
    <Card tone={tone} className="gap-3" testID="onboarding-bmi">
      <View className="flex-row items-center justify-between gap-2">
        <Text variant="body" weight="semibold" className="flex-1">
          {t('bmi.label')}: {value.toFixed(1)}
        </Text>
        <Chip label={t(`bmi.category.${category}`)} tone={tone} variant="outline" />
      </View>
      <BmiScale bmi={value} category={category} />
    </Card>
  );
};
