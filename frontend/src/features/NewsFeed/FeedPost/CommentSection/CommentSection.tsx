import { FaRegComments } from 'react-icons/fa6';
import styles from './CommentSection.module.scss';

export function CommentSection() {
  return (
    <div className={styles.commentSection}>
      {/* //TODO: onClick should then open all the comments related to the post. */}
      <button className={styles.viewComments}>
        <FaRegComments />
      </button>
      <input className={styles.addComment} type="text" placeholder="Write a comment ..."></input>
    </div>
  );
}
