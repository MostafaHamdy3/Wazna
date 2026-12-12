import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useLayoutWidth } from '@/shared/hooks/use-layout-width';

export interface ChartBoxProps {
  height: number;
  /** Spoken summary of the chart (charts aren't readable by screen readers). */
  accessibilityLabel: string;
  /** Renders the chart once the box width is known. */
  children: (width: number) => ReactNode;
  testID?: string;
}

/**
 * Measures its width for a chart and keeps time running left → right in both languages (§16).
 * The fixed height avoids a jump while the width is measured.
 */
export const ChartBox = ({ height, accessibilityLabel, children, testID }: ChartBoxProps) => {
  const { width, onLayout } = useLayoutWidth();

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      onLayout={onLayout}
      testID={testID}
      // `direction` is a layout style Uniwind has no class for.
      style={{ height, direction: 'ltr' }}>
      {width > 0 ? children(width) : null}
    </View>
  );
};
