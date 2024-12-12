import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmailInput } from '../InputCredentials/EmailInput';
import { PasswordInput } from '../InputCredentials/PasswordInput';
import { Button } from '../InputCredentials/FormButton';
import styles from './LoginForm.module.css';
import { useAuth } from '../../hooks/AuthProvider';

const LoginForm = () => {
  const { loginAction } = useAuth();
  const [tempEmail, setTempEmail] = useState('');
  const [tempPassword, setTempPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleTempEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempEmail(e.target.value);
    setEmailError('');
    setErrorMessage('');
  };

  const handleTempPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempPassword(e.target.value);
    setErrorMessage('');
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(tempEmail)) {
      setEmailError('Invalid email address');
      return;
    }
    const success = await loginAction({ email: tempEmail, password: tempPassword });
    if (!success) {
      setErrorMessage('Email or Password is wrong!');
    }
  };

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
        {errorMessage && <div className={styles.error}>{errorMessage}</div>}
        <div className={styles.buttonContainer}>
          <Button label="Submit" type="submit" className={`${styles.submit} btn btn-primary`} />
          <Link to="/register" className={`${styles.linkButton} btn btn-secondary`}>
            Create New Account
          </Link>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
