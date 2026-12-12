import { router } from 'expo-router';
import { FormProvider } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import type { Profile } from '@/domain/nutrition';
import { ActivityOptions, BasicsFields, BodyFields, GoalOptions } from '@/features/onboarding';
import { Button, ScreenHeader, ScreenScaffold, Text } from '@/shared/ui';

import { useEditProfileForm } from '../hooks/use-edit-profile-form';
import { FormSection } from './form-section';
import { TargetsPreviewCard } from './targets-preview-card';

/** S8 body: the onboarding field groups in one scroll + sticky preview and save. */
export const EditProfileForm = ({ profile }: { profile: Profile }) => {
  const { t } = useTranslation();
  const edit = useEditProfileForm(profile);

  return (
    <FormProvider {...edit.form}>
      <ScreenScaffold
        testID="profile-edit"
        header={
          <ScreenHeader
            backLabel={t('common.back')}
            onBack={() => router.back()}
            title={t('profile.edit.title')}
          />
        }
        footer={
          <>
            <TargetsPreviewCard />
            <Button
              label={t('profile.edit.save')}
              leadingIcon="check"
              disabled={!edit.canSave}
              onPress={() => void edit.submit()}
              testID="profile-edit-save"
            />
          </>
        }>
        <Text variant="body-sm" className="text-muted">
          {t('profile.edit.subtitle')}
        </Text>
        <BasicsFields />
        <BodyFields />
        <FormSection title={t('profile.edit.activity')}>
          <ActivityOptions />
        </FormSection>
        <FormSection title={t('profile.edit.goal')}>
          <GoalOptions />
        </FormSection>
      </ScreenScaffold>
    </FormProvider>
  );
};
