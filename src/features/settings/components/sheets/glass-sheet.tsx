import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { FieldLabel } from '@/shared/ui';

import { useGlassSheet } from '../../hooks/use-glass-sheet';
import { GlassEstimateCard } from './glass-estimate-card';
import { GlassSizePicker } from './glass-size-picker';
import { SettingsSheetLayout } from './settings-sheet-layout';

/** S5-C — Glass size: the ml added by one tap on the water card. */
export const GlassSheet = () => {
  const { t } = useTranslation();
  const sheet = useGlassSheet();

  return (
    <SettingsSheetLayout
      title={t('settings.glass.title')}
      description={t('settings.glass.description')}
      onClose={sheet.close}
      testID="glass-sheet">
      <View className="gap-3">
        <FieldLabel label={t('settings.glass.pickLabel')} />
        <GlassSizePicker value={sheet.current} onChange={sheet.select} />
      </View>
      {sheet.targetMl > 0 ? (
        <GlassEstimateCard
          glassMl={sheet.current}
          targetMl={sheet.targetMl}
          glassCount={sheet.glassCount}
        />
      ) : null}
    </SettingsSheetLayout>
  );
};
