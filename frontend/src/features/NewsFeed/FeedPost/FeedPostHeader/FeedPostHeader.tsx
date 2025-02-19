import { ProfileImageWrapper } from '../../../../ui';
import { PostActions } from '../PostActions/PostActions';
import styles from './FeedPostHeader.module.scss';

type Props = {
  profileInformation: Record<string, string | null>;
  postId: number;
};

export function FeedPostHeader({ profileInformation, postId }: Props) {
  return (
    <header className={styles.postHeader}>
      {/* Profile */}
      <div className={styles.profileWrapper}>
        <ProfileImageWrapper
          sizeImage="small"
          avatarUrl={profileInformation.avatarUrl ? profileInformation.avatarUrl : ''}
        />

        <div className={styles.infoWrapper}>
          <p className={styles.profileName}>
            {profileInformation.firstName} {profileInformation.lastName}
          </p>
          <p className={styles.profileUsername}>@{profileInformation.username}</p>
        </div>
      </div>

      {/* Post Actions */}
      <PostActions postId={postId} />
    </header>
  );
}
