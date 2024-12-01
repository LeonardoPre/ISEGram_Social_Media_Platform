import profilePic from '../../assets/profile-pic.png';
import styles from './ProfileCard.module.css';

export default function ProfileCard() {
  return (
    <div className={styles.profileCard}>
      <div className={styles.imgWrapper}>
        <img className={styles.profileImage} src={profilePic} alt="Profile Pic" />
      </div>

      <div className={styles.infoWrapper}>
        <p className={styles.name}>
          <span>Max</span>
          <span>Mustermann</span>
        </p>
        <div className={styles.details}>
          <dl>
            <div className={styles.detailItem}>
              <dd>20</dd>
              <dt>Followers</dt>
            </div>
            <div className={styles.detailItem}>
              <dd>25</dd>
              <dt>Following</dt>
            </div>
            <div className={styles.detailItem}>
              <dd>5</dd>
              <dt>Posts</dt>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
