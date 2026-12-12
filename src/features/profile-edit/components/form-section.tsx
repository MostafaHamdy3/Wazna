import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '@/shared/ui';

/** A titled group of S8 fields («مستوى النشاط اليومي», «تحديد الهدف الغذائي»). */
export const FormSection = ({ title, children }: { title: string; children: ReactNode }) => {
  return (
    <View className="gap-3">
      <Text variant="body" weight="semibold" accessibilityRole="header">
        {title}
      </Text>
      {children}
    </View>
  );
};
