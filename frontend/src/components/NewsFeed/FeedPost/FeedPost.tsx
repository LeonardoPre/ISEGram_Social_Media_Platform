import { Post } from '../../../types/postService';
import { FeedPostFooter } from './FeedPostFooter/FeedPostFooter';
import profilePic from '../../../assets/profile-pic.png';
import styles from './FeedPost.module.css';

type Props = {
  data: Post;
};

export function FeedPost({ data }: Props) {
  const { body, createdAt, likesCount } = data;

  return (
    <article className={styles.post}>
      {/*
       * Build Post Header as separate component.
       * Add three-button menu to update/ delete post.
       */}
      <header className={styles.postHeader}>
        <div className={styles.imgWrapper}>
          <img className={styles.profileImage} src={profilePic} alt="Profile Pic" />
        </div>
        <div className={styles.infoWrapper}>
          <p className={styles.profileName}>Max Mustermann</p>
          <p className={styles.profileUsername}>@max_mustermann</p>
        </div>
      </header>

      <section className={styles.postContent}>
        <p>{body}</p>
      </section>

      <FeedPostFooter createdAt={createdAt} likesCount={likesCount} />
    </article>
  );
}
