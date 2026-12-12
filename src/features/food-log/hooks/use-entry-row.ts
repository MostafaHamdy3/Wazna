import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { formatInt, formatNumber } from '@/shared/lib/format';

import { entryAmount, entryName } from '../model/entry-display';
import type { LogEntry } from '../model/log-entry';
import { editEntryHref } from '../model/route-params';

/** Display strings for a log entry row, and tap → S4. */
export const useEntryRow = (entry: LogEntry) => {
  const { t, i18n } = useTranslation();
  const amount = entryAmount(entry, i18n.language);

  return {
    name: entryName(entry, i18n.language),
    amount:
      amount.kind === 'grams'
        ? `${formatInt(amount.grams)} ${t('units.g')}`
        : amount.kind === 'serving'
          ? amount.label
          : t('today.meals.servings', { amount: formatNumber(amount.count), label: amount.label }),
    kcal: `${formatInt(entry.kcal)} ${t('units.kcal')}`,
    editHint: t('today.entry.editHint'),
    open: () => router.push(editEntryHref(entry.id)),
  };
};
