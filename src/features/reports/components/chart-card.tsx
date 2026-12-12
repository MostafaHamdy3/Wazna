import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Card, Text } from '@/shared/ui';

interface ChartCardProps {
  title: string;
  /** e.g. «الهدف 2,450 سعر». */
  caption?: string;
  children: ReactNode;
}

/** A T3-B chart in a card with its title. */
export const ChartCard = ({ title, caption, children }: ChartCardProps) => {
  return (
    <Card className="gap-4">
      <View className="flex-row items-center justify-between gap-3">
        <Text variant="h3" accessibilityRole="header" className="flex-1">
          {title}
        </Text>
        {caption ? (
          <Text variant="caption" className="text-muted">
            {caption}
          </Text>
        ) : null}
      </View>
      {children}
    </Card>
  );
};
