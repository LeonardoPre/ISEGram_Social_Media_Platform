import profilePic from '../../assets/profile-pic.png';
import styles from './ProfileCard.module.css';

const username = 'max_mustermann';
const firstName = 'Max';
const lastName = 'Mustermann';
const numFollowers = '100';
const numFollowing = '200';
const numPosts = '27';

export default function ProfileCard() {
  return (
    <div className={styles.profileCard}>
      <div className={styles.imgWrapper}>
        <img className={styles.profileImage} src={profilePic} alt="Profile Pic" />
      </div>

      <div className={styles.infoWrapper}>
        <p className={styles.profileName}>
          <span>{firstName}</span>
          <span>{lastName}</span>
        </p>

        <p className={styles.username}>{`@${username}`}</p>

        <div className={styles.details}>
          <dl>
            <div className={styles.detailItem}>
              <dd>{numFollowers}</dd>
              <dt>Followers</dt>
            </div>
            <div className={styles.detailItem}>
              <dd>{numFollowing}</dd>
              <dt>Following</dt>
            </div>
            <div className={styles.detailItem}>
              <dd>{numPosts}</dd>
              <dt>Posts</dt>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
