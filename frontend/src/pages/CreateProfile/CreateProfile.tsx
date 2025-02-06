import { CreateProfileForm } from '../../features/UserProfile/CreateProfileForm/CreateProfileForm';
import { Logo } from '../../ui';
import styles from './CreateProfile.module.scss';

export function CreateProfile() {
  return (
    <div className={styles.createProfilePage}>
      <Logo />
      <CreateProfileForm />
    </div>
  );
}
