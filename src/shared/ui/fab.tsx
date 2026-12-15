import { Icon, type IconName } from '@/shared/icons';

import { PressableScale } from './pressable-scale';

export interface FabProps {
  accessibilityLabel: string;
  onPress: () => void;
  icon?: IconName;
  /** Distance from the bottom edge (e.g. above the tab bar). */
  bottom: number;
  testID?: string;
}

/** Distance from the reading-end edge (screen padding). */
const EDGE_OFFSET = 20;

/** Floating action button at the reading-end bottom corner. */
export const Fab = ({ accessibilityLabel, onPress, icon = 'plus', bottom, testID }: FabProps) => {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      testID={testID}
      // RN's logical `end` (right in LTR, left in RTL); Uniwind's `end-*` isn't applied here.
      style={{ bottom, end: EDGE_OFFSET }}
      className="absolute size-14 items-center justify-center rounded-chip bg-primary active:opacity-80">
      <Icon name={icon} size={28} color="primary-foreground" />
    </PressableScale>
  );
};
