import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { formatOneDecimal, formatSignedOneDecimal } from '@/shared/lib/format';
import { Card, FilterChip, NumberStepper, Text } from '@/shared/ui';

import { WEIGHT_LIMITS, WEIGHT_QUICK_STEPS, WEIGHT_STEP } from '../../model/weight-limits';

interface WeightAmountCardProps {
  weightKg: number;
  onChange: (kg: number) => void;
  /** Adds a quick step (−0.5 … +0.5). */
  onAdjust: (deltaKg: number) => void;
}

/** S6 weight: stepper in 0.1 kg steps (tap the number to type) + quick-adjust chips. */
export const WeightAmountCard = ({ weightKg, onChange, onAdjust }: WeightAmountCardProps) => {
  const { t } = useTranslation();
  const label = t('progress.weight.log.weightLabel');

  return (
    <Card inset className="gap-4">
      <Text variant="body-sm" className="text-center text-muted">
        {t('progress.weight.log.weightTitle')}
      </Text>
      <NumberStepper
        value={weightKg}
        onChange={onChange}
        min={WEIGHT_LIMITS.min}
        max={WEIGHT_LIMITS.max}
        step={WEIGHT_STEP}
        format={formatOneDecimal}
        unit={t('units.kg')}
        accessibilityLabel={label}
        incrementLabel={t('common.increase', { label })}
        decrementLabel={t('common.decrease', { label })}
        testID="weight-stepper"
      />
      <View className="flex-row flex-wrap justify-center gap-2 border-t border-border pt-4">
        {WEIGHT_QUICK_STEPS.map((delta) => (
          <FilterChip
            key={delta}
            label={t('progress.weight.kg', { kg: formatSignedOneDecimal(delta) })}
            selected={false}
            onPress={() => onAdjust(delta)}
            testID={`weight-quick-${delta}`}
          />
        ))}
      </View>
    </Card>
  );
};
