import { View } from 'react-native';

import { solidBg, type Tone } from './tones';

export interface StackedBarSegment {
  /** Share in percent (0–100). */
  percent: number;
  tone: Tone;
}

export interface StackedBarProps {
  segments: readonly StackedBarSegment[];
  /** Spoken summary, e.g. «بروتين 12% · كارب 68% · دهون 20%». */
  accessibilityLabel: string;
  testID?: string;
}

/** One bar split into colored shares (S1 calorie split, T3-B macro split). Fills from the start. */
export const StackedBar = ({ segments, accessibilityLabel, testID }: StackedBarProps) => {
  return (
    <View
      accessible
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      className="h-2.5 flex-row overflow-hidden rounded-chip bg-surface-2">
      {segments.map((segment, index) =>
        segment.percent > 0 ? (
          // Dynamic width: the one value Uniwind classes can't express.
          <View
            key={index}
            className={`h-full ${solidBg[segment.tone]}`}
            style={{ width: `${segment.percent}%` }}
          />
        ) : null,
      )}
    </View>
  );
};
