import profilePic from '../../assets/profile-pic.png';
import styles from './ProfileCard.module.css';

export default function ProfileCard() {
  return (
    <div className={styles.profileCard}>
      <div className={styles.imgWrapper}>
        <img className={styles.profileImage} src={profilePic} alt="Profile Pic" />
      </div>
      <div className={styles.infoWrapper}>
        <p className={styles.info}>Max</p>
        <p className={styles.info}>Mustermann</p>
        <p className={styles.info}>Berlin</p>
      </div>
    </div>
  );
}
