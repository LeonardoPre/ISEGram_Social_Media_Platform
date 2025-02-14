import { useState } from 'react';
import { FormGroup, FormControlLabel, Switch } from '@mui/material';
import { Button } from '../../../ui';
import styles from './CreatePostModal.module.scss';
// import { Post } from '../../../types/postService';
// import { useAppDispatch } from '../../../redux/store';
import { RootState } from '../../../redux/store';
import { useSelector } from 'react-redux';
//import { create } from '@mui/material/styles/createTransitions';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export function CreatePostModal({ isOpen, onClose }: Props) {
  // const dispatch = useAppDispatch();
  const [isPrivate, setIsPrivate] = useState(false);
  const [body, setBody] = useState('');

  const userId = useSelector((state: RootState) => state.user.profile.id);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // Prevent default form submission behavior

    if (!userId) {
      console.error('User ID is missing.');
      return;
    }

    // const newPost: Post = {
    //   id: null,
    //   profileId: userId,
    //   body: body,
    //   createdAt: '2024-06-18T08:22:00.616Z',
    //   updatedAt: null,
    //   sharedWith: 'None',
    //   likesCount: 0,
    //   commentsCount: 0,
    // };

    // TODO: Implement createNewPost action.

    // dispatch(createNewPost(newPost)); // Dispatch Redux action
    setBody('');
    onClose(); // Close modal after post creation
  }

  function handlePrivacyState() {
    setIsPrivate((isPrivate) => !isPrivate);
  }

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <p className={styles.title}>Create New Post</p>
        <FormGroup>
          <FormControlLabel
            control={
              <Switch className={styles.switch} checked={isPrivate} onChange={handlePrivacyState} />
            }
            label={`${isPrivate ? 'Private' : 'Public'}`}
          />
        </FormGroup>
        <form id="post-form" onSubmit={handleSubmit}>
          <input
            className={styles.input}
            placeholder="What's on your mind?"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </form>
        <div className={styles.actionsContainer}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" form="post-form">
            Create
          </Button>
        </div>
      </div>
    </div>
  );
}
