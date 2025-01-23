import { NavLink } from 'react-router-dom';
import { BsBoxArrowInLeft } from 'react-icons/bs';
import { User } from '../../types/userService';
import { ProfileSettings } from '../../features/UserProfile';
import styles from './Profile.module.css';

type Props = {
  loggedUser: User;
};

export function Profile({ loggedUser }: Props) {
  const {
    account: { username },
    profile: { firstName, lastName, avatarUrl },
  } = loggedUser;

  return (
    <div className={styles.profilePage}>
      <div className={styles.profile}>
        {/* HEADER */}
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

        {/* SETTINGS */}
        <ProfileSettings loggedUser={loggedUser} />
      </div>
    </div>
  );
}
