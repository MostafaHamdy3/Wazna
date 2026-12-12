// Placeholder until its phase is built.
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ComingSoon } from '@/shared/ui';

const ProfileTab = () => {
  const { t } = useTranslation();
  return (
    <ComingSoon
      title={t('common.tabs.profile')}
      heading={t('common.comingSoon.title')}
      message={t('common.comingSoon.message')}
      icon="user">
      {__DEV__ ? (
        <Link href="/dev/kit" className="py-3 text-primary">
          /dev/kit
        </Link>
      ) : null}
    </ComingSoon>
  );
};

export default ProfileTab;
