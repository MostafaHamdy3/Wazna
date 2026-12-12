import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useTargets } from '@/features/profile';
import { formatShortDate, todayKey } from '@/shared/lib/date';
import { useTabBarInset } from '@/shared/ui';

import { buildReport, type ReportTargets } from '../model/build-report';
import { periodRange, type ReportPeriod } from '../model/report-period';
import { useReportSummary } from './use-report-summary';

export type ReportsStatus = 'loading' | 'error' | 'empty' | 'ready';

/** T3-B state: the period (week / month), paging back, and the report for it. */
export const useReportsPanel = () => {
  const { t, i18n } = useTranslation();
  const language = i18n.language;
  const [period, setPeriod] = useState<ReportPeriod>('week');
  const [offset, setOffset] = useState(0);
  const range = periodRange(period, offset, todayKey());
  const summary = useReportSummary(range.from, range.to);
  const targets = useTargets();
  const bottomInset = useTabBarInset();

  const reportTargets: ReportTargets = {
    kcal: targets?.calories ?? 0,
    protein: targets?.proteinG ?? 0,
  };
  const report = summary.data ? buildReport(summary.data, range.days, reportTargets) : null;

  const status: ReportsStatus =
    summary.status === 'pending'
      ? 'loading'
      : summary.status === 'error'
        ? 'error'
        : report && report.kpis.daysLogged > 0
          ? 'ready'
          : 'empty';

  return {
    period,
    changePeriod: (next: ReportPeriod) => {
      setPeriod(next);
      setOffset(0);
    },
    rangeLabel: t('reports.range', {
      from: formatShortDate(range.from, language),
      to: formatShortDate(range.to, language),
    }),
    previous: () => setOffset((o) => o + 1),
    next: () => setOffset((o) => Math.max(0, o - 1)),
    canGoNext: offset > 0,
    status,
    report,
    days: range.days,
    targets: reportTargets,
    retry: () => void summary.refetch(),
    bottomInset,
  };
};
