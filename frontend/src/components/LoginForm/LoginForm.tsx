import React, { useState } from 'react';
import { EmailInput } from './EmailInput';
import { PasswordInput } from './PasswordInput';
import { Button } from './FormButton';
import styles from './LoginForm.module.css';

export default function LoginForm() {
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
    console.log('Email:', email);
    console.log('Password:', password);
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
          <Button label="Create New Account" type="button" className="btn btn-secondary" />
        </div>
      </form>
    </div>
  );
}
