import { useTranslation } from 'react-i18next';

import { ConfirmDialog } from '@/shared/ui';

interface ResetConfirmDialogProps {
  visible: boolean;
  busy: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Destructive confirm before wiping everything (E1 «ابدأ من جديد»). */
export const ResetConfirmDialog = ({
  visible,
  busy,
  onConfirm,
  onCancel,
}: ResetConfirmDialogProps) => {
  const { t } = useTranslation();
  return (
    <ConfirmDialog
      visible={visible}
      destructive
      title={t('settings.recovery.confirmTitle')}
      message={t('settings.recovery.confirmMessage')}
      details={t('settings.recovery.confirmDetails')}
      confirmLabel={t('settings.recovery.confirm')}
      cancelLabel={t('common.cancel')}
      loading={busy}
      onConfirm={onConfirm}
      onCancel={onCancel}
      testID="recovery-confirm"
    />
  );
};
