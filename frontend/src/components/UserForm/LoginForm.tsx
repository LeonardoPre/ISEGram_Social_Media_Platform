import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmailInput } from '../InputCredentials/EmailInput';
import { PasswordInput } from '../InputCredentials/PasswordInput';
import { Button } from '../InputCredentials/FormButton';
import styles from './LoginForm.module.css';

type Props = {
  serviceUrl: string;
};

export default function LoginForm({ serviceUrl }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (!validateEmail(e.target.value)) {
      setEmailError('Invalid email address');
    } else {
      setEmailError('');
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setEmailError('Invalid email address');
      return;
    }

    //TODO useEffect to call API
    useEffect(() => {
      fetch(serviceUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
        .then((response) => response.json())
        .then((data) => console.log(data))
        .catch((error) => console.error('Error:', error));
    }, [password, email]);
  };

  return (
    <div className={styles.card}>
      <form onSubmit={handleSubmit}>
        <EmailInput
          id="emailForm"
          label="Email address"
          placeholder="Enter email"
          value={email}
          onChange={handleEmailChange}
        />
        {emailError && <div className={styles.error}>{emailError}</div>}
        <PasswordInput
          id="passwordForm"
          label="Password"
          placeholder="Password"
          value={password}
          onChange={handlePasswordChange}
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
