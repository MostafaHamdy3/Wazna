import { useController } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { GOALS } from '@/domain/nutrition';
import { IconBadge, OptionGroup } from '@/shared/ui';

import { goalVisual } from '../../model/goal-visuals';
import type { GoalValues } from '../../model/onboarding.schema';

/** O6: three goals. Reused by S8. */
export const GoalOptions = () => {
  const { t } = useTranslation();
  const { field } = useController<GoalValues, 'goal'>({ name: 'goal' });

  return (
    <OptionGroup
      options={GOALS}
      value={field.value}
      onChange={field.onChange}
      describe={(goal, selected) => ({
        title: t(`goals.${goal}.title`),
        subtitle: t(`goals.${goal}.description`),
        leading: (
          <IconBadge
            icon={goalVisual[goal].icon}
            shape="square"
            tone={goalVisual[goal].tone}
            solid={selected}
          />
        ),
        testID: `onboarding-goal-${goal}`,
      })}
    />
  );
};
