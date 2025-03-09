import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EmailInput } from '../InputCredentials/EmailInput';
import { PasswordInput } from '../InputCredentials/PasswordInput';
import { Button } from '../../../ui';
import { RootState, useAppDispatch } from '../../../redux/store';
import { authenticateUser, setError } from '../../../redux/slices/authenticationSlice';
import { useSelector } from 'react-redux';
import styles from '../Form.module.scss';

export const LoginForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { error, isTokenVerified } = useSelector((store: RootState) => store.authentication);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!validateEmail(email)) return dispatch(setError('Invalid Email Format!'));

    const user = { email, password };
    dispatch(authenticateUser(user));
  }

  if (isTokenVerified) navigate('/');

  return (
    <div className={styles.formWrapper}>
      <p className={styles.title}>Login</p>

      <form className={styles.form} onSubmit={handleSubmit} id="login-form">
        <EmailInput
          id="email-input"
          placeholder="✉️ Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />

        <PasswordInput
          id="password-input"
          placeholder="🔑 Enter your password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.buttonContainer}>
          <Button
            type="submit"
            form="login-form"
            style={{ borderRadius: '0.5rem', fontSize: '1rem' }}>
            Login
          </Button>
          <Button style={{ borderRadius: '0.5rem', fontSize: '1rem' }}>
            <Link to="/register" className={styles.link}>
              Create New Account
            </Link>
          </Button>
        </div>
      </form>
    </div>
  );
};
