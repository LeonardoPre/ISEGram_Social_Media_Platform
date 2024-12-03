import { Post } from '../../types/postService';
import styles from './FeedPost.module.css';

type Props = {
  data: Post;
};

export function FeedPost({ data }: Props) {
  return <div className={styles.post}>Post</div>;
}
