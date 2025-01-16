import { NavLink } from 'react-router-dom';
import { BsBoxArrowInLeft } from 'react-icons/bs';
import { User } from '../../../types/userService';
import styles from './ProfileHeader.module.scss';

type Props = {
  loggedUser: User;
};

export function ProfileHeader({ loggedUser }: Props) {
  const {
    account: { username },
    profile: { firstName, lastName, avatarUrl },
  } = loggedUser;

  return (
    <header className={styles.profileHeader}>
      <NavLink className={styles.navLink} to="/">
        <BsBoxArrowInLeft className={styles.navLinkIcon} />
      </NavLink>

      <div className={styles.profileContent}>
        <div className={styles.imgWrapper}>
          <img className={styles.profileImage} src={avatarUrl} alt="Profile Pic" />
        </div>
        <div className={styles.infoWrapper}>
          <p className={styles.profileName}>
            {firstName} {lastName}
          </p>
          <p className={styles.profileUsername}>{`@${username}`}</p>
        </div>
      </div>
    </header>
  );
}
