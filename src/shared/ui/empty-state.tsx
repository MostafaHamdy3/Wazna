import { View } from 'react-native';

import type { IconName } from '@/shared/icons';

import { Button, type ButtonVariant } from './button';
import { IconBadge } from './icon-badge';
import { Text } from './text';
import type { Tone } from './tones';

export interface EmptyStateProps {
  icon: IconName;
  title: string;
  message: string;
  tone?: Tone;
  action?: { label: string; onPress: () => void; variant?: ButtonVariant };
  testID?: string;
}

/** Empty list / no data: icon, title, one line, optional action. */
export const EmptyState = ({
  icon,
  title,
  message,
  tone = 'primary',
  action,
  testID,
}: EmptyStateProps) => {
  return (
    <View
      testID={testID}
      className="items-center gap-3 rounded-card border border-border bg-surface p-6">
      <IconBadge icon={icon} tone={tone} size="lg" />
      <Text variant="h3" className="text-center">
        {title}
      </Text>
      <Text variant="body-sm" className="text-center text-muted">
        {message}
      </Text>
      {action ? (
        <View className="pt-1">
          <Button
            label={action.label}
            onPress={action.onPress}
            variant={action.variant ?? 'primary'}
            size="md"
            fullWidth={false}
          />
        </View>
      ) : null}
    </View>
  );
};
