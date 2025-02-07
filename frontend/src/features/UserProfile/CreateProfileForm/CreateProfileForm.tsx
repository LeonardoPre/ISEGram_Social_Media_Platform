import { useState } from 'react';
import { BsSave2 } from 'react-icons/bs';
import { Button } from '../../../ui';
import { useNavigate } from 'react-router';
import { RootState, useAppDispatch } from '../../../redux/store';
import { createProfile } from '../../../redux/slices/userSlice';
import styles from './CreateProfileForm.module.scss';
import { useSelector } from 'react-redux';

export function CreateProfileForm() {
  const dispatch = useAppDispatch();
  const { username, error } = useSelector((store: RootState) => store.authentication);
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [location, setLocation] = useState('');
  const [website, setWebsite] = useState('https://...'); // TODO: Add website validation?
  const [bio, setBio] = useState('');

  // Random profile pic.
  // TODO: Add loading screen?
  const avatarUrl = 'https://avatar.iran.liara.run/public';
  const [isImageLoading, setIsImageLoading] = useState(true);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const profile = {
      accountId: Number(localStorage.getItem('createProfileForAccountId')),
      firstName,
      lastName,
      location,
      website,
      bio,
      avatarUrl,
      // privacyStatus: ...
    };

    // TODO: Dispatch create profile action (and delete localStorage item)
    const isProfileCreated = await dispatch(createProfile(profile));

    if (isProfileCreated) {
      //TODO: Dispatch success message
      navigate('/');
    } else {
      //TODO: Dispact error
      console.error('Profile creation failed.');
    }
  }

  return (
    <div className={styles.createProfileForm}>
      <header className={styles.header}>
        <p className={styles.title}>
          Welcome <span className={styles.username}>{username}</span> !
        </p>
        <p className={styles.subtitle}>
          We&apos;re excited to have you here! Before you dive in, let&apos;s set up your profile so
          we can personalize your experience. 🚀
        </p>
      </header>

      <form id="create-profile-form" onSubmit={handleSubmit}>
        <div className={`${styles.detail} ${styles.image}`}>
          <div className={styles.imgWrapper}>
            {isImageLoading && <div className={styles.loader}></div>}
            <img
              className={`${styles.profileImage} ${isImageLoading ? styles.hidden : ''}`}
              src={avatarUrl}
              alt="Profile Pic"
              onLoad={() => setIsImageLoading(false)}
              onError={() => setIsImageLoading(false)}
            />
          </div>
        </div>

        <div className={styles.detail}>
          <label htmlFor="firstName">Your First Name</label>
          <input value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
        </div>

        <div className={styles.detail}>
          <label htmlFor="lastName">Your Last Name</label>
          <input value={lastName} onChange={(e) => setLastName(e.target.value)} required />
        </div>

        <div className={styles.detail}>
          <label htmlFor="location">Your Location</label>
          <input value={location} onChange={(e) => setLocation(e.target.value)} />
        </div>

        <div className={styles.detail}>
          <label htmlFor="website">Your Website</label>
          <input value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>

        <div className={styles.detail}>
          <label htmlFor="bio">Tell us something about yourself</label>
          <input value={bio} onChange={(e) => setBio(e.target.value)} />
        </div>
      </form>

      <div className={styles.formActions}>
        <div className={`${error ? styles.error : ''}`}>{error ? error : ''}</div>
        <Button
          type="submit"
          form="create-profile-form"
          icon={BsSave2}
          style={{ width: '10rem', height: '3em', fontSize: '1rem', marginLeft: 'auto' }}>
          Save
        </Button>
      </div>
    </div>
  );
}
