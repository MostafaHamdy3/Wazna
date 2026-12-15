import { View } from 'react-native';

import { Icon } from '@/shared/icons';
import { PressableScale, Text } from '@/shared/ui';

interface CsvPartRowProps {
  title: string;
  /** «128 صنف»; hidden while the counts load. */
  count: string | null;
  checked: boolean;
  onToggle: () => void;
  disabled: boolean;
  testID: string;
}

/** One S9 checkbox row: check · what the file holds · how many rows. */
export const CsvPartRow = ({
  title,
  count,
  checked,
  onToggle,
  disabled,
  testID,
}: CsvPartRowProps) => {
  return (
    <PressableScale
      accessibilityRole="checkbox"
      accessibilityLabel={count ? `${title}, ${count}` : title}
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={onToggle}
      testID={testID}
      className="min-h-14 flex-row items-center gap-3 rounded-control border border-border bg-surface px-4 py-3 active:opacity-70">
      {checked ? (
        <View className="size-6 items-center justify-center rounded-md bg-primary">
          <Icon name="check" size={14} color="primary-foreground" strokeWidth={3} />
        </View>
      ) : (
        <View className="size-6 rounded-md border-2 border-border" />
      )}
      <Text variant="body-sm" weight="medium" className="flex-1">
        {title}
      </Text>
      {count ? (
        <Text variant="caption" className="text-muted">
          {count}
        </Text>
      ) : null}
    </PressableScale>
  );
};
