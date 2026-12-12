import { Children, Fragment, type ReactNode } from 'react';
import { View } from 'react-native';

import { Card, Text } from '@/shared/ui';

interface SettingsSectionProps {
  title: string;
  children: ReactNode;
  testID?: string;
}

/** A titled group of T4 rows on one card, with dividers between rows. */
export const SettingsSection = ({ title, children, testID }: SettingsSectionProps) => {
  const rows = Children.toArray(children);
  return (
    <View className="gap-2" testID={testID}>
      <Text
        variant="body-sm"
        weight="semibold"
        className="px-1 text-muted"
        accessibilityRole="header">
        {title}
      </Text>
      <Card className="py-1">
        {rows.map((row, i) => (
          <Fragment key={i}>
            {i > 0 ? <View className="h-px bg-border" /> : null}
            {row}
          </Fragment>
        ))}
      </Card>
    </View>
  );
};
