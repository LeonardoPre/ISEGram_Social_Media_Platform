import { User } from '../../types/userService';
import { ProfileSettings } from '../../features/UserProfile';
import { ProfileHeader } from '../../features/UserProfile/ProfileHeader/ProfileHeader';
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
