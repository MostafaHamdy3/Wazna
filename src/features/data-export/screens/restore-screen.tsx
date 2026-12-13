import { useTranslation } from 'react-i18next';

import { Banner, Button, ConfirmDialog, ScreenScaffold, SheetHeader, Text } from '@/shared/ui';

import { BackupSummaryCard } from '../components/backup-summary-card';
import { useRestoreSheet } from '../hooks/use-restore-sheet';

/** Restore data (sheet): pick a JSON backup, review it, confirm the full replace. */
export const RestoreScreen = () => {
  const { t } = useTranslation();
  const sheet = useRestoreSheet();
  const busy = sheet.isPicking || sheet.isRestoring;

  return (
    <ScreenScaffold
      variant="sheet"
      testID="restore"
      header={
        <SheetHeader
          title={t('settings.restore.title')}
          closeLabel={t('common.close')}
          onClose={sheet.close}
          testID="restore-header"
        />
      }
      footer={
        <>
          {sheet.summary ? (
            <Button
              label={t('settings.restore.submit')}
              leadingIcon="upload"
              onPress={sheet.ask}
              disabled={busy}
              testID="restore-submit"
            />
          ) : null}
          <Button
            label={t(sheet.summary ? 'settings.restore.pickAnother' : 'settings.restore.pick')}
            leadingIcon="file-text"
            variant={sheet.summary ? 'secondary' : 'primary'}
            onPress={sheet.pick}
            loading={sheet.isPicking}
            disabled={sheet.isRestoring}
            testID="restore-pick"
          />
        </>
      }>
      <Text variant="body-sm" className="text-muted">
        {t('settings.restore.description')}
      </Text>
      <Banner
        tone="danger"
        icon="triangle-alert"
        title={t('settings.restore.replaceTitle')}
        message={t('settings.restore.replaceMessage')}
        testID="restore-warning"
      />
      {sheet.error ? (
        <Banner
          tone="danger"
          icon="info"
          message={t(`settings.restore.errors.${sheet.error}`)}
          testID="restore-error"
        />
      ) : null}
      {sheet.summary ? <BackupSummaryCard summary={sheet.summary} /> : null}
      <ConfirmDialog
        visible={sheet.confirming}
        destructive
        title={t('settings.restore.confirmTitle')}
        message={t('settings.restore.confirmMessage')}
        confirmLabel={t('settings.restore.confirm')}
        cancelLabel={t('common.cancel')}
        loading={sheet.isRestoring}
        onConfirm={sheet.confirm}
        onCancel={sheet.cancel}
        testID="restore-confirm"
      />
    </ScreenScaffold>
  );
};
