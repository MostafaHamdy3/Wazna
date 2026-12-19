import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { DateKey } from '@/shared/lib/date';
import { StackedBar, Text } from '@/shared/ui';

import { useReportCharts } from '../hooks/use-report-charts';
import type { Report, ReportTargets } from '../model/build-report';
import { ChartCard } from './chart-card';
import { KpiGrid } from './kpi-grid';
import { MacroLegend } from './macro-legend';
import { TargetBarChart } from './target-bar-chart';

interface ReportBodyProps {
  report: Report;
  days: readonly DateKey[];
  targets: ReportTargets;
}

/** T3-B content for a period with logs: KPIs, daily kcal + protein bars, macro split. */
export const ReportBody = ({ report, days, targets }: ReportBodyProps) => {
  const { t } = useTranslation();
  const charts = useReportCharts(report, targets);

  return (
    <View className="gap-4">
      <KpiGrid kpis={report.kpis} />
      <ChartCard title={charts.kcal.title} caption={charts.kcal.caption}>
        <TargetBarChart
          values={report.kcalByDay}
          days={days}
          target={targets.kcal}
          tone="kcal"
          highlightOver
          unit={t('units.kcal')}
          accessibilityLabel={charts.kcal.label}
          testID="reports-kcal-chart"
        />
      </ChartCard>
      <ChartCard title={charts.protein.title} caption={charts.protein.caption}>
        <TargetBarChart
          values={report.proteinByDay}
          days={days}
          target={targets.protein}
          tone="protein"
          unit={t('units.g')}
          accessibilityLabel={charts.protein.label}
          testID="reports-protein-chart"
        />
      </ChartCard>
      <ChartCard title={charts.split.title}>
        <StackedBar
          segments={charts.split.legend}
          accessibilityLabel={charts.split.label}
          testID="reports-split"
        />
        <MacroLegend items={charts.split.legend} />
      </ChartCard>
      <Text variant="caption" className="text-center text-muted">
        {t('reports.targetNote')}
      </Text>
    </View>
  );
};
