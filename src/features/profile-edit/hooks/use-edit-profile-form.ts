import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useForm, useFormState } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import type { Profile } from '@/domain/nutrition';
import { useProfileStore } from '@/features/profile';
import { useSaveWeight } from '@/features/weight';
import { todayKey } from '@/shared/lib/date';
import { showToast } from '@/shared/toast';

import {
  formToProfile,
  profileFormSchema,
  profileToForm,
  type ProfileFormInput,
  type ProfileFormOutput,
} from '../model/profile-form';

/** S8 form: starts from the stored profile; «احفظ» stores it and the targets follow. */
export const useEditProfileForm = (profile: Profile) => {
  const { t } = useTranslation();
  const setProfile = useProfileStore((s) => s.setProfile);
  const saveWeight = useSaveWeight();
  const form = useForm<ProfileFormInput, unknown, ProfileFormOutput>({
    resolver: zodResolver(profileFormSchema),
    mode: 'onChange',
    defaultValues: profileToForm(profile),
  });
  // useFormState, not form.formState: see use-onboarding-step-form (React Compiler).
  const { isValid, isDirty } = useFormState({ control: form.control });

  const submit = form.handleSubmit((values) => {
    const next = formToProfile(values);
    setProfile(next);
    // A new weight here is today's weigh-in too, so T3-A Weight shows it.
    if (next.weightKg !== profile.weightKg) {
      saveWeight.mutate({ date: todayKey(), weightKg: next.weightKg });
    }
    showToast({ message: t('profile.edit.saved') });
    router.back();
  });

  return { form, submit, canSave: isValid && isDirty };
};
