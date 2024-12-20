import { NavLink } from 'react-router-dom';
import { BsBoxArrowInLeft } from 'react-icons/bs';
import profilePic from '../../assets/profile-pic.png';
import styles from './Profile.module.css';
import { ProfileSettings } from '../../components/ProfileSettings/ProfileSetting';

export function Profile() {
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
              <img className={styles.profileImage} src={profilePic} alt="Profile Pic" />
            </div>
            <div className={styles.infoWrapper}>
              <p className={styles.profileName}>Max Mustermann</p>
              <p className={styles.profileUsername}>@max_mustermann</p>
            </div>
          </div>
        </header>

        {/* SETTINGS */}
        <ProfileSettings />
      </div>
    </div>
  );
}
