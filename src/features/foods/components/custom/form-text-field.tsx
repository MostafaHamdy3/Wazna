import { useController } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import type { KeyboardTypeOptions } from 'react-native';

import { TextField } from '@/shared/ui';

import { customFoodErrorKey, type CustomFoodFormValues } from '../../model/custom-food.schema';

type TextFieldName = Exclude<keyof CustomFoodFormValues, 'category'>;

interface FormTextFieldProps {
  name: TextFieldName;
  label: string;
  unit?: string;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  testID?: string;
}

/** A TextField bound to one S3 form field, with its translated error. */
export const FormTextField = ({
  name,
  label,
  unit,
  placeholder,
  keyboardType,
  testID,
}: FormTextFieldProps) => {
  const { t } = useTranslation();
  const { field, fieldState } = useController<CustomFoodFormValues, TextFieldName>({ name });
  const errorKey = customFoodErrorKey(fieldState.error?.message);

  return (
    <TextField
      label={label}
      value={field.value}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      unit={unit}
      placeholder={placeholder}
      keyboardType={keyboardType}
      error={errorKey ? t(`food.form.errors.${errorKey}`) : undefined}
      testID={testID}
    />
  );
};
