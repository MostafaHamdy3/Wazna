import { useTranslation } from 'react-i18next';

import { formatInt } from '@/shared/lib/format';

import type { Report, ReportTargets } from '../model/build-report';

/** Titles, target captions and spoken summaries of the T3-B charts. */
export const useReportCharts = (report: Report, targets: ReportTargets) => {
  const { t } = useTranslation();
  const { avgKcal, avgProtein } = report.kpis;
  const { protein, carbs, fat } = report.split;

  return {
    kcal: {
      title: t('reports.kcalChart'),
      caption: t('reports.target', { value: `${formatInt(targets.kcal)} ${t('units.kcal')}` }),
      label: t('reports.chartLabel', {
        title: t('reports.kcalChart'),
        avg: formatInt(avgKcal ?? 0),
        target: formatInt(targets.kcal),
      }),
    },
    protein: {
      title: t('reports.proteinChart'),
      caption: t('reports.target', { value: `${formatInt(targets.protein)} ${t('units.g')}` }),
      label: t('reports.chartLabel', {
        title: t('reports.proteinChart'),
        avg: formatInt(avgProtein ?? 0),
        target: formatInt(targets.protein),
      }),
    },
    split: {
      title: t('reports.macroSplit'),
      label: t('reports.macroSplitLabel', { protein, carbs, fat }),
      legend: [
        { key: 'protein', label: t('today.macros.protein'), percent: protein, tone: 'protein' },
        { key: 'carbs', label: t('today.macros.carbs'), percent: carbs, tone: 'carbs' },
        { key: 'fat', label: t('today.macros.fat'), percent: fat, tone: 'fat' },
      ] as const,
    },
  };
};
