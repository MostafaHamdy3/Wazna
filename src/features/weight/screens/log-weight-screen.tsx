import { useTranslation } from 'react-i18next';

import { ScreenScaffold, SheetHeader } from '@/shared/ui';

import { LogWeightForm } from '../components/log/log-weight-form';
import { WeightEntryStatus } from '../components/log/weight-entry-status';
import { useLogWeightScreen } from '../hooks/use-log-weight-screen';

/**
 * S6 — Log weight (sheet), or edit one day's weigh-in (`?date=`). In edit mode the form mounts
 * only once the weigh-in is loaded, so it starts from it.
 */
export const LogWeightScreen = () => {
  const { t } = useTranslation();
  const screen = useLogWeightScreen();
  const header = (
    <SheetHeader
      title={t(screen.isEditing ? 'progress.weight.edit.title' : 'progress.weight.log.title')}
      closeLabel={t('common.close')}
      onClose={screen.close}
      testID="log-weight-header"
    />
  );

  if (!screen.isEditing) return <LogWeightForm entry={null} header={header} />;
  if (screen.entry) return <LogWeightForm entry={screen.entry} header={header} />;
  return (
    <ScreenScaffold variant="sheet" testID="log-weight" header={header}>
      <WeightEntryStatus status={screen.status} onRetry={screen.retry} />
    </ScreenScaffold>
  );
};
