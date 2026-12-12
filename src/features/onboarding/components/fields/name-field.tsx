import { useController } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { PROFILE_LIMITS } from '@/domain/nutrition';
import { TextField } from '@/shared/ui';

import type { BasicsValues } from '../../model/onboarding.schema';

const { nameMaxLength } = PROFILE_LIMITS;

/** Optional first name (O3 / S8). */
export const NameField = () => {
  const { t } = useTranslation();
  const { field, fieldState } = useController<BasicsValues, 'name'>({ name: 'name' });

  return (
    <TextField
      label={t('onboarding.basics.nameLabel')}
      hint={t('onboarding.basics.nameHint')}
      placeholder={t('onboarding.basics.namePlaceholder')}
      value={field.value}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      error={
        fieldState.error ? t('onboarding.basics.nameTooLong', { max: nameMaxLength }) : undefined
      }
      autoCapitalize="words"
      autoComplete="name"
      textContentType="givenName"
      returnKeyType="done"
      maxLength={nameMaxLength + 10}
      testID="onboarding-name"
    />
  );
};
