import type { IconName } from '@/shared/icons';
import { Button } from '@/shared/ui';

interface NextButtonProps {
  label: string;
  disabled: boolean;
  onPress: () => void;
  /** Leading icon instead of the forward arrow (O6 «احسب»). */
  icon?: IconName;
}

/** «التالي» for O3–O6. */
export const NextButton = ({ label, disabled, onPress, icon }: NextButtonProps) => {
  return (
    <Button
      label={label}
      leadingIcon={icon}
      forwardArrow={!icon}
      disabled={disabled}
      onPress={onPress}
      testID="onboarding-next"
    />
  );
};
