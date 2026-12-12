import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Chip, IconButton, StepProgress } from '@/shared/ui';

import { useOnboardingHeader } from '../hooks/use-onboarding-header';
import { ONBOARDING_STEPS } from '../model/onboarding-steps';

interface OnboardingHeaderProps {
  step?: number;
  /** Shown instead of the step chip (O7). */
  accessory?: ReactNode;
}

/** Back button + step chip + step indicator. */
export const OnboardingHeader = ({ step, accessory }: OnboardingHeaderProps) => {
  const { t } = useTranslation();
  const header = useOnboardingHeader(step);

  return (
    <View className="min-h-11 flex-row items-center gap-2">
      {header.canGoBack && (
        <IconButton
          icon="arrow-left"
          accessibilityLabel={t('common.back')}
          onPress={header.goBack}
          testID="onboarding-back"
        />
      )}
      <View className="min-w-0 flex-1">
        {step ? (
          <StepProgress
            current={step}
            total={ONBOARDING_STEPS}
            accessibilityLabel={header.stepLabel}
          />
        ) : null}
      </View>
      <View className="shrink-0">
        {step ? <Chip label={header.stepLabel} tone="primary" /> : accessory}
      </View>
    </View>
  );
};
