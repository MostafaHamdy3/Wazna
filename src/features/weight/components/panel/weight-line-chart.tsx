import { View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import { ChartBox, Text } from '@/shared/ui';
import { duration } from '@/shared/ui/motion';

import { useWeightLineChart } from '../../hooks/use-weight-line-chart';
import { WEIGHT_CHART_SECTIONS } from '../../model/chart-scale';
import { isLabeledPoint, weightLineLayout } from '../../model/line-layout';
import type { WeightEntry } from '../../model/weight-entry';
import { WeightPointLabel } from './weight-point-label';

interface WeightLineChartProps {
  /** Oldest first, already downsampled. */
  points: readonly WeightEntry[];
}

const PLOT_HEIGHT = 180;
/** Room under the plot for the day labels. */
const LABELS_HEIGHT = 32;
/** Fits a two-digit day at the caption size, with room to tap. */
const LABEL_WIDTH = 28;
/** Half a label at each end, so the first and last labels aren't clipped. */
const EDGE_SPACING = LABEL_WIDTH / 2;
const Y_AXIS_WIDTH = 36;
const AXIS_FONT_SIZE = 11;
const DOT_RADIUS = 3;
const SELECTED_DOT_RADIUS = 6;

/**
 * T3-A weight line (left → right in both languages), with the day of the month under each point
 * (every n-th one when they don't fit). Tap a point or its day for its date + weight.
 * Animates on mount and range change only.
 */
export const WeightLineChart = ({ points }: WeightLineChartProps) => {
  const chart = useWeightLineChart(points);
  const axisText = { color: chart.colors.label, fontSize: AXIS_FONT_SIZE };

  return (
    <View className="gap-2">
      <ChartBox
        height={PLOT_HEIGHT + LABELS_HEIGHT}
        accessibilityLabel={chart.accessibilityLabel}
        testID="weight-chart">
        {(width) => {
          const plotWidth = width - Y_AXIS_WIDTH - EDGE_SPACING;
          const count = chart.rows.length;
          const layout = weightLineLayout(plotWidth, count, EDGE_SPACING, chart.mirrored);
          const data = chart.rows.map((row, index) => ({
            value: row.value,
            labelComponent: isLabeledPoint(index, count, layout.spacing, LABEL_WIDTH)
              ? () => (
                  <WeightPointLabel
                    day={row.day}
                    date={row.date}
                    selected={index === chart.selectedIndex}
                    width={LABEL_WIDTH}
                    slotWidth={layout.spacing}
                    onPress={() => chart.togglePoint(index)}
                  />
                )
              : undefined,
          }));
          return (
            <LineChart
              data={data}
              width={plotWidth}
              height={PLOT_HEIGHT}
              disableScroll
              spacing={layout.spacing}
              initialSpacing={layout.initialSpacing}
              endSpacing={layout.endSpacing}
              xAxisLength={layout.axisLength}
              rulesLength={layout.axisLength}
              yAxisOffset={chart.scale.yAxisOffset}
              maxValue={chart.scale.maxValue}
              noOfSections={WEIGHT_CHART_SECTIONS}
              yAxisLabelWidth={Y_AXIS_WIDTH}
              yAxisThickness={0}
              yAxisTextStyle={axisText}
              xAxisColor={chart.colors.axis}
              rulesColor={chart.colors.axis}
              color={chart.colors.line}
              thickness={3}
              hideDataPoints={!chart.showDots}
              dataPointsColor={chart.colors.line}
              dataPointsRadius={DOT_RADIUS}
              focusEnabled
              unFocusOnPressOut={false}
              focusedDataPointIndex={chart.focusedDataIndex}
              focusedDataPointColor={chart.colors.line}
              focusedDataPointRadius={SELECTED_DOT_RADIUS}
              onFocus={(_item: unknown, index: number) => chart.toggleDataPoint(index)}
              areaChart
              startFillColor={chart.colors.line}
              endFillColor={chart.colors.line}
              startOpacity={0.2}
              endOpacity={0}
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
        testID="weight-chart-selection">
        {chart.selection}
      </Text>
    </View>
  );
};
