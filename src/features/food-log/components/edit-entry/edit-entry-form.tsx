import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { Button, ConfirmDialog, ScreenScaffold } from '@/shared/ui';

import { useDeleteEntryFlow } from '../../hooks/use-delete-entry-flow';
import { useEditEntryForm } from '../../hooks/use-edit-entry-form';
import type { LogEntry } from '../../model/log-entry';
import { AmountCard } from '../amount/amount-card';
import { MealPicker } from '../amount/meal-picker';
import { DeleteEntryRow } from './delete-entry-row';
import { EntrySummaryCard } from './entry-summary-card';

interface EditEntryFormProps {
  entry: LogEntry;
  header: ReactNode;
}

/** S4 body once the entry is loaded: summary, amount, meal, save and delete. */
export const EditEntryForm = ({ entry, header }: EditEntryFormProps) => {
  const { t } = useTranslation();
  const form = useEditEntryForm(entry);
  const deletion = useDeleteEntryFlow(entry.id);

  return (
    <ScreenScaffold
      variant="sheet"
      testID="edit-entry"
      header={header}
      footer={
        <Button
          label={form.saveLabel}
          leadingIcon="check"
          onPress={form.save}
          disabled={!form.canSave}
          loading={form.isSaving}
          testID="entry-save"
        />
      }>
      <EntrySummaryCard name={form.name} subtitle={form.subtitle} macros={entry} />
      <AmountCard amount={form.amount} servingLabel={form.servingLabel} />
      <MealPicker
        title={t('today.entry.mealTitle')}
        value={form.mealTime}
        onChange={form.setMealTime}
      />
      <DeleteEntryRow onPress={deletion.ask} />
      <ConfirmDialog
        visible={deletion.confirming}
        destructive
        title={t('today.entry.deleteTitle')}
        message={t('today.entry.deleteMessage', { date: form.date })}
        confirmLabel={t('today.entry.deleteConfirm')}
        cancelLabel={t('common.cancel')}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
        loading={deletion.isDeleting}
        testID="delete-entry-dialog"
      />
    </ScreenScaffold>
  );
};
