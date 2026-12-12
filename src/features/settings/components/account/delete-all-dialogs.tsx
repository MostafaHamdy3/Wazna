import { useTranslation } from 'react-i18next';

import { ConfirmDialog } from '@/shared/ui';

interface DeleteAllDialogsProps {
  warning: boolean;
  final: boolean;
  busy: boolean;
  onContinue: () => void;
  onConfirm: () => void;
  onCancel: () => void;
}

/** The two confirms before «امسح كل البيانات» wipes everything. */
export const DeleteAllDialogs = ({
  warning,
  final,
  busy,
  onContinue,
  onConfirm,
  onCancel,
}: DeleteAllDialogsProps) => {
  const { t } = useTranslation();
  return (
    <>
      <ConfirmDialog
        visible={warning}
        destructive
        title={t('settings.deleteAll.confirmTitle')}
        message={t('settings.deleteAll.confirmMessage')}
        confirmLabel={t('settings.deleteAll.continue')}
        cancelLabel={t('common.cancel')}
        onConfirm={onContinue}
        onCancel={onCancel}
        testID="delete-all-warning"
      />
      <ConfirmDialog
        visible={final}
        destructive
        title={t('settings.deleteAll.finalTitle')}
        message={t('settings.deleteAll.finalMessage')}
        confirmLabel={t('settings.deleteAll.confirm')}
        cancelLabel={t('common.cancel')}
        loading={busy}
        onConfirm={onConfirm}
        onCancel={onCancel}
        testID="delete-all-final"
      />
    </>
  );
};
