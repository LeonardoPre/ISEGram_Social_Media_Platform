import { LoginForm } from '../../features/Authentication';
import styles from './Login.module.scss';

export const Login = () => {
  return (
    <div className={styles.loginPage}>
      <h1 className={styles.heading}>ISEgram</h1>
      <LoginForm />;
    </div>
  );
};
