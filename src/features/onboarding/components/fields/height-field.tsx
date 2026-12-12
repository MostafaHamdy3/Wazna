import { useController } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { PROFILE_LIMITS } from '@/domain/nutrition';
import { Card, FieldLabel, IconBadge, RulerSlider, Text } from '@/shared/ui';

import type { BodyValues } from '../../model/onboarding.schema';

const { heightCm } = PROFILE_LIMITS;

/** Height: big number + ruler (O4 / S8). Dragging re-renders only the number and the ruler. */
export const HeightField = () => {
  const { t } = useTranslation();
  const { field } = useController<BodyValues, 'heightCm'>({ name: 'heightCm' });

  return (
    <Card inset className="gap-3">
      <FieldLabel
        label={t('onboarding.body.heightLabel')}
        hint={t('onboarding.body.heightHint')}
        icon={<IconBadge icon="ruler" size="sm" />}
      />
      <View className="flex-row items-baseline justify-center gap-1.5">
        <Text variant="display" testID="onboarding-height-value">
          {field.value}
        </Text>
        <Text variant="body" className="text-muted">
          {t('units.cm')}
        </Text>
      </View>
      <RulerSlider
        value={field.value}
        onChange={field.onChange}
        min={heightCm.min}
        max={heightCm.max}
        unit={t('units.cm')}
        accessibilityLabel={t('onboarding.body.heightLabel')}
        testID="onboarding-height"
      />
    </Card>
  );
};
