import { useTranslation } from 'react-i18next';

import { formatInt } from '@/shared/lib/format';
import { Card, FieldLabel, Text } from '@/shared/ui';

import { CSV_PARTS, type CsvPart, type ExportCounts } from '../model/export-options';
import { CsvPartRow } from './csv-part-row';

interface CsvPartsCardProps {
  parts: readonly CsvPart[];
  counts: ExportCounts | null;
  onToggle: (part: CsvPart) => void;
  /** «اختار حاجة واحدة على الأقل» when every box is off. */
  showPickHint: boolean;
  disabled: boolean;
}

/** S9 «البيانات المطلوب تصديرها (CSV)»: one checkbox per CSV file. */
export const CsvPartsCard = ({
  parts,
  counts,
  onToggle,
  showPickHint,
  disabled,
}: CsvPartsCardProps) => {
  const { t } = useTranslation();
  return (
    <Card inset className="gap-3">
      <FieldLabel label={t('settings.export.partsLabel')} />
      {CSV_PARTS.map((part) => (
        <CsvPartRow
          key={part}
          title={t(`settings.export.parts.${part}`)}
          count={
            counts ? t(`settings.export.counts.${part}`, { n: formatInt(counts[part]) }) : null
          }
          checked={parts.includes(part)}
          onToggle={() => onToggle(part)}
          disabled={disabled}
          testID={`export-part-${part}`}
        />
      ))}
      {showPickHint ? (
        <Text variant="caption" className="text-danger" accessibilityLiveRegion="polite">
          {t('settings.export.pickPart')}
        </Text>
      ) : null}
    </Card>
  );
};
