import { User } from '../../types/userService';
import { ProfileSettings, ProfileHeader } from '../../features/UserProfile';
import styles from './Profile.module.scss';

type Props = {
  loggedUser: User;
};

export function Profile({ loggedUser }: Props) {
  return (
    <div className={styles.profilePage}>
      <div className={styles.profile}>
        <ProfileHeader loggedUser={loggedUser} />
        <ProfileSettings loggedUser={loggedUser} />
      </div>
    </div>
  );
}
