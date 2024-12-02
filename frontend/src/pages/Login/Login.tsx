import LoginForm from '../../components/UserForm/LoginForm';
import styles from './Login.module.css';

export const Login = () => {
  return (
    <>
      <h1 className={styles.heading}>ISEgram</h1>
      <LoginForm serviceUrl="http://172.17.0.2:5000" />;
    </>
  );
};
