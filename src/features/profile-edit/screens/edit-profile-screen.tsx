import { useProfile } from '@/features/profile';

import { EditProfileForm } from '../components/edit-profile-form';

/** S8 — Edit profile. The form mounts with the stored profile (always set behind the guard). */
export const EditProfileScreen = () => {
  const profile = useProfile();
  return profile ? <EditProfileForm profile={profile} /> : null;
};
