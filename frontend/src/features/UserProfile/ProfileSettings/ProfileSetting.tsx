import { AiTwotoneEdit } from 'react-icons/ai';
import { Button } from '../../../components/UiElements';
import styles from './ProfileSettings.module.scss';

export function ProfileSettings() {
  function handleClickEditButton() {
    console.log('Edit Account Details clicked!');
  }

  return (
    <div className={styles.profileSettings}>
      <header className={styles.header}>
        <p className={styles.title}>Account Settings</p>
        <p className={styles.subtitle}>Here you can change your account information</p>
      </header>

      <form>
        <div className={styles.detail}>
          <label htmlFor="email">E-Mail</label>
          <input type="text" placeholder="max.mustermann@example.com"></input>
        </div>

        <div className={styles.detail}>
          <label htmlFor="username">Username</label>
          <input type="text" placeholder="max_mustermann"></input>
        </div>

        <div className={styles.detail}>
          <label htmlFor="firstName">First Name</label>
          <input type="text" placeholder="Max"></input>
        </div>

        <div className={styles.detail}>
          <label htmlFor="lastName">Last Name</label>
          <input type="text" placeholder="Mustermann"></input>
        </div>

        <div className={styles.detail}>
          <label htmlFor="location">Location</label>
          <input type="text" placeholder="Berlin"></input>
        </div>

        <div className={styles.detail}>
          <label htmlFor="website">Website</label>
          <input type="text" placeholder="https://www.example.com"></input>
        </div>

        <div className={styles.detail}>
          <label htmlFor="bio">About Me</label>
          <input type="text" placeholder="The story of my life ..."></input>
        </div>

        {/* Add privacy settings */}

        <Button type="button" icon={AiTwotoneEdit} onClick={handleClickEditButton}>
          Edit Account Details
        </Button>
      </form>
    </div>
  );
}
