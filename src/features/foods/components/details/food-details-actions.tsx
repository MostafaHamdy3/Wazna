import { useTranslation } from 'react-i18next';

import { IconButton } from '@/shared/ui';

import { FavoriteButton } from '../favorite-button';

interface FoodDetailsActionsProps {
  isFavorite: boolean;
  /** Hidden for an online result that isn't saved yet (nothing to heart in `foods`). */
  showFavorite: boolean;
  onToggleFavorite: (favorite: boolean) => void;
  /** Edit + delete, only for the user's own foods. */
  editable: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

/** S1 header actions: heart (saved foods), and edit/delete for custom foods. */
export const FoodDetailsActions = ({
  isFavorite,
  showFavorite,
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
      {showFavorite ? (
        <FavoriteButton
          variant="outline"
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
          testID="food-favorite"
        />
      ) : null}
    </>
  );
};
