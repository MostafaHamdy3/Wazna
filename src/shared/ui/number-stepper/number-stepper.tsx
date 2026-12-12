import { View } from 'react-native';

import { NumberStepperInput } from './number-stepper-input';
import { NumberStepperValue } from './number-stepper-value';
import { StepButton } from './step-button';
import { useNumberStepper } from './use-number-stepper';

export interface NumberStepperProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  /** Formats the big number (e.g. one decimal for weight). */
  format?: (value: number) => string;
  unit?: string;
  /** Spoken names, e.g. "السن". */
  accessibilityLabel: string;
  decrementLabel: string;
  incrementLabel: string;
  testID?: string;
}

const subId = (testID: string | undefined, suffix: string) =>
  testID ? `${testID}-${suffix}` : undefined;

/**
 * − value + with a big centered number. Press and hold to repeat.
 * Tap the number to type a value directly; it's clamped to [min, max] and snapped to `step`.
 */
export const NumberStepper = ({
  value,
  onChange,
  min,
  max,
  step = 1,
  format = String,
  unit,
  accessibilityLabel,
  decrementLabel,
  incrementLabel,
  testID,
}: NumberStepperProps) => {
  const stepper = useNumberStepper({ value, onChange, min, max, step });

  return (
    <View className="flex-row items-center justify-between" testID={testID}>
      <StepButton
        icon="minus"
        label={decrementLabel}
        disabled={!stepper.canDecrement}
        {...stepper.decrement}
        testID={subId(testID, 'dec')}
      />
      {stepper.draft !== null ? (
        <NumberStepperInput
          draft={stepper.draft}
          allowDecimal={stepper.allowDecimal}
          unit={unit}
          accessibilityLabel={accessibilityLabel}
          onChangeText={stepper.editDraft}
          onCommit={stepper.commit}
          testID={subId(testID, 'input')}
        />
      ) : (
        <NumberStepperValue
          label={format(value)}
          unit={unit}
          accessibilityLabel={accessibilityLabel}
          onPress={stepper.startEditing}
          onAccessibilityAction={stepper.onAccessibilityAction}
          testID={testID}
        />
      )}
      <StepButton
        icon="plus"
        label={incrementLabel}
        disabled={!stepper.canIncrement}
        {...stepper.increment}
        testID={subId(testID, 'inc')}
      />
    </View>
  );
};
