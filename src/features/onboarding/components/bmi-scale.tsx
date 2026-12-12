import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { BmiCategory } from '@/domain/nutrition';
import { Text } from '@/shared/ui';

import {
  BMI_CATEGORIES,
  bmiActiveText,
  bmiMarkerPercent,
  bmiSegmentClass,
} from '../model/bmi-visuals';

interface BmiScaleProps {
  bmi: number;
  category: BmiCategory;
}

/** Four-segment BMI bar with a marker and labels. Starts at the reading start. */
export const BmiScale = ({ bmi, category }: BmiScaleProps) => {
  const { t } = useTranslation();

  return (
    <View
      className="gap-2"
      accessible
      accessibilityLabel={`${t('bmi.label')}: ${bmi}, ${t(`bmi.category.${category}`)}`}>
      <View className="h-5 justify-center">
        <View className="h-2 flex-row gap-1">
          {BMI_CATEGORIES.map((c) => (
            <View
              key={c}
              className={`flex-1 rounded-chip ${bmiSegmentClass[c]} ${c === category ? '' : 'opacity-60'}`}
            />
          ))}
        </View>
        <View
          className="absolute h-5 w-1.5 rounded-sm border border-surface bg-foreground"
          style={{ start: `${bmiMarkerPercent(bmi, category)}%`, marginStart: -3 }}
        />
      </View>
      <View className="flex-row gap-1">
        {BMI_CATEGORIES.map((c) => (
          <View key={c} className="flex-1 items-center">
            <Text
              variant="caption"
              className={`text-center ${c === category ? bmiActiveText[c] : 'text-muted'}`}>
              {t(`bmi.short.${c}`)}
            </Text>
            <Text variant="caption" className="text-center text-muted">
              {t(`bmi.range.${c}`)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
