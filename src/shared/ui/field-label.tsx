import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from './text';

export interface FieldLabelProps {
  label: string;
  /** Small hint at the end of the row. */
  hint?: string;
  /** Leading visual, e.g. a small <IconBadge>. */
  icon?: ReactNode;
}

/** Label row above a control or a group of controls: title at the start, hint at the end. */
export const FieldLabel = ({ label, hint, icon }: FieldLabelProps) => {
  return (
    <View className="flex-row items-center justify-between gap-2">
      <View className="flex-row items-center gap-2">
        {icon}
        <Text variant="body-sm" className="font-semibold ltr:font-en-semibold">
          {label}
        </Text>
      </View>
      {hint ? (
        <Text variant="caption" className="text-muted">
          {hint}
        </Text>
      ) : null}
    </View>
  );
};
