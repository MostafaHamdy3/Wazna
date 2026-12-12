import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { BmiCategory } from '@/domain/nutrition';
import { Card, Text, toneText } from '@/shared/ui';

import { bmiTone } from '../../model/bmi-visuals';
import { BmiScale } from '../bmi-scale';

interface BmiScaleCardProps {
  bmi: number;
  category: BmiCategory;
}

export const BmiScaleCard = ({ bmi, category }: BmiScaleCardProps) => {
  const { t } = useTranslation();
  return (
    <Card inset className="gap-3">
      <View className="flex-row items-center justify-between gap-2">
        <Text variant="body-sm" className="flex-1 font-semibold ltr:font-en-semibold">
          {t('onboarding.results.bmiScaleTitle')}
        </Text>
        <Text variant="body-sm" className={toneText[bmiTone[category]]}>
          {bmi.toFixed(1)} {t('units.bmi')}
        </Text>
      </View>
      <BmiScale bmi={bmi} category={category} />
    </Card>
  );
};
