import { RegistrationForm } from '../../features/Authentication';
import styles from './Register.module.css';

export const Register = () => {
  return (
    <>
      <h1 className={styles.heading}>ISEgram</h1>
      <RegistrationForm serviceUrl="http://localhost:8083" />;
    </>
  );
};
