import { LoginForm } from '../../features/Authentication';
import { Logo } from '../../ui';
import styles from './Login.module.scss';

export const Login = () => {
  return (
    <div className={styles.loginPage}>
      <Logo />
      <LoginForm />
    </div>
  );
};
