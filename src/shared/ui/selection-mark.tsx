import { View } from 'react-native';

import { Icon } from '@/shared/icons';

/** Selection mark: empty ring, or a filled primary circle with a check. */
export const SelectionMark = ({ selected }: { selected: boolean }) => {
  return selected ? (
    <View className="size-6 items-center justify-center rounded-chip bg-primary">
      <Icon name="check" size={14} color="primary-foreground" strokeWidth={3} />
    </View>
  ) : (
    <View className="size-6 rounded-chip border-2 border-border" />
  );
};
