import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '@/shared/ui';

export const KitSection = ({ title, children }: { title: string; children: ReactNode }) => {
  return (
    <View className="gap-3 rounded-card border border-border bg-surface p-4">
      <Text variant="h3">{title}</Text>
      {children}
    </View>
  );
};
