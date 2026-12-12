import { FormProvider } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { BasicsFields } from '../components/fields/basics-fields';
import { NextButton } from '../components/next-button';
import { OnboardingScaffold } from '../components/onboarding-scaffold';
import { useOnboardingStepForm } from '../hooks/use-onboarding-step-form';
import { basicsStep } from '../model/onboarding-steps';

export const BasicsScreen = () => {
  const { t } = useTranslation();
  const step = useOnboardingStepForm(basicsStep);

  return (
    <FormProvider {...step.form}>
      <OnboardingScaffold
        step={step.stepIndex}
        title={t('onboarding.basics.title')}
        subtitle={t('onboarding.basics.subtitle')}
        footer={
          <NextButton
            label={t('onboarding.basics.next')}
            disabled={!step.canSubmit}
            onPress={step.submit}
          />
        }>
        <BasicsFields />
      </OnboardingScaffold>
    </FormProvider>
  );
};
