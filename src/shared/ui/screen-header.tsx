import type { ReactNode } from 'react';
import { View } from 'react-native';

import { IconButton } from './icon-button';
import { Text } from './text';

export interface ScreenHeaderProps {
  /** Spoken label of the back button, e.g. t('common.back'). */
  backLabel: string;
  onBack: () => void;
  title?: string;
  /** Actions at the reading end (favorite, edit…). */
  actions?: ReactNode;
  testID?: string;
}

/** Top bar of pushed screens (S1, S2, S3): back arrow, optional title, end actions. */
export const ScreenHeader = ({ backLabel, onBack, title, actions, testID }: ScreenHeaderProps) => {
  return (
    <View testID={testID} className="min-h-11 flex-row items-center gap-3">
      <IconButton
        icon="arrow-left"
        accessibilityLabel={backLabel}
        onPress={onBack}
        testID={testID ? `${testID}-back` : undefined}
      />
      <View className="flex-1">
        {title ? (
          <Text variant="h3" numberOfLines={1} accessibilityRole="header">
            {title}
          </Text>
        ) : null}
      </View>
      {actions ? <View className="flex-row items-center gap-2">{actions}</View> : null}
    </View>
  );
};
