import styles from './ProfileCard.module.css';

export default function ProfileCard() {
  return (
    <div className={styles.profileCard}>
      <img className={styles.profileImage} src="../../assets/profile-pic.png" alt="Profile Pic" />
    </div>
  );
}
