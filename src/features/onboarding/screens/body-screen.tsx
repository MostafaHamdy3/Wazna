import { FormProvider } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { BodyFields } from '../components/fields/body-fields';
import { NextButton } from '../components/next-button';
import { OnboardingScaffold } from '../components/onboarding-scaffold';
import { useOnboardingStepForm } from '../hooks/use-onboarding-step-form';
import { bodyStep } from '../model/onboarding-steps';

/** O4 — height (ruler) and weight (0.1 steps), with a live BMI card. */
export const BodyScreen = () => {
  const { t } = useTranslation();
  const step = useOnboardingStepForm(bodyStep);

  return (
    <FormProvider {...step.form}>
      <OnboardingScaffold
        step={step.stepIndex}
        title={t('onboarding.body.title')}
        subtitle={t('onboarding.body.subtitle')}
        footer={
          <NextButton
            label={t('onboarding.body.next')}
            disabled={!step.canSubmit}
            onPress={step.submit}
          />
        }>
        <BodyFields />
      </OnboardingScaffold>
    </FormProvider>
  );
};
