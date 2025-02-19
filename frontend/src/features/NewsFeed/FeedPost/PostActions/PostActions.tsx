import React from 'react';
import { IconButton, Menu, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useAppDispatch } from '../../../../redux/store';
import { removePost } from '../../../../redux/slices/newsFeedSlice';
import styles from './PostActions.module.scss';

type Props = {
  postId: number;
};

const actions = ['Edit', 'Delete'];

export function PostActions({ postId }: Props) {
  const dispatch = useAppDispatch();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  function handleActions(action: string) {
    switch (action) {
      case 'Edit':
        handleEdit();
        break;

      case 'Delete':
        handleDelete();
        break;
    }
  }

  function handleEdit() {
    // TODO: Add edit action
    console.log('Edit post');
  }

  function handleDelete() {
    dispatch(removePost(postId));
  }

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className={styles.postActions}>
      <IconButton
        aria-label="more"
        id="button-post-actions"
        aria-controls={open ? 'long-menu' : undefined}
        aria-expanded={open ? 'true' : undefined}
        aria-haspopup="true"
        onClick={handleClick}>
        <MoreVertIcon />
      </IconButton>
      <Menu
        id="post-action-menu"
        MenuListProps={{
          'aria-labelledby': 'button-post-actions',
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}>
        {actions.map((action) => (
          <MenuItem key={action} /*selected={}*/ onClick={() => handleActions(action)}>
            {action}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
