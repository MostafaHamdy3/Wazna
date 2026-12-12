import { useTranslation } from 'react-i18next';

import { Button, ScreenScaffold, SheetHeader } from '@/shared/ui';

import { LogDateCard } from '../components/log/log-date-card';
import { WeightAmountCard } from '../components/log/weight-amount-card';
import { useLogWeightForm } from '../hooks/use-log-weight-form';

/** S6 — Log weight (sheet). */
export const LogWeightScreen = () => {
  const { t } = useTranslation();
  const form = useLogWeightForm();

  return (
    <ScreenScaffold
      variant="sheet"
      testID="log-weight"
      header={
        <SheetHeader
          title={t('progress.weight.log.title')}
          closeLabel={t('common.close')}
          onClose={form.close}
          testID="log-weight-header"
        />
      }
      footer={
        <Button
          label={form.saveLabel}
          leadingIcon="circle-check"
          onPress={form.submit}
          loading={form.isSaving}
          disabled={form.isSaving}
          testID="weight-save"
        />
      }>
      <WeightAmountCard
        weightKg={form.weightKg}
        onChange={form.setWeightKg}
        onAdjust={form.adjust}
      />
      <LogDateCard
        dateLabel={form.dateLabel}
        onPreviousDay={form.previousDay}
        onNextDay={form.nextDay}
        canGoForward={form.canGoForward}
        fromStart={form.fromStart}
        updatesTargets={form.updatesTargets}
      />
    </ScreenScaffold>
  );
};
