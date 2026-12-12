import { useController } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { PROFILE_LIMITS } from '@/domain/nutrition';
import { formatOneDecimal } from '@/shared/lib/format';
import { Card, FieldLabel, IconBadge, NumberStepper } from '@/shared/ui';

import type { BodyValues } from '../../model/onboarding.schema';

const { weightKg } = PROFILE_LIMITS;

/** Weight stepper in 0.1 kg steps (O4 / S8). Only the stepper re-renders while holding ±. */
export const WeightField = () => {
  const { t } = useTranslation();
  const { field } = useController<BodyValues, 'weightKg'>({ name: 'weightKg' });
  const label = t('onboarding.body.weightLabel');

  return (
    <Card inset className="gap-4">
      <FieldLabel
        label={label}
        hint={t('onboarding.body.weightHint')}
        icon={<IconBadge icon="scale" size="sm" />}
      />
      <NumberStepper
        value={field.value}
        onChange={field.onChange}
        min={weightKg.min}
        max={weightKg.max}
        step={0.1}
        format={formatOneDecimal}
        unit={t('units.kg')}
        accessibilityLabel={label}
        incrementLabel={t('common.increase', { label })}
        decrementLabel={t('common.decrease', { label })}
        testID="onboarding-weight"
      />
    </Card>
  );
};
