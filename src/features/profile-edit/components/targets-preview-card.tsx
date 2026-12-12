import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { formatInt } from '@/shared/lib/format';
import { Card, Chip, Text } from '@/shared/ui';

import { useTargetsPreview } from '../hooks/use-targets-preview';

/** S8 sticky preview: «أهدافك الجديدة المتوقعة» + the difference from now. */
export const TargetsPreviewCard = () => {
  const { t } = useTranslation();
  const preview = useTargetsPreview();
  if (!preview) return null;

  const diff = preview.kcalDiff;
  const diffLabel =
    diff === 0
      ? t('profile.edit.noChange')
      : t('profile.edit.diff', { value: `${diff > 0 ? '+' : '−'}${formatInt(Math.abs(diff))}` });

  return (
    <Card tone="kcal" className="gap-2 py-3" testID="profile-edit-preview">
      <View className="flex-row items-center justify-between gap-2">
        <Text variant="body-sm" weight="semibold">
          {t('profile.edit.previewTitle')}
        </Text>
        <Chip label={diffLabel} tone={diff === 0 ? 'muted' : 'kcal'} variant="outline" />
      </View>
      <View className="flex-row flex-wrap items-baseline gap-x-2">
        <Text variant="h2" testID="profile-edit-preview-kcal">
          {formatInt(preview.calories)}
        </Text>
        <Text variant="body-sm" weight="semibold" className="text-kcal">
          {t('profile.edit.perDay')}
        </Text>
        <Text variant="body-sm" className="text-muted">
          {`• ${t('profile.edit.protein', { value: formatInt(preview.proteinG) })}`}
        </Text>
      </View>
    </Card>
  );
};
