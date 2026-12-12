import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Card, Text } from '@/shared/ui';

import { CategoryPicker } from './category-picker';
import { FormTextField } from './form-text-field';
import { KcalMismatchBanner } from './kcal-mismatch-banner';

/** S3 body: names, serving, per-serving values (2 × 2), the kcal check and the category. */
export const CustomFoodFields = () => {
  const { t } = useTranslation();
  const g = t('units.g');

  return (
    <>
      <View className="gap-4">
        <FormTextField name="name" label={t('food.form.name')} testID="custom-name" />
        <FormTextField
          name="otherName"
          label={t('food.form.otherName')}
          testID="custom-other-name"
        />
        <View className="flex-row gap-3">
          <View className="flex-1">
            <FormTextField
              name="servingLabel"
              label={t('food.form.servingLabel')}
              placeholder={t('food.form.servingLabelPlaceholder')}
              testID="custom-serving-label"
            />
          </View>
          <View className="flex-1">
            <FormTextField
              name="servingG"
              label={t('food.form.servingG')}
              unit={g}
              keyboardType="decimal-pad"
              testID="custom-serving-g"
            />
          </View>
        </View>
      </View>

      <Card inset className="gap-4">
        <Text variant="h3">{t('food.form.perServingTitle')}</Text>
        <View className="flex-row gap-3">
          <View className="flex-1">
            <FormTextField
              name="kcal"
              label={t('food.form.kcal')}
              unit={t('units.kcal')}
              keyboardType="decimal-pad"
              testID="custom-kcal"
            />
          </View>
          <View className="flex-1">
            <FormTextField
              name="protein"
              label={t('food.form.protein')}
              unit={g}
              keyboardType="decimal-pad"
              testID="custom-protein"
            />
          </View>
        </View>
        <View className="flex-row gap-3">
          <View className="flex-1">
            <FormTextField
              name="carbs"
              label={t('food.form.carbs')}
              unit={g}
              keyboardType="decimal-pad"
              testID="custom-carbs"
            />
          </View>
          <View className="flex-1">
            <FormTextField
              name="fat"
              label={t('food.form.fat')}
              unit={g}
              keyboardType="decimal-pad"
              testID="custom-fat"
            />
          </View>
        </View>
      </Card>

      <KcalMismatchBanner />
      <CategoryPicker />
    </>
  );
};
