import { Post } from '../../../types/postService';
import profilePic from '../../../assets/profile-pic.png';
import styles from './FeedPost.module.css';

type Props = {
  data: Post;
};

export function FeedPost({ data }: Props) {
  const { body, createdAt } = data;

  return (
    <article className={styles.post}>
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

      <footer className={styles.postFooter}>
        <p>Posted on {createdAt.toLocaleString()}</p>
        {/* Add Actions -> Likes, Comments */}
      </footer>
    </article>
  );
}
