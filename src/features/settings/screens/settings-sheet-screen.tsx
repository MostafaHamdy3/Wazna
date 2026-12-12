import { useTranslation } from 'react-i18next';

import { EmptyState, ScreenScaffold, SheetHeader } from '@/shared/ui';

import { GlassSheet } from '../components/sheets/glass-sheet';
import { LanguageSheet } from '../components/sheets/language-sheet';
import { ThemeSheet } from '../components/sheets/theme-sheet';
import { useSettingsSheetScreen } from '../hooks/use-settings-sheet-screen';

/** S5-A / S5-B / S5-C, chosen by the `[sheet]` param. An unknown param shows «مش موجود» (§9.2). */
export const SettingsSheetScreen = () => {
  const { t } = useTranslation();
  const screen = useSettingsSheetScreen();

  if (screen.sheet === 'language') return <LanguageSheet />;
  if (screen.sheet === 'theme') return <ThemeSheet />;
  if (screen.sheet === 'glass') return <GlassSheet />;
  return (
    <ScreenScaffold
      variant="sheet"
      testID="settings-sheet-missing"
      header={
        <SheetHeader
          title={t('settings.title')}
          closeLabel={t('common.close')}
          onClose={screen.close}
        />
      }>
      <EmptyState
        icon="search"
        tone="muted"
        title={t('settings.missingTitle')}
        message={t('settings.missingMessage')}
      />
    </ScreenScaffold>
  );
};
