import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useOnMount } from '@/shared/hooks/use-on-mount';
import { Banner, Button } from '@/shared/ui';

import { RecoveryHeader } from '../components/recovery-header';
import { RecoveryWhyCard } from '../components/recovery-why-card';
import { ResetConfirmDialog } from '../components/reset-confirm-dialog';
import { useResetAllData } from '../hooks/use-reset-all-data';

interface RecoveryScreenProps {
  /** Called once the screen is visible (e.g. to hide the native splash). */
  onShown?: () => void;
}

/**
 * E1 — the encrypted data can't be opened (e.g. restored device without its key).
 * Rendered by the root layout outside the navigator, because the DB never opened.
 */
export const RecoveryScreen = ({ onShown }: RecoveryScreenProps) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const reset = useResetAllData();
  useOnMount(onShown);

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        contentContainerClassName="grow justify-center gap-6 px-5"
        contentContainerStyle={{ paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }}>
        <RecoveryHeader />
        <RecoveryWhyCard />
        {reset.failed ? (
          <Banner tone="danger" icon="triangle-alert" message={t('settings.recovery.failed')} />
        ) : null}
        <Button
          label={t('settings.recovery.startOver')}
          leadingIcon="plus"
          onPress={reset.ask}
          testID="recovery-start-over"
        />
      </ScrollView>
      <ResetConfirmDialog
        visible={reset.confirming}
        busy={reset.busy}
        onConfirm={reset.confirm}
        onCancel={reset.cancel}
      />
    </View>
  );
};
