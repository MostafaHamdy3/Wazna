import { FormProvider } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button, ScreenHeader, ScreenScaffold, Text } from '@/shared/ui';

import { useCustomFoodForm } from '../../hooks/use-custom-food-form';
import { useDeleteFoodFlow } from '../../hooks/use-delete-food-flow';
import type { CustomFoodFormValues } from '../../model/custom-food.schema';
import { DeleteFoodDialog } from '../delete-food-dialog';
import { CustomFoodFields } from './custom-food-fields';
import { DeleteFoodSection } from './delete-food-section';

interface CustomFoodFormProps {
  /** null = create. */
  id: string | null;
  initial: CustomFoodFormValues;
  onBack: () => void;
}

/** S3 form screen body: title, fields, sticky «احفظ», and delete in edit mode. */
export const CustomFoodForm = ({ id, initial, onBack }: CustomFoodFormProps) => {
  const { t } = useTranslation();
  const form = useCustomFoodForm(id, initial);
  const deletion = useDeleteFoodFlow(id);

  return (
    <FormProvider {...form.form}>
      <ScreenScaffold
        testID="custom-food"
        header={<ScreenHeader backLabel={t('common.back')} onBack={onBack} />}
        footer={
          <Button
            label={t('food.form.save')}
            leadingIcon="check"
            onPress={form.submit}
            disabled={!form.canSubmit}
            loading={form.isSaving}
            testID="custom-save"
          />
        }>
        <View className="gap-2">
          <Text variant="h1" accessibilityRole="header">
            {id ? t('food.form.editTitle') : t('food.form.createTitle')}
          </Text>
          <Text variant="body" className="text-muted">
            {t('food.form.subtitle')}
          </Text>
        </View>
        <CustomFoodFields />
        {id ? <DeleteFoodSection onDelete={deletion.ask} /> : null}
        <DeleteFoodDialog
          visible={deletion.confirming}
          loading={deletion.isDeleting}
          onConfirm={deletion.confirm}
          onCancel={deletion.cancel}
        />
      </ScreenScaffold>
    </FormProvider>
  );
};
