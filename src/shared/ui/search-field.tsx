import { Pressable, TextInput, View } from 'react-native';

import { useFocusState } from '@/shared/hooks/use-focus-state';
import { useThemeColor } from '@/shared/hooks/use-theme-color';
import { Icon } from '@/shared/icons';

export interface SearchFieldProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  /** Spoken name of the field. */
  accessibilityLabel: string;
  /** Spoken label of the clear (×) button. */
  clearLabel: string;
  testID?: string;
}

/** Search input with a leading magnifier and a clear button (T2, S2). */
export const SearchField = ({
  value,
  onChangeText,
  placeholder,
  accessibilityLabel,
  clearLabel,
  testID,
}: SearchFieldProps) => {
  const focus = useFocusState(undefined, undefined);
  const placeholderColor = useThemeColor('muted');

  return (
    <View
      className={`min-h-13 flex-row items-center gap-3 rounded-control border-2 bg-surface-2 px-4 ${
        focus.focused ? 'border-primary' : 'border-transparent'
      }`}>
      <Icon name="search" size={22} color="muted" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={placeholderColor}
        accessibilityLabel={accessibilityLabel}
        onFocus={focus.onFocus}
        onBlur={focus.onBlur}
        returnKeyType="search"
        autoCorrect={false}
        testID={testID}
        className="flex-1 py-3 text-start text-body text-foreground font-regular ltr:font-en-regular"
      />
      {value.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={clearLabel}
          onPress={() => onChangeText('')}
          hitSlop={12}
          testID={testID ? `${testID}-clear` : undefined}
          className="size-8 items-center justify-center rounded-chip active:opacity-70">
          <Icon name="x" size={20} color="muted" />
        </Pressable>
      ) : null}
    </View>
  );
};
