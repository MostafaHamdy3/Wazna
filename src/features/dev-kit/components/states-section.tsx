import { useTranslation } from 'react-i18next';

import { Banner, Button, ConfirmDialog, EmptyState, SkeletonCard, Toast } from '@/shared/ui';

import { useDialogDemo } from '../hooks/use-dialog-demo';
import { KitSection } from './kit-section';

const noop = () => {};

export const StatesSection = () => {
  const { t } = useTranslation();
  const dialog = useDialogDemo();

  return (
    <KitSection title="States">
      <SkeletonCard accessibilityLabel={t('common.loading')} />
      <EmptyState
        icon="heart"
        tone="carbs"
        title="لسه مضفتش أكلات للمفضلة"
        message="دوس على القلب في أي أكلة عشان توصلها بسرعة."
        action={{ label: 'تصفح الأكلات', onPress: noop, variant: 'secondary' }}
      />
      <Banner
        tone="danger"
        icon="triangle-alert"
        title={t('errors.generic')}
        message={t('errors.genericMessage')}
        action={{ label: t('common.retry'), icon: 'refresh', onPress: noop }}
      />
      <Banner
        tone="danger"
        icon="wifi-off"
        title={t('errors.offlineTitle')}
        message={t('errors.offlineMessage')}
      />
      <Banner tone="protein" message="وصلنا لأقل حد آمن للسعرات (1,200 سعر)." />
      <Toast message="اتضافت للغدا (248 سعر)" actionLabel="تراجع" onAction={noop} />
      <Toast
        tone="danger"
        message="اتمسحت من سجل وجبات اليوم"
        actionLabel="تراجع"
        onAction={noop}
      />
      <Button label="Confirm dialog" variant="secondary" onPress={dialog.open} />
      <ConfirmDialog
        visible={dialog.visible}
        destructive
        title={t('settings.recovery.confirmTitle')}
        message={t('settings.recovery.confirmMessage')}
        details={t('settings.recovery.confirmDetails')}
        confirmLabel={t('settings.recovery.confirm')}
        cancelLabel={t('common.cancel')}
        onConfirm={dialog.close}
        onCancel={dialog.close}
      />
    </KitSection>
  );
};
