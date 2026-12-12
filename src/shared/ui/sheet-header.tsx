import { View } from 'react-native';

import { IconButton } from './icon-button';
import { Text } from './text';

export interface SheetHeaderProps {
  title: string;
  /** Spoken label of the close button, e.g. t('common.close'). */
  closeLabel: string;
  onClose: () => void;
  testID?: string;
}

/** Top bar of sheets (S4, S5, S6…): title at the reading start, close (×) at the end. */
export const SheetHeader = ({ title, closeLabel, onClose, testID }: SheetHeaderProps) => {
  return (
    <View testID={testID} className="min-h-11 flex-row items-center gap-3">
      <Text variant="h3" numberOfLines={2} accessibilityRole="header" className="flex-1">
        {title}
      </Text>
      <IconButton
        icon="x"
        accessibilityLabel={closeLabel}
        onPress={onClose}
        testID={testID ? `${testID}-close` : undefined}
      />
    </View>
  );
};
