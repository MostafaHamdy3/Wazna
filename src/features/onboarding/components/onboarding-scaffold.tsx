import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/shared/ui';

import { OnboardingHeader } from './onboarding-header';

interface OnboardingScaffoldProps {
  /** 1..4 for O3–O6. Omit on O7. */
  step?: number;
  /** Replaces the step header (e.g. O7's «تم الحساب بنجاح»). */
  headerAccessory?: ReactNode;
  title: string;
  subtitle?: string;
  /** Sticky bottom action(s). */
  footer: ReactNode;
  children: ReactNode;
}

/** Layout for every onboarding screen: header, title, scrollable body, sticky action. */
export const OnboardingScaffold = ({
  step,
  headerAccessory,
  title,
  subtitle,
  footer,
  children,
}: OnboardingScaffoldProps) => {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-background">
      <View className="gap-4 px-5 pb-2" style={{ paddingTop: insets.top + 12 }}>
        <OnboardingHeader step={step} accessory={headerAccessory} />
      </View>

      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-6 px-5 pb-6 pt-4"
        keyboardShouldPersistTaps="handled">
        <View className="gap-2">
          <Text variant="h1" accessibilityRole="header">
            {title}
          </Text>
          {subtitle ? (
            <Text variant="body" className="text-muted">
              {subtitle}
            </Text>
          ) : null}
        </View>
        {children}
      </ScrollView>

      <View className="gap-3 px-5 pt-3" style={{ paddingBottom: insets.bottom + 12 }}>
        {footer}
      </View>
    </KeyboardAvoidingView>
  );
};
