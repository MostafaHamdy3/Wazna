import { BarChart } from 'react-native-gifted-charts';

import type { DateKey } from '@/shared/lib/date';
import { ChartBox, type Tone } from '@/shared/ui';
import { duration } from '@/shared/ui/motion';

import { useTargetBarChart } from '../hooks/use-target-bar-chart';

interface TargetBarChartProps {
  values: readonly number[];
  days: readonly DateKey[];
  target: number;
  tone: Tone;
  highlightOver?: boolean;
  /** Spoken summary of the chart. */
  accessibilityLabel: string;
  testID?: string;
}

const PLOT_HEIGHT = 160;
const LABELS_HEIGHT = 28;
const Y_AXIS_WIDTH = 40;
const EDGE_SPACING = 6;
/** Share of each day's slot taken by its bar (the rest is the gap). */
const BAR_SHARE = 0.6;
const BAR_RADIUS = 4;
const AXIS_FONT_SIZE = 11;
const TARGET_DASH = 4;

/** Daily bars with a dashed target line, left → right in both languages (§16). */
export const TargetBarChart = ({
  values,
  days,
  target,
  tone,
  highlightOver = false,
  accessibilityLabel,
  testID,
}: TargetBarChartProps) => {
  const chart = useTargetBarChart({ values, days, target, tone, highlightOver });
  const axisText = { color: chart.colors.label, fontSize: AXIS_FONT_SIZE };

  return (
    <ChartBox
      height={PLOT_HEIGHT + LABELS_HEIGHT}
      accessibilityLabel={accessibilityLabel}
      testID={testID}>
      {(width) => {
        const plotWidth = width - Y_AXIS_WIDTH - EDGE_SPACING * 2;
        const slot = plotWidth / Math.max(values.length, 1);
        return (
          <BarChart
            data={chart.data}
            width={plotWidth}
            height={PLOT_HEIGHT}
            barWidth={slot * BAR_SHARE}
            spacing={slot * (1 - BAR_SHARE)}
            initialSpacing={EDGE_SPACING}
            endSpacing={EDGE_SPACING}
            disableScroll
            maxValue={chart.maxValue}
            noOfSections={4}
            barBorderRadius={BAR_RADIUS}
            yAxisLabelWidth={Y_AXIS_WIDTH}
            yAxisThickness={0}
            yAxisTextStyle={axisText}
            xAxisColor={chart.colors.axis}
            xAxisLabelTextStyle={axisText}
            rulesColor={chart.colors.axis}
            showReferenceLine1={target > 0}
            referenceLine1Position={target}
            referenceLine1Config={{
              color: chart.colors.target,
              thickness: 1.5,
              dashWidth: TARGET_DASH,
              dashGap: TARGET_DASH,
            }}
            isAnimated
            animationDuration={duration.progress}
          />
        );
      }}
    </ChartBox>
  );
};
