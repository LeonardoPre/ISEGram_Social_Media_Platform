import { LoginForm } from '../../features/Authentication';
import styles from './Login.module.css';

export const Login = () => {
  return (
    <>
      <h1 className={styles.heading}>ISEgram</h1>
      <LoginForm />;
    </>
  );
};
