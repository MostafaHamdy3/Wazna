import { View } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';

import type { DateKey } from '@/shared/lib/date';
import { ChartBox, Text, type Tone } from '@/shared/ui';
import { duration } from '@/shared/ui/motion';

import { useTargetBarChart } from '../hooks/use-target-bar-chart';
import { barSlotWidth } from '../model/bar-chart-layout';

interface TargetBarChartProps {
  values: readonly number[];
  days: readonly DateKey[];
  target: number;
  tone: Tone;
  highlightOver?: boolean;
  /** Unit after a tapped day's value, e.g. «سعر». */
  unit: string;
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
/** Opacity of the other bars while one day is selected. */
const LOWLIGHT_OPACITY = 0.35;

/**
 * Daily bars with a dashed target line, left → right in both languages (§16). Every day is
 * labeled; a month that doesn't fit scrolls sideways, opened at its latest days. Tap a bar
 * for its value.
 */
export const TargetBarChart = ({
  values,
  days,
  target,
  tone,
  highlightOver = false,
  unit,
  accessibilityLabel,
  testID,
}: TargetBarChartProps) => {
  const chart = useTargetBarChart({ values, days, target, tone, highlightOver, unit });
  const axisText = { color: chart.colors.label, fontSize: AXIS_FONT_SIZE };

  return (
    <View className="gap-2">
      <ChartBox
        height={PLOT_HEIGHT + LABELS_HEIGHT}
        accessibilityLabel={accessibilityLabel}
        testID={testID}>
        {(width) => {
          const plotWidth = width - Y_AXIS_WIDTH - EDGE_SPACING * 2;
          const slot = barSlotWidth(plotWidth, values.length);
          const scrolls = slot * values.length > plotWidth;
          return (
            <BarChart
              // Remount on a new period so a month opens at its end again.
              key={days[0]}
              data={chart.data}
              width={plotWidth + EDGE_SPACING * 2}
              height={PLOT_HEIGHT}
              barWidth={slot * BAR_SHARE}
              spacing={slot * (1 - BAR_SHARE)}
              initialSpacing={EDGE_SPACING}
              endSpacing={EDGE_SPACING}
              disableScroll={!scrolls}
              scrollToEnd={scrolls}
              showScrollIndicator={false}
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
              highlightEnabled
              lowlightOpacity={LOWLIGHT_OPACITY}
              focusedBarIndex={chart.selectedIndex}
              onPress={chart.selectBar}
              onBackgroundPress={chart.clearSelection}
              isAnimated
              animationDuration={duration.progress}
            />
          );
        }}
      </ChartBox>
      <Text
        variant="caption"
        accessibilityLiveRegion="polite"
        className={`text-center ${chart.hasSelection ? 'text-foreground' : 'text-muted'}`}
        testID={testID ? `${testID}-selection` : undefined}>
        {chart.selection}
      </Text>
    </View>
  );
};
