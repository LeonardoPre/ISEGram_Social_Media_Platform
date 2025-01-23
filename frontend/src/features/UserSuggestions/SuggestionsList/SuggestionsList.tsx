import { useEffect, useState } from 'react';
import { SuggestedProfile } from '../SuggestedProfile/SuggestedProfile';
import styles from './SuggestionsList.module.scss';
import { calculateSuggestions } from '../../../utils/calculateSuggestions';
import { User, Profile } from '../../../types/userService';

type Props = {
  loggedUser: User;
};

export function SuggestionsList({ loggedUser: { profile } }: Props) {
  const [suggestions, setSuggestions] = useState<Profile[]>([]);

  useEffect(() => {
    const fetchSuggestions = async (profileId: number) => {
      const data = await calculateSuggestions(profileId);
      setSuggestions(data);
    };

    if (profile?.id) fetchSuggestions(profile?.id);
  }, [profile.following]);

  return (
    <div className={styles.suggestionsListWrapper}>
      <p className={styles.titleList}>Suggested for You</p>

      <ul className={styles.suggestionsList}>
        {suggestions.map((profile, index) => (
          <SuggestedProfile key={index} profile={profile} />
        ))}
      </ul>
    </div>
  );
}
