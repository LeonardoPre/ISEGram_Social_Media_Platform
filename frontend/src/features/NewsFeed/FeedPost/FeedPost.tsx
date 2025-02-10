import { Post } from '../../../types/postService';
import { FeedPostFooter } from './FeedPostFooter/FeedPostFooter';
import styles from './FeedPost.module.css';
import { FeedPostHeader } from './FeedPostHeader/FeedPostHeader';

type Props = {
  data: Post;
};

export function FeedPost({ data }: Props) {
  const { body, createdAt, likesCount } = data;

  return (
    <article className={styles.post}>
      <FeedPostHeader />

      <section className={styles.postContent}>
        <p>{body}</p>
      </section>

      <FeedPostFooter createdAt={createdAt ? createdAt : ''} likesCount={likesCount} />
    </article>
  );
}
