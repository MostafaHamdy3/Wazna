import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Banner } from '@/shared/ui';

import { useDeleteAllData } from '../../hooks/use-delete-all-data';
import { DeleteAllDialogs } from './delete-all-dialogs';
import { SettingsRow } from './settings-row';
import { SettingsSection } from './settings-section';

/** T4 «بياناتك»: export (S9, disabled until built) and «امسح كل البيانات». */
export const DataSection = () => {
  const { t } = useTranslation();
  const deleteAll = useDeleteAllData();

  return (
    <View className="gap-3">
      <SettingsSection title={t('settings.sections.data')} testID="settings-data">
        <SettingsRow
          icon="download"
          tone="protein"
          title={t('settings.export.title')}
          value={t('common.comingSoon.title')}
          disabled
          onPress={() => undefined}
          testID="settings-export"
        />
        <SettingsRow
          icon="trash"
          destructive
          title={t('settings.deleteAll.title')}
          onPress={deleteAll.ask}
          testID="settings-delete-all"
        />
      </SettingsSection>
      {deleteAll.failed ? (
        <Banner tone="danger" icon="triangle-alert" message={t('settings.deleteAll.failed')} />
      ) : null}
      <DeleteAllDialogs
        warning={deleteAll.warning}
        final={deleteAll.final}
        busy={deleteAll.busy}
        onContinue={deleteAll.continueToFinal}
        onConfirm={deleteAll.confirm}
        onCancel={deleteAll.cancel}
      />
    </View>
  );
};
