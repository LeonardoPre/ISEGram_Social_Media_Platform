import { useState } from 'react';
import { FormGroup, FormControlLabel, Switch } from '@mui/material';
import { Button } from '../../../ui';
import { useAppDispatch } from '../../../redux/store';
import { RootState } from '../../../redux/store';
import { useSelector } from 'react-redux';
import { NewPost } from '../../../types/postService';
import { addNewPost } from '../../../redux/slices/newsFeedSlice';
import styles from './CreatePostModal.module.scss';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export function CreatePostModal({ isOpen, onClose }: Props) {
  const dispatch = useAppDispatch();
  const [isPrivate, setIsPrivate] = useState(false);
  const [postContent, setPostContent] = useState('');

  const profileId = useSelector((state: RootState) => state.user.profile.id);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // Prevent default form submission behavior

    if (!profileId) {
      console.error('User ID is missing.');
      return;
    }

    const newPost: NewPost = {
      profileId: profileId,
      body: postContent,
    };

    dispatch(addNewPost(newPost));
    setPostContent('');
    setIsPrivate(false);
    onClose(); // Close modal after post creation
  }

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <p className={styles.title}>Create New Post</p>

        <FormGroup>
          <FormControlLabel
            control={
              <Switch
                className={styles.switch}
                checked={isPrivate}
                onChange={() => setIsPrivate(!isPrivate)}
              />
            }
            label={`${isPrivate ? 'Private' : 'Public'}`}
          />
        </FormGroup>

        <form id="post-form" onSubmit={handleSubmit}>
          <input
            className={styles.input}
            placeholder="What's on your mind?"
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            required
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
