// import { BiLock } from 'react-icons/bi';
import { User } from '../../../types/userService';
import styles from './ProfileCard.module.scss';

type Props = {
  loggedUser: User;
};

export function ProfileCard({ loggedUser }: Props) {
  const {
    account: { username },
    profile: {
      firstName,
      lastName,
      followingCount,
      followersCount,
      postsCount,
      avatarUrl,
      privacyStatus,
    },
  } = loggedUser;

  return (
    <div className={styles.profileCard}>
      <div className={styles.statusBadge}>
        {/* <BiLock /> */}
        {privacyStatus}
      </div>

      <div className={styles.imgWrapper}>
        <img className={styles.profileImage} src={avatarUrl} alt="Profile Pic" />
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
              <dd>{followersCount}</dd>
              <dt>Followers</dt>
            </div>
            <div className={styles.detailItem}>
              <dd>{followingCount}</dd>
              <dt>Following</dt>
            </div>
            <div className={styles.detailItem}>
              <dd>{postsCount}</dd>
              <dt>Posts</dt>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
