import { FormProvider } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { DisclaimerNote } from '../components/disclaimer-note';
import { DraftSummary } from '../components/draft-summary';
import { GoalOptions } from '../components/fields/goal-options';
import { NextButton } from '../components/next-button';
import { OnboardingScaffold } from '../components/onboarding-scaffold';
import { useOnboardingStepForm } from '../hooks/use-onboarding-step-form';
import { goalStep } from '../model/onboarding-steps';

/** O6 — goal, with a summary of the previous answers. */
export const GoalScreen = () => {
  const { t } = useTranslation();
  const step = useOnboardingStepForm(goalStep);

  return (
    <FormProvider {...step.form}>
      <OnboardingScaffold
        step={step.stepIndex}
        title={t('onboarding.goal.title')}
        subtitle={t('onboarding.goal.subtitle')}
        footer={
          <>
            <NextButton
              label={t('onboarding.goal.next')}
              icon="sparkles"
              disabled={!step.canSubmit}
              onPress={step.submit}
            />
            <DisclaimerNote />
          </>
        }>
        <GoalOptions />
        <DraftSummary />
      </OnboardingScaffold>
    </FormProvider>
  );
};
