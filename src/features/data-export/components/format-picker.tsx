import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { IconName } from '@/shared/icons';
import { FieldLabel, IconBadge, OptionCard } from '@/shared/ui';

import { EXPORT_FORMATS, type ExportFormat } from '../model/export-options';

const FORMAT_ICONS: Record<ExportFormat, IconName> = { csv: 'file-text', json: 'code' };

interface FormatPickerProps {
  value: ExportFormat;
  onChange: (format: ExportFormat) => void;
  disabled: boolean;
}

/** S9 «اختار صيغة الملف»: two option cards, CSV (Excel) and JSON. */
export const FormatPicker = ({ value, onChange, disabled }: FormatPickerProps) => {
  const { t } = useTranslation();
  return (
    <View className="gap-3">
      <FieldLabel label={t('settings.export.formatLabel')} />
      <View accessibilityRole="radiogroup" className="flex-row gap-3">
        {EXPORT_FORMATS.map((format) => (
          <OptionCard
            key={format}
            layout="tile"
            title={t(`settings.export.formats.${format}.title`)}
            subtitle={t(`settings.export.formats.${format}.subtitle`)}
            selected={value === format}
            onPress={() => {
              if (!disabled) onChange(format);
            }}
            leading={
              <IconBadge
                icon={FORMAT_ICONS[format]}
                shape="square"
                size="lg"
                tone={value === format ? 'primary' : 'muted'}
                solid={value === format}
              />
            }
            testID={`export-format-${format}`}
          />
        ))}
      </View>
    </View>
  );
};
