import { SuggestedProfile } from '../SuggestedProfile/SuggestedProfile';
import styles from './SuggestionsList.module.scss';

const profiles = [
  {
    id: 1,
    firstName: 'Ethan',
    lastName: 'Harper',
    username: 'EthanTheExplorer',
    avatarUrl: 'https://avatar.iran.liara.run/public/33',
  },
  {
    id: 2,
    firstName: 'Sophia',
    lastName: 'Bennett',
    username: 'SophiaSage',
    avatarUrl: 'https://avatar.iran.liara.run/public/24',
  },
  {
    id: 3,
    firstName: 'Liam',
    lastName: 'Carter',
    username: 'CarterChronicles',
    avatarUrl: 'https://avatar.iran.liara.run/public/5',
  },
  {
    id: 4,
    firstName: 'Ava',
    lastName: 'Richardson',
    username: 'AvaRising',
    avatarUrl: 'https://avatar.iran.liara.run/public/5',
  },
  {
    id: 5,
    firstName: 'Noah',
    lastName: 'Sullivan',
    username: 'SullivanSphere',
    avatarUrl: 'https://avatar.iran.liara.run/public/42',
  },
];

export function SuggestionsList() {
  return (
    <div className={styles.suggestionsListWrapper}>
      <p className={styles.titleList}>Suggested for You</p>

      <ul className={styles.suggestionsList}>
        {profiles.map((profile, index) => (
          <SuggestedProfile key={index} profile={profile} />
        ))}
      </ul>
    </div>
  );
}
