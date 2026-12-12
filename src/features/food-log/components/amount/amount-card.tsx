import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { formatInt, formatNumber } from '@/shared/lib/format';
import { Card, NumberStepper, SegmentedControl, Text, TextField } from '@/shared/ui';

import type { FoodAmount } from '../../hooks/use-food-amount';
import { AMOUNT_LIMITS, type AmountMode } from '../../model/food-amount';

interface AmountCardProps {
  amount: FoodAmount;
  /** «طبق متوسط», or null when the food has no serving label. */
  servingLabel: string | null;
}

const { servings } = AMOUNT_LIMITS;

/** «تحديد الكمية» (S1, S4): servings stepper (0.5) or a grams field. */
export const AmountCard = ({ amount, servingLabel }: AmountCardProps) => {
  const { t } = useTranslation();
  const servingsLabel = t('food.details.servingsLabel');
  const equals = t('food.details.servingEquals', { grams: formatInt(amount.servingsGrams) });

  return (
    <Card inset className="gap-4">
      <View className="flex-row items-center justify-between gap-3">
        <Text variant="h3">{t('food.details.amountTitle')}</Text>
        <View className="w-44">
          <SegmentedControl<AmountMode>
            accessibilityLabel={t('food.details.amountModeLabel')}
            value={amount.mode}
            onChange={amount.changeMode}
            options={[
              { value: 'servings', label: t('food.details.servings'), testID: 'amount-servings' },
              { value: 'grams', label: t('food.details.grams'), testID: 'amount-grams' },
            ]}
          />
        </View>
      </View>
      {amount.mode === 'servings' ? (
        <View className="gap-2 rounded-card border border-border bg-surface p-4">
          <NumberStepper
            value={amount.servings}
            onChange={amount.setServings}
            min={servings.min}
            max={servings.max}
            step={servings.step}
            format={formatNumber}
            accessibilityLabel={servingsLabel}
            incrementLabel={t('common.increase', { label: servingsLabel })}
            decrementLabel={t('common.decrease', { label: servingsLabel })}
            testID="amount-stepper"
          />
          <Text variant="body-sm" className="text-center text-muted">
            {servingLabel ? `${servingLabel} · ${equals}` : equals}
          </Text>
        </View>
      ) : (
        <TextField
          label={t('food.details.gramsLabel')}
          value={amount.gramsText}
          onChangeText={amount.setGramsText}
          keyboardType="decimal-pad"
          unit={t('units.g')}
          error={amount.gramsInvalid ? t('food.details.gramsError') : undefined}
          testID="amount-grams-input"
        />
      )}
    </Card>
  );
};
