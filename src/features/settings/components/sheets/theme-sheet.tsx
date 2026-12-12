import { useTranslation } from 'react-i18next';

import { IconBadge, OptionGroup } from '@/shared/ui';

import { useThemeSheet } from '../../hooks/use-theme-sheet';
import { themes } from '../../model/settings.schema';
import { themeIcon } from '../../model/theme-visuals';
import { SettingsNote } from './settings-note';
import { SettingsSheetLayout } from './settings-sheet-layout';

/** S5-B — Theme: three stacked options, applied on tap. */
export const ThemeSheet = () => {
  const { t } = useTranslation();
  const sheet = useThemeSheet();

  return (
    <SettingsSheetLayout
      title={t('settings.theme.title')}
      description={t('settings.theme.description')}
      onClose={sheet.close}
      testID="theme-sheet">
      <OptionGroup
        options={themes}
        value={sheet.current}
        onChange={sheet.select}
        describe={(theme, selected) => ({
          title: t(`settings.theme.${theme}`),
          subtitle: t(`settings.theme.${theme}Hint`),
          leading: (
            <IconBadge
              icon={themeIcon[theme]}
              tone={selected ? 'primary' : 'muted'}
              solid={selected}
            />
          ),
          testID: `theme-${theme}`,
        })}
      />
      <SettingsNote icon="info" message={t('settings.theme.systemNote')} />
    </SettingsSheetLayout>
  );
};
