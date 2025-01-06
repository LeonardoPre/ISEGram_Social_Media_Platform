import profilePic from '../../../../assets/profile-pic.png';
import { PostActions } from '../PostActions/PostActions';
import styles from './FeedPostHeader.module.scss';

export function FeedPostHeader() {
  return (
    <header className={styles.postHeader}>
      {/* Profile */}
      <div className={styles.profileWrapper}>
        <div className={styles.imgWrapper}>
          <img className={styles.profileImage} src={profilePic} alt="Profile Pic" />
        </div>
        <div className={styles.infoWrapper}>
          <p className={styles.profileName}>Max Mustermann</p>
          <p className={styles.profileUsername}>@max_mustermann</p>
        </div>
      </div>

      {/* Post Actions */}
      <PostActions />
    </header>
  );
}
