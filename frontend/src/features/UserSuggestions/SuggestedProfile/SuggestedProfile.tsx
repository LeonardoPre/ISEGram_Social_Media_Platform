import { FaUserPlus } from 'react-icons/fa6';
import { Button } from '../../../ui';
import styles from './SuggestedProfile.module.scss';
import { Profile } from '../../../types/userService';

type Props = {
  profile: Profile;
};

export function SuggestedProfile({ profile }: Props) {
  return (
    <li className={styles.suggestedProfileWrapper}>
      <div className={styles.imgWrapper}>
        <img className={styles.profileImage} src={profile.avatarUrl} alt="Profile Pic" />
      </div>
      <div className={styles.infoWrapper}>
        <p className={styles.profileName}>
          {profile.firstName} {profile.lastName}
        </p>

        {/* TODO: Add username of account (BE refactoring needed?) */}
        {/* <p className={styles.profileUsername}>{`@${profile.username}`}</p> */}
        <p className={styles.profileUsername}>{`@Username`}</p>
      </div>

      <div className={styles.suggestedProfileActions}>
        <Button icon={FaUserPlus} style={{ height: '2rem' }}>
          Follow
        </Button>
      </div>
    </li>
  );
}
