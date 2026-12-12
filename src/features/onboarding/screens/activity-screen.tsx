import { FormProvider } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { ActivityOptions } from '../components/fields/activity-options';
import { NextButton } from '../components/next-button';
import { OnboardingScaffold } from '../components/onboarding-scaffold';
import { useOnboardingStepForm } from '../hooks/use-onboarding-step-form';
import { activityStep } from '../model/onboarding-steps';

/** O5 — activity level. */
export const ActivityScreen = () => {
  const { t } = useTranslation();
  const step = useOnboardingStepForm(activityStep);

  return (
    <FormProvider {...step.form}>
      <OnboardingScaffold
        step={step.stepIndex}
        title={t('onboarding.activity.title')}
        subtitle={t('onboarding.activity.subtitle')}
        footer={
          <NextButton
            label={t('onboarding.activity.next')}
            disabled={!step.canSubmit}
            onPress={step.submit}
          />
        }>
        <ActivityOptions />
      </OnboardingScaffold>
    </FormProvider>
  );
};
