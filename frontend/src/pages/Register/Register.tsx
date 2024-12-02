import RegisterForm from '../../components/UserForm/RegisterForm';
import styles from './Register.module.css';

export const Register = () => {
  return (
    <>
      <h1 className={styles.heading}>ISEgram</h1>
      <RegisterForm serviceUrl="http://172.17.0.2:5000" />;
    </>
  );
};
