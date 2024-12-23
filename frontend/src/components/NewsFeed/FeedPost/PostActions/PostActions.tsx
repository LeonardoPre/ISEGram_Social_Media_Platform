import React from 'react';
import { IconButton, Menu, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import styles from './PostActions.module.scss';

const actions = ['edit', 'delete'];

export function PostActions() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  function handleActions(action: string) {
    switch (action) {
      case 'edit':
        handleEdit();
        break;

      case 'delete':
        handleDelete();
        break;
    }
  }

  function handleEdit() {
    console.log('Edit post');
  }

  function handleDelete() {
    console.log('Delete post');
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
