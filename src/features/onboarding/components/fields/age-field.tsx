import { useController } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { PROFILE_LIMITS } from '@/domain/nutrition';
import { Card, FieldLabel, NumberStepper } from '@/shared/ui';

import type { BasicsValues } from '../../model/onboarding.schema';

const { age } = PROFILE_LIMITS;

/** Age stepper (O3 / S8). Only the stepper re-renders while the value changes. */
export const AgeField = () => {
  const { t } = useTranslation();
  const { field } = useController<BasicsValues, 'age'>({ name: 'age' });
  const label = t('onboarding.basics.ageLabel');

  return (
    <Card inset className="gap-4">
      <FieldLabel
        label={label}
        hint={t('onboarding.basics.ageHint', { min: age.min, max: age.max })}
      />
      <NumberStepper
        value={field.value}
        onChange={field.onChange}
        min={age.min}
        max={age.max}
        unit={t('units.years')}
        accessibilityLabel={label}
        incrementLabel={t('common.increase', { label })}
        decrementLabel={t('common.decrease', { label })}
        testID="onboarding-age"
      />
    </Card>
  );
};
