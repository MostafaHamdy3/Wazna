import { useTranslation } from 'react-i18next';

import type { DateKey } from '@/shared/lib/date';
import { ConfirmDialog } from '@/shared/ui';

import { useDeleteWeightFlow } from '../../hooks/use-delete-weight-flow';
import { DeleteWeightSection } from './delete-weight-section';

interface DeleteWeightDialogProps {
  date: DateKey;
  dateLabel: string;
  canDelete: boolean;
}

/** S6 edit mode: «امسح الوزن» and its confirm dialog. */
export const DeleteWeightDialog = ({ date, dateLabel, canDelete }: DeleteWeightDialogProps) => {
  const { t } = useTranslation();
  const deletion = useDeleteWeightFlow(date);

  return (
    <>
      <DeleteWeightSection canDelete={canDelete} onDelete={deletion.ask} />
      <ConfirmDialog
        visible={deletion.confirming}
        destructive
        title={t('progress.weight.edit.deleteTitle')}
        message={t('progress.weight.edit.deleteMessage', { date: dateLabel })}
        confirmLabel={t('progress.weight.edit.deleteConfirm')}
        cancelLabel={t('common.cancel')}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
        loading={deletion.isDeleting}
        testID="delete-weight-dialog"
      />
    </>
  );
};
