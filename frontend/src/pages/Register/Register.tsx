import { RegistrationForm } from '../../features/Authentication';
import styles from './Register.module.scss';

export const Register = () => {
  return (
    <div className={styles.registrationPage}>
      <h1 className={styles.heading}>ISEgram</h1>
      <RegistrationForm />;
    </div>
  );
};
