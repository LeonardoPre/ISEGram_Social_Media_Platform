import { MouseEventHandler, useState } from 'react';
import { FormGroup, FormControlLabel, Switch } from '@mui/material';
import { Button } from '../../../ui';
import styles from './CreatePostModal.module.scss';

type Props = {
  isOpen: boolean;
  onClose: MouseEventHandler<HTMLButtonElement>;
};

export function CreatePostModal({ isOpen, onClose }: Props) {
  const [isPrivate, setIsPrivate] = useState(false);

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
        <input className={styles.input} placeholder="What are you thinking about?" />
        <div className={styles.actionsContainer}>
          <Button onClick={onClose}>Cancel</Button>
          <Button>Create</Button>
        </div>
      </div>
    </div>
  );
}
