import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { ReactNode } from 'react';

import type { IconName } from '@/shared/icons';

import { EmptyState } from './empty-state';
import { Text } from './text';

export interface ComingSoonProps {
  title: string;
  heading: string;
  message: string;
  icon: IconName;
  children?: ReactNode;
}

/** Temporary tab screen until its phase is built. */
export const ComingSoon = ({ title, heading, message, icon, children }: ComingSoonProps) => {
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-1 gap-6 bg-background px-5" style={{ paddingTop: insets.top + 16 }}>
      <Text variant="h1" accessibilityRole="header">
        {title}
      </Text>
      <EmptyState icon={icon} title={heading} message={message} />
      {children}
    </View>
  );
};
