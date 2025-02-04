import React, { useState } from 'react';
import { EmailInput } from '../InputCredentials/EmailInput';
import { PasswordInput } from '../InputCredentials/PasswordInput';
import { Button } from '../../../ui';
import styles from '../Form.module.scss';
import { Link /*, useNavigate*/ } from 'react-router-dom';
import { UsernameInput } from '../InputCredentials/UsernameInput';
import { RootState, useAppDispatch } from '../../../redux/store';
import { registerNewUser } from '../../../redux/slices/authenticationSlice';
import { NewUserCredentials } from '../../../types/authenticationService';
import { useSelector } from 'react-redux';

export function RegistrationForm() {
  // const navigate = useNavigate(); // TODO: Maybe navigate to create profile page?
  const dispatch = useAppDispatch();
  const { message } = useSelector((store: RootState) => store.authentication);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  // const [successMessage, setSuccessMessage] = useState('');

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError('Enter a valid Email!');
      return;
    }

    const newUserCredentials: NewUserCredentials = { email, password, username };
    dispatch(registerNewUser(newUserCredentials));
  };

  return (
    <div className={styles.formWrapper}>
      <p className={styles.title}>Register</p>

      <form className={styles.form} onSubmit={handleSubmit} id="registration-form">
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
          placeholder="🔑 Choose a password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />

        <UsernameInput
          id="username-input"
          placeholder="✨ Choose a cool username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        />

        {error && <div className={styles.error}>{error}</div>}

        {message && <div className={styles.error}>{message}</div>}

        {/* {successMessage && <div className={styles.success}>{successMessage}</div>} */}

        <div className={styles.buttonContainer}>
          <Button
            type="submit"
            form="registration-form"
            style={{ borderRadius: '0.5rem', fontSize: '1rem' }}>
            Register
          </Button>
          <Button style={{ borderRadius: '0.5rem', fontSize: '1rem' }}>
            <Link to="/login" className={styles.link}>
              Already have an account? Login
            </Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
