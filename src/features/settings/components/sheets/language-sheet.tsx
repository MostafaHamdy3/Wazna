import { useTranslation } from 'react-i18next';

import { IconBadge, OptionGroup } from '@/shared/ui';

import { useLanguageSheet } from '../../hooks/use-language-sheet';
import { languages } from '../../model/settings.schema';
import { SettingsNote } from './settings-note';
import { SettingsSheetLayout } from './settings-sheet-layout';

/** S5-A — Language. Tapping the other language applies it and restarts the app. */
export const LanguageSheet = () => {
  const { t } = useTranslation();
  const sheet = useLanguageSheet();

  return (
    <SettingsSheetLayout
      title={t('settings.language.title')}
      description={t('settings.language.description')}
      onClose={sheet.close}
      testID="language-sheet">
      <OptionGroup
        options={languages}
        value={sheet.current}
        onChange={sheet.select}
        describe={(language, selected) => ({
          title: t(`settings.language.${language}`),
          subtitle: t(`settings.language.${language}Direction`),
          leading: (
            <IconBadge
              icon={selected ? 'check' : 'globe'}
              tone={selected ? 'primary' : 'muted'}
              solid={selected}
            />
          ),
          testID: `language-${language}`,
        })}
      />
      <SettingsNote icon="rotate-ccw" message={t('settings.language.restartNote')} />
    </SettingsSheetLayout>
  );
};
