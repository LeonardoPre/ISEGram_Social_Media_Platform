import { LoginForm } from '../../features/Authentication';
import styles from './Login.module.scss';

export const Login = () => {
  return (
    <div className={styles.loginPage}>
      <div className={styles.heading}>
        <span className={styles.ise}>ISE</span>
        <span className={styles.gram}>gram</span>
      </div>
      <LoginForm />;
    </div>
  );
};
