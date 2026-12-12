import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useForm, useFormState, type Resolver } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { useSettings } from '@/features/settings';
import { showToast } from '@/shared/toast';

import { toCustomFoodInput } from '../model/custom-food-mapping';
import {
  customFoodSchema,
  type CustomFoodFormValues,
  type CustomFoodValues,
} from '../model/custom-food.schema';
import { foodDetailsHref } from '../model/food-routes';
import { useSaveCustomFood } from './use-custom-food-mutations';

// The form holds text (and no category yet); the schema outputs numbers and a category.
const resolver = zodResolver(customFoodSchema) as unknown as Resolver<
  CustomFoodFormValues,
  unknown,
  CustomFoodValues
>;

/**
 * S3 form. A new food opens in S1 after saving (ready to log); an edit goes back.
 * Values are entered per serving and saved per 100 g (§14).
 */
export const useCustomFoodForm = (id: string | null, initial: CustomFoodFormValues) => {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);
  const save = useSaveCustomFood();
  const form = useForm<CustomFoodFormValues, unknown, CustomFoodValues>({
    resolver,
    mode: 'onTouched',
    defaultValues: initial,
  });
  // useFormState, not form.formState: the compiler would memoize the proxy read (see O3).
  const { isValid } = useFormState({ control: form.control });

  const submit = form.handleSubmit((values) =>
    save.mutate(
      { id, input: toCustomFoodInput(values, language) },
      {
        onSuccess: (savedId) => {
          showToast({ message: t('food.form.saved') });
          if (id === null) router.replace(foodDetailsHref(savedId, {}));
          else router.back();
        },
        onError: () => showToast({ message: t('food.form.saveError'), tone: 'danger' }),
      },
    ),
  );

  return { form, submit, canSubmit: isValid && !save.isPending, isSaving: save.isPending };
};
