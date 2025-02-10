import { FaRegComments } from 'react-icons/fa6';
import styles from './CommentSection.module.scss';
import { Button } from '../../../../ui';
import { useAppDispatch } from '../../../../redux/store';
import { RootState } from '../../../../redux/store';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { createNewComment } from '../../../../redux/slices/commentSlice';
import { Comment } from '../../../../types/commentService';

export function CommentSection() {
  const dispatch = useAppDispatch();
  const [body, setBody] = useState('');

  const userId = useSelector((state: RootState) => state.user.profile.id);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // Prevent default form submission behavior

    if (!userId) {
      console.error('User ID is missing.');
      return;
    }

    const newComment: Comment = {
      id: null,
      postEntity: null,
      profileId: userId,
      body: body,
      createdAt: null,
      updatedAt: null,
    };

    dispatch(createNewComment(newComment, 102)); // Dispatch Redux action
    setBody('');
  }

  return (
    <div className={styles.commentSection}>
      {/* //TODO: onClick should then open all the comments related to the post. */}
      <button className={styles.viewComments}>
        <FaRegComments />
      </button>
      <form id="comment-form" onSubmit={handleSubmit}>
        <input
          className={styles.addComment}
          type="text"
          placeholder="Write a comment ..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      </form>
      <Button type="submit" form="comment-form">
        Comment
      </Button>
    </div>
  );
}
