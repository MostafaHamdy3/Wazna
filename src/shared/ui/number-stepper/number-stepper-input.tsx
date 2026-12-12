import { TextInput, View } from 'react-native';

import { UnitLabel } from './unit-label';

interface NumberStepperInputProps {
  draft: string;
  allowDecimal: boolean;
  unit?: string;
  accessibilityLabel: string;
  onChangeText: (text: string) => void;
  onCommit: () => void;
  testID?: string;
}

/** The big number in typing mode. Commits on blur or «done». */
export const NumberStepperInput = ({
  draft,
  allowDecimal,
  unit,
  accessibilityLabel,
  onChangeText,
  onCommit,
  testID,
}: NumberStepperInputProps) => {
  return (
    <View className="flex-row items-baseline gap-1.5">
      <TextInput
        value={draft}
        onChangeText={onChangeText}
        onBlur={onCommit}
        onSubmitEditing={onCommit}
        autoFocus
        selectTextOnFocus
        keyboardType={allowDecimal ? 'decimal-pad' : 'number-pad'}
        returnKeyType="done"
        maxLength={6}
        accessibilityLabel={accessibilityLabel}
        className="min-w-20 border-b-2 border-primary p-0 text-center text-display text-foreground font-bold ltr:font-en-bold"
        testID={testID}
      />
      <UnitLabel unit={unit} />
    </View>
  );
};
