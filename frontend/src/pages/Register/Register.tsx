import { RegistrationForm } from '../../features/Authentication';
import styles from './Register.module.scss';

export const Register = () => {
  return (
    <div className={styles.registrationPage}>
      <div className={styles.heading}>
        <span className={styles.ise}>ISE</span>
        <span className={styles.gram}>gram</span>
      </div>
      <RegistrationForm />;
    </div>
  );
};
