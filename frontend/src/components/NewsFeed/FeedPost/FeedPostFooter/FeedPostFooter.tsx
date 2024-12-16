import { useState } from 'react';
import { FcLikePlaceholder } from 'react-icons/fc';
import { FcLike } from 'react-icons/fc';
import { Button } from '../../../UiElements';
import styles from './FeedPostFooter.module.scss';

type Props = {
  createdAt: Date;
  likesCount: number;
};

export function FeedPostFooter({ createdAt, likesCount }: Props) {
  const [isLiked, setIsLiked] = useState(false);

  function handleLike() {
    setIsLiked((isLiked) => !isLiked);
  }

  return (
    <footer className={styles.postFooter}>
      {/* Actions */}
      <div className={styles.postActions}>
        <Button
          icon={isLiked ? FcLike : FcLikePlaceholder}
          //   style={{ backgroundColor: 'var(--color-contrast-50)' }}
          onClick={handleLike}>
          {`${isLiked ? likesCount + 1 : likesCount} likes`}
        </Button>
      </div>

      {/* Timestamps */}
      <p className={styles.timestamps}>Posted on {createdAt.toLocaleString()}</p>
      {/* Add Actions -> Likes, Comments */}
    </footer>
  );
}
