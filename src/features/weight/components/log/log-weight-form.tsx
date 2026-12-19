import type { ReactNode } from 'react';

import { Button, ScreenScaffold } from '@/shared/ui';

import { useLogWeightForm } from '../../hooks/use-log-weight-form';
import type { WeightEntry } from '../../model/weight-entry';
import { DeleteWeightDialog } from './delete-weight-dialog';
import { LogDateCard } from './log-date-card';
import { WeightAmountCard } from './weight-amount-card';

interface LogWeightFormProps {
  /** The weigh-in being edited, or null for a new one. */
  entry: WeightEntry | null;
  header: ReactNode;
}

/** S6 body: weight, day, «احفظ», and in edit mode «امسح الوزن». */
export const LogWeightForm = ({ entry, header }: LogWeightFormProps) => {
  const form = useLogWeightForm(entry);

  return (
    <ScreenScaffold
      variant="sheet"
      testID="log-weight"
      header={header}
      footer={
        <Button
          label={form.saveLabel}
          leadingIcon="circle-check"
          onPress={form.submit}
          loading={form.isSaving}
          disabled={!form.canSave}
          testID="weight-save"
        />
      }>
      <WeightAmountCard
        weightKg={form.weightKg}
        onChange={form.setWeightKg}
        onAdjust={form.adjust}
      />
      <LogDateCard
        dateLabel={form.dateLabel}
        dayPicker={form.dayPicker}
        fromStart={form.fromStart}
        updatesTargets={form.updatesTargets}
      />
      {entry ? (
        <DeleteWeightDialog
          date={entry.date}
          dateLabel={form.dateLabel}
          canDelete={form.canDelete}
        />
      ) : null}
    </ScreenScaffold>
  );
};
