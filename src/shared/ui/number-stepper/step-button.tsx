import { IconButton } from '../icon-button';

interface StepButtonProps {
  icon: 'plus' | 'minus';
  label: string;
  disabled: boolean;
  onPress: () => void;
  onHoldStart: () => void;
  onHoldEnd: () => void;
  testID?: string;
}

/** ± button: tap to step, press and hold to repeat. */
export const StepButton = ({
  icon,
  label,
  disabled,
  onPress,
  onHoldStart,
  onHoldEnd,
  testID,
}: StepButtonProps) => {
  return (
    <IconButton
      icon={icon}
      variant="outline"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      onLongPress={onHoldStart}
      onPressOut={onHoldEnd}
      testID={testID}
    />
  );
};
