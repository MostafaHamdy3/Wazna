import { useController } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { SEXES } from '@/domain/nutrition';
import { FieldLabel, IconBadge, OptionGroup } from '@/shared/ui';

import type { BasicsValues } from '../../model/onboarding.schema';

/** Male / female tiles (O3 / S8). */
export const SexField = () => {
  const { t } = useTranslation();
  const { field } = useController<BasicsValues, 'sex'>({ name: 'sex' });

  return (
    <View className="gap-2">
      <FieldLabel label={t('onboarding.basics.sexLabel')} hint={t('onboarding.basics.sexHint')} />
      <OptionGroup
        layout="tile"
        options={SEXES}
        value={field.value}
        onChange={field.onChange}
        describe={(sex, selected) => ({
          title: t(`onboarding.sex.${sex}`),
          leading: (
            <IconBadge
              icon={sex === 'male' ? 'mars' : 'venus'}
              tone={selected ? 'primary' : 'muted'}
              size="lg"
            />
          ),
          testID: `onboarding-sex-${sex}`,
        })}
      />
    </View>
  );
};
