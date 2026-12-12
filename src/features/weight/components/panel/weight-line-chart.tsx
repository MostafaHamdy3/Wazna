import { LineChart } from 'react-native-gifted-charts';

import { ChartBox } from '@/shared/ui';
import { duration } from '@/shared/ui/motion';

import { useWeightLineChart } from '../../hooks/use-weight-line-chart';
import type { WeightEntry } from '../../model/weight-entry';

interface WeightLineChartProps {
  /** Oldest first, already downsampled. */
  points: readonly WeightEntry[];
}

const PLOT_HEIGHT = 180;
/** Room under the plot for the date labels. */
const LABELS_HEIGHT = 32;
const Y_AXIS_WIDTH = 36;
const EDGE_SPACING = 12;
const AXIS_FONT_SIZE = 11;

/** T3-A weight line (left → right in both languages). Animates on mount and range change only. */
export const WeightLineChart = ({ points }: WeightLineChartProps) => {
  const chart = useWeightLineChart(points);
  const axisText = { color: chart.colors.label, fontSize: AXIS_FONT_SIZE };

  return (
    <ChartBox
      height={PLOT_HEIGHT + LABELS_HEIGHT}
      accessibilityLabel={chart.accessibilityLabel}
      testID="weight-chart">
      {(width) => (
        <LineChart
          data={chart.data}
          width={width - Y_AXIS_WIDTH - EDGE_SPACING}
          height={PLOT_HEIGHT}
          adjustToWidth
          disableScroll
          initialSpacing={EDGE_SPACING}
          endSpacing={EDGE_SPACING}
          yAxisOffset={chart.scale.yAxisOffset}
          maxValue={chart.scale.maxValue}
          noOfSections={4}
          yAxisLabelWidth={Y_AXIS_WIDTH}
          yAxisThickness={0}
          yAxisTextStyle={axisText}
          xAxisColor={chart.colors.axis}
          xAxisLabelTextStyle={axisText}
          rulesColor={chart.colors.axis}
          color={chart.colors.line}
          thickness={3}
          hideDataPoints={!chart.showDots}
          dataPointsColor={chart.colors.line}
          dataPointsRadius={3}
          areaChart
          startFillColor={chart.colors.line}
          endFillColor={chart.colors.line}
          startOpacity={0.2}
          endOpacity={0}
          isAnimated
          animationDuration={duration.progress}
        />
      )}
    </ChartBox>
  );
};
