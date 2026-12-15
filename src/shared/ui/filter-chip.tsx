import { Icon, type IconName } from '@/shared/icons';

import { PressableScale } from './pressable-scale';
import { Text } from './text';

export interface FilterChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  icon?: IconName;
  testID?: string;
}

/** Selectable pill (category filters, meal picker, S2 sources). Use `Chip` for static badges. */
export const FilterChip = ({ label, selected, onPress, icon, testID }: FilterChipProps) => {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      onPress={onPress}
      testID={testID}
      className={`min-h-10 flex-row items-center gap-1.5 rounded-chip border px-4 active:opacity-70 ${
        selected ? 'border-primary bg-primary' : 'border-border bg-surface'
      }`}>
      {icon ? (
        <Icon name={icon} size={16} color={selected ? 'primary-foreground' : 'muted'} />
      ) : null}
      <Text
        variant="body-sm"
        weight={selected ? 'semibold' : 'medium'}
        className={selected ? 'text-primary-foreground' : 'text-foreground'}>
        {label}
      </Text>
    </PressableScale>
  );
};
