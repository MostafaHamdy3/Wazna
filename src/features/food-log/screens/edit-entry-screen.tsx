import { useTranslation } from 'react-i18next';

import { ScreenScaffold, SheetHeader } from '@/shared/ui';

import { EditEntryForm } from '../components/edit-entry/edit-entry-form';
import { EditEntryStatus } from '../components/edit-entry/edit-entry-status';
import { useEditEntryScreen } from '../hooks/use-edit-entry-screen';

/** S4 — Edit entry (sheet). The form mounts only once the entry is loaded, so it starts from it. */
export const EditEntryScreen = () => {
  const { t } = useTranslation();
  const screen = useEditEntryScreen();
  const header = (
    <SheetHeader
      title={t('today.entry.title')}
      closeLabel={t('common.close')}
      onClose={screen.close}
      testID="entry-header"
    />
  );

  if (screen.entry) return <EditEntryForm entry={screen.entry} header={header} />;
  return (
    <ScreenScaffold variant="sheet" testID="edit-entry" header={header}>
      <EditEntryStatus status={screen.status} onRetry={screen.retry} />
    </ScreenScaffold>
  );
};
