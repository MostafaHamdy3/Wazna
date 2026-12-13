import { useTranslation } from 'react-i18next';

import { Banner, Button, ScreenScaffold, SheetHeader, Text } from '@/shared/ui';

import { CsvPartsCard } from '../components/csv-parts-card';
import { FormatPicker } from '../components/format-picker';
import { useExportSheet } from '../hooks/use-export-sheet';

/** S9 — Export data (sheet): format, CSV files, the unencrypted-file warning, «تصدير». */
export const ExportScreen = () => {
  const { t } = useTranslation();
  const sheet = useExportSheet();

  return (
    <ScreenScaffold
      variant="sheet"
      testID="export"
      header={
        <SheetHeader
          title={t('settings.export.title')}
          closeLabel={t('common.close')}
          onClose={sheet.close}
          testID="export-header"
        />
      }
      footer={
        <>
          {sheet.isExporting ? (
            <Text
              variant="body-sm"
              className="text-center text-muted"
              accessibilityLiveRegion="polite"
              testID="export-progress">
              {t('settings.export.preparing', { percent: sheet.progressPercent })}
            </Text>
          ) : null}
          <Button
            label={t('settings.export.submit')}
            leadingIcon="download"
            onPress={sheet.submit}
            loading={sheet.isExporting}
            disabled={!sheet.canExport}
            testID="export-submit"
          />
        </>
      }>
      <Text variant="body-sm" className="text-muted">
        {t('settings.export.description')}
      </Text>
      <FormatPicker value={sheet.format} onChange={sheet.setFormat} disabled={sheet.isExporting} />
      {sheet.format === 'csv' ? (
        <CsvPartsCard
          parts={sheet.parts}
          counts={sheet.counts}
          onToggle={sheet.togglePart}
          showPickHint={sheet.needsPart}
          disabled={sheet.isExporting}
        />
      ) : null}
      <Banner
        tone="warning"
        icon="triangle-alert"
        title={t('settings.export.warningTitle')}
        message={t('settings.export.warning')}
        testID="export-warning"
      />
    </ScreenScaffold>
  );
};
