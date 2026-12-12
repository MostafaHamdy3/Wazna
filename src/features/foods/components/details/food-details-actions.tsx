import { useTranslation } from 'react-i18next';

import { IconButton } from '@/shared/ui';

import { FavoriteButton } from '../favorite-button';

interface FoodDetailsActionsProps {
  isFavorite: boolean;
  onToggleFavorite: (favorite: boolean) => void;
  /** Edit + delete, only for the user's own foods. */
  editable: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

/** S1 header actions: heart, and edit/delete for custom foods. */
export const FoodDetailsActions = ({
  isFavorite,
  onToggleFavorite,
  editable,
  onEdit,
  onDelete,
}: FoodDetailsActionsProps) => {
  const { t } = useTranslation();
  return (
    <>
      {editable ? (
        <>
          <IconButton
            icon="trash"
            color="danger"
            variant="outline"
            accessibilityLabel={t('food.details.delete')}
            onPress={onDelete}
            testID="food-delete"
          />
          <IconButton
            icon="pencil"
            variant="outline"
            accessibilityLabel={t('food.details.edit')}
            onPress={onEdit}
            testID="food-edit"
          />
        </>
      ) : null}
      <FavoriteButton
        variant="outline"
        isFavorite={isFavorite}
        onToggle={onToggleFavorite}
        testID="food-favorite"
      />
    </>
  );
};
