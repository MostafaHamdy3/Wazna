import { useController } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { ACTIVITIES } from '@/domain/nutrition';
import { IconBadge, OptionGroup } from '@/shared/ui';

import type { ActivityValues } from '../../model/onboarding.schema';

/** O5: five activity levels. Reused by S8. */
export const ActivityOptions = () => {
  const { t } = useTranslation();
  const { field } = useController<ActivityValues, 'activity'>({ name: 'activity' });

  return (
    <OptionGroup
      options={ACTIVITIES}
      value={field.value}
      onChange={field.onChange}
      describe={(activity, selected, i) => ({
        title: `${i + 1}. ${t(`activity.${activity}.title`)}`,
        subtitle: t(`activity.${activity}.description`),
        leading: (
          <IconBadge
            icon="activity"
            shape="square"
            tone={selected ? 'primary' : 'muted'}
            solid={selected}
          />
        ),
        testID: `onboarding-activity-${activity}`,
      })}
    />
  );
};
