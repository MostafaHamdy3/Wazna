import { useTranslation } from 'react-i18next';

import type { IconName } from '@/shared/icons';
import { formatInt, formatSignedOneDecimal } from '@/shared/lib/format';
import type { Tone } from '@/shared/ui';

import type { ReportKpis } from '../model/build-report';

export interface KpiTile {
  key: string;
  label: string;
  value: string;
  icon: IconName;
  tone: Tone;
}

/** Shown when a KPI has no data (e.g. fewer than 2 weigh-ins). */
const NO_VALUE = '—';

/** The 7 T3-B KPI tiles (§16), in pairs for the 2-column grid. */
export const useKpiTiles = (kpis: ReportKpis): KpiTile[][] => {
  const { t } = useTranslation();
  const withUnit = (value: number | null, unit: 'kcal' | 'g' | 'kg' | 'ml', format = formatInt) =>
    value === null ? NO_VALUE : `${format(value)} ${t(`units.${unit}`)}`;

  const tiles: KpiTile[] = [
    {
      key: 'avgKcal',
      label: t('reports.kpi.avgKcal'),
      value: withUnit(kpis.avgKcal, 'kcal'),
      icon: 'flame',
      tone: 'kcal',
    },
    {
      key: 'avgProtein',
      label: t('reports.kpi.avgProtein'),
      value: withUnit(kpis.avgProtein, 'g'),
      icon: 'beef',
      tone: 'protein',
    },
    {
      key: 'daysLogged',
      label: t('reports.kpi.daysLogged'),
      value: `${kpis.daysLogged} / ${kpis.totalDays}`,
      icon: 'calendar',
      tone: 'primary',
    },
    {
      key: 'daysOnTarget',
      label: t('reports.kpi.daysOnTarget'),
      value: String(kpis.daysOnTarget),
      icon: 'target',
      tone: 'primary',
    },
    {
      key: 'proteinDays',
      label: t('reports.kpi.proteinDays'),
      value: String(kpis.proteinDays),
      icon: 'circle-check',
      tone: 'protein',
    },
    {
      key: 'weightChange',
      label: t('reports.kpi.weightChange'),
      value: withUnit(kpis.weightChangeKg, 'kg', formatSignedOneDecimal),
      icon: 'scale',
      tone: 'muted',
    },
    {
      key: 'avgWater',
      label: t('reports.kpi.avgWater'),
      value: withUnit(kpis.avgWaterMl, 'ml'),
      icon: 'droplet',
      tone: 'water',
    },
  ];

  return Array.from({ length: Math.ceil(tiles.length / 2) }, (_, i) =>
    tiles.slice(i * 2, i * 2 + 2),
  );
};
