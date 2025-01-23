import { getAllProfiles, getProfileById } from '../services/apiUserManagement';
import { Profile } from '../types/userService';

export async function calculateSuggestions(targetProfileId: number): Promise<Profile[]> {
  const { following } = await getProfileById(targetProfileId);

  const availableProfiles: Profile[] = await getAllProfiles();

  const suggestedProfiles: Profile[] = availableProfiles.filter(
    (profile) => profile.id && !following.includes(profile.id) && profile.id !== targetProfileId
  );

  return suggestedProfiles;
}
