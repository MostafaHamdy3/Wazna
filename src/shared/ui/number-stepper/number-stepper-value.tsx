import { Pressable, type AccessibilityActionEvent } from 'react-native';

import { Text } from '../text';
import { UnitLabel } from './unit-label';

const ACTIONS = [{ name: 'increment' }, { name: 'decrement' }, { name: 'activate' }];

interface NumberStepperValueProps {
  label: string;
  unit?: string;
  accessibilityLabel: string;
  onPress: () => void;
  onAccessibilityAction: (e: AccessibilityActionEvent) => void;
  testID?: string;
}

/** The big number in display mode: tap to type, adjustable for screen readers. */
export const NumberStepperValue = ({
  label,
  unit,
  accessibilityLabel,
  onPress,
  onAccessibilityAction,
  testID,
}: NumberStepperValueProps) => {
  return (
    <Pressable
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: `${label} ${unit ?? ''}`.trim() }}
      accessibilityActions={ACTIONS}
      onAccessibilityAction={onAccessibilityAction}
      onPress={onPress}
      hitSlop={8}
      className="flex-row items-baseline gap-1.5"
      testID={testID ? `${testID}-edit` : undefined}>
      <Text variant="display" testID={testID ? `${testID}-value` : undefined}>
        {label}
      </Text>
      <UnitLabel unit={unit} />
    </Pressable>
  );
};
