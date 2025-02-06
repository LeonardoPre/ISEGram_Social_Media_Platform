import { RegistrationForm } from '../../features/Authentication';
import { Logo } from '../../ui';
import styles from './Register.module.scss';

export const Register = () => {
  return (
    <div className={styles.registrationPage}>
      <Logo />
      <RegistrationForm />;
    </div>
  );
};
