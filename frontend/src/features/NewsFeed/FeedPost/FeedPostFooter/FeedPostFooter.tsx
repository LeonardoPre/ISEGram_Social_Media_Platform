import { useState } from 'react';
import { FcLikePlaceholder } from 'react-icons/fc';
import { FcLike } from 'react-icons/fc';
import { Button } from '../../../../components/UiElements';
import styles from './FeedPostFooter.module.scss';
import { CommentSection } from '../CommentSection/CommentSection';

type Props = {
  createdAt: Date;
  likesCount: number;
};

export function FeedPostFooter({ createdAt, likesCount }: Props) {
  const [isLiked, setIsLiked] = useState(false);

  function handleLike() {
    setIsLiked((isLiked) => !isLiked);
  }

  function handleComment(comment: string) {
    console.log(comment);
  }

  return (
    <footer className={styles.postFooter}>
      {/* Reactions */}
      <div className={styles.postReactions}>
        <Button icon={isLiked ? FcLike : FcLikePlaceholder} onClick={handleLike}>
          {`${isLiked ? likesCount + 1 : likesCount} likes`}
        </Button>
        <CommentSection />
      </div>

      {/* Timestamps */}
      <p className={styles.timestamps}>Posted on {createdAt.toLocaleString()}</p>
    </footer>
  );
}
