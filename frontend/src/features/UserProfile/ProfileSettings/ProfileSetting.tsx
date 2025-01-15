import { AiTwotoneEdit } from 'react-icons/ai';
import { MdOutlineCancel } from 'react-icons/md';
import { BsSave2 } from 'react-icons/bs';
import { Button } from '../../../ui';
import { User } from '../../../types/userService';
import styles from './ProfileSettings.module.scss';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateUser } from '../../../redux/slices/userSlice';

type Props = {
  loggedUser: User;
};

export function ProfileSettings({ loggedUser }: Props) {
  const dispatch = useDispatch();

  const [user, setUser] = useState({ ...loggedUser });
  const [isEditing, setItEditing] = useState(false);

  useEffect(() => {
    setUser(loggedUser);
  }, [loggedUser, isEditing]);

  function handleEdit() {
    setItEditing((isEditing) => !isEditing);
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>,
    section: 'profile' | 'account',
    field: string
  ) {
    const newValue = e.target.value;
    setUser((prevUser) => ({
      ...prevUser,
      [section]: {
        ...prevUser[section],
        [field]: newValue,
      },
    }));
  }

  // TODO: Fix type warnings.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    dispatch(updateUser(user));

    setItEditing(false);
  }

  return (
    <div className={styles.profileSettings}>
      <header className={styles.header}>
        <p className={styles.title}>Account Details</p>
        <p className={styles.subtitle}>Here you can change your account information.</p>
      </header>

      <form id="account-details-form" onSubmit={handleSubmit}>
        <div className={styles.detail}>
          <label htmlFor="email">E-Mail</label>
          <input
            value={user.account.email}
            onChange={(e) => handleChange(e, 'account', 'email')}
            disabled={!isEditing}
          />
        </div>

        <div className={styles.detail}>
          <label htmlFor="username">Username</label>
          <input
            value={user.account.username}
            onChange={(e) => handleChange(e, 'account', 'username')}
            disabled={isEditing ? false : true}
          />
        </div>

        <div className={styles.detail}>
          <label htmlFor="firstName">First Name</label>
          <input
            value={user.profile.firstName}
            onChange={(e) => handleChange(e, 'profile', 'firstName')}
            disabled={isEditing ? false : true}
          />
        </div>

        <div className={styles.detail}>
          <label htmlFor="lastName">Last Name</label>
          <input
            value={user.profile.lastName}
            onChange={(e) => handleChange(e, 'profile', 'lastName')}
            disabled={isEditing ? false : true}
          />
        </div>

        <div className={styles.detail}>
          <label htmlFor="location">Location</label>
          <input
            value={user.profile.location}
            onChange={(e) => handleChange(e, 'profile', 'location')}
            disabled={isEditing ? false : true}
          />
        </div>

        <div className={styles.detail}>
          <label htmlFor="website">Website</label>
          <input
            value={user.profile.website}
            onChange={(e) => handleChange(e, 'profile', 'website')}
            disabled={isEditing ? false : true}
          />
        </div>

        <div className={styles.detail}>
          <label htmlFor="bio">About Me</label>
          <input
            value={user.profile.bio}
            onChange={(e) => handleChange(e, 'profile', 'bio')}
            disabled={isEditing ? false : true}
          />
        </div>

        {/* TODO: Add privacy settings. */}
        {/* TODO: Add createdAt and updatedAt. */}
      </form>

      <div className={`${styles.formActions} ${isEditing ? styles.editing : ''}`}>
        {!isEditing && (
          <Button type="button" icon={AiTwotoneEdit} onClick={handleEdit}>
            Edit Details
          </Button>
        )}

        {isEditing && (
          <>
            <Button type="submit" form="account-details-form" icon={BsSave2}>
              Save
            </Button>
            <Button type="button" icon={MdOutlineCancel} onClick={handleEdit}>
              Cancel
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
