import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmailInput } from '../InputCredentials/EmailInput';
import { PasswordInput } from '../InputCredentials/PasswordInput';
import { Button } from '../InputCredentials/FormButton';
import styles from './LoginForm.module.css';
import { useAuth } from '../../hooks/AuthProvider';

type Props = {
  serviceUrl: string;
};

export default function LoginForm({ serviceUrl }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [submitClicked, setSubmitClicked] = useState(false);

  const [tempEmail, setTempEmail] = useState('');
  const [tempPassword, setTempPassword] = useState('');

  //const resource = serviceUrl + '/user/login';

  const handleTempEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempEmail(e.target.value);
    if (!validateEmail(e.target.value)) {
      setEmailError('Invalid email address');
    } else {
      setEmailError('');
    }
  };

  const handleTempPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempPassword(e.target.value);
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const auth = useAuth();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(tempEmail)) {
      setEmailError('Invalid email address');
      return;
    }
    setEmail(tempEmail);
    setPassword(tempPassword);
    setSubmitClicked(true);
    console.log(email, password);
    console.log(tempEmail, tempPassword);
    auth.loginAction({ email: tempEmail, password: tempPassword });
  };
  /*
  useEffect(() => {
    if (submitClicked) {
      fetch(resource, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, password }),
      })
        .then((response) => response.json())
        .then((data) => console.log(data))
        .then(() => {
          window.location.href = '/';
        })
        .catch((error) => console.error('error:', error))
        .finally(() => setSubmitClicked(false));
    }
  }, [submitClicked, email, password, serviceUrl]);
  */

  return (
    <div className={styles.card}>
      <form onSubmit={handleSubmit}>
        <EmailInput
          id="emailForm"
          label="Email address"
          placeholder="Enter email"
          value={tempEmail}
          onChange={handleTempEmailChange}
        />
        {emailError && <div className={styles.error}>{emailError}</div>}
        <PasswordInput
          id="passwordForm"
          label="Password"
          placeholder="Password"
          value={tempPassword}
          onChange={handleTempPasswordChange}
        />
        <div className={styles.buttonContainer}>
          <Button label="Submit" type="submit" className={`${styles.submit} btn btn-primary`} />
          <Link to="/register" className={`${styles.linkButton} btn btn-secondary`}>
            Create New Account
          </Link>
        </div>
      </form>
    </div>
  );
}
