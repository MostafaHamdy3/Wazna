import { TextInput, View, type TextInputProps } from 'react-native';

import { useFocusState } from '@/shared/hooks/use-focus-state';
import { useThemeColor } from '@/shared/hooks/use-theme-color';

import { FieldLabel } from './field-label';
import { Text } from './text';

export interface TextFieldProps extends Omit<TextInputProps, 'style' | 'className'> {
  label: string;
  /** Small hint at the end of the label row. */
  hint?: string;
  /** Error message (already translated). Shows the error state. */
  error?: string;
  unit?: string;
}

export const TextField = ({
  label,
  hint,
  error,
  unit,
  editable = true,
  onFocus,
  onBlur,
  ...rest
}: TextFieldProps) => {
  const focus = useFocusState(onFocus, onBlur);
  const placeholderColor = useThemeColor('muted');
  const border = error ? 'border-danger' : focus.focused ? 'border-primary' : 'border-transparent';

  return (
    <View className="gap-2">
      <FieldLabel label={label} hint={hint} />
      <View
        className={`min-h-13 flex-row items-center rounded-control border-2 bg-surface-2 px-4 ${border} ${
          editable ? '' : 'opacity-50'
        }`}>
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={error}
          editable={editable}
          placeholderTextColor={placeholderColor}
          onFocus={focus.onFocus}
          onBlur={focus.onBlur}
          className="flex-1 py-3 text-start text-body text-foreground font-regular ltr:font-en-regular"
          {...rest}
        />
        {unit ? (
          <Text variant="body-sm" className="text-muted">
            {unit}
          </Text>
        ) : null}
      </View>
      {error ? (
        <Text variant="caption" className="text-danger" accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
};
