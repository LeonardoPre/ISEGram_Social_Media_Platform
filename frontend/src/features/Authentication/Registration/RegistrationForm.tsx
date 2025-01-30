import React, { useState, useEffect } from 'react';
import { EmailInput } from '../InputCredentials/EmailInput';
import { PasswordInput } from '../InputCredentials/PasswordInput';
import { Button } from '../../../ui';
import styles from '../Form.module.scss';
import { Link, useNavigate } from 'react-router-dom';
import { UsernameInput } from '../InputCredentials/UsernameInput';

export function RegistrationForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  // const [successMessage, setSuccessMessage] = useState('');

  function handleEmailInput(e: React.ChangeEvent<HTMLInputElement>) {
    // Validate Email?

    setEmail(e.target.value);
  }

  function handlePasswordInput(e: React.ChangeEvent<HTMLInputElement>) {
    // Validate Password?

    setPassword(e.target.value);
  }

  function handleUsernameInput(e: React.ChangeEvent<HTMLInputElement>) {
    // Validate Username?

    setUsername(e.target.value);
  }

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(tempEmail)) {
      setError('Invalid email address');
      return;
    }
    if (tempPassword !== tempConfirmPassword) {
      setError('Passwords do not match');
      return;
    } else {
      setError('');
    }
    setEmail(tempEmail);
    setPassword(tempPassword);
    setSubmitClicked(true);
  };

  return (
    <div className={styles.formWrapper}>
      <p className={styles.title}>Register</p>

      <form className={styles.form} onSubmit={handleSubmit} id="registration-form">
        <EmailInput
          id="email-input"
          placeholder="Enter your email"
          value={email}
          onChange={handleEmailInput}
        />
        {error && <div className={styles.error}>{error}</div>}

        <PasswordInput
          id="password-input"
          placeholder="Choose a password"
          value={password}
          onChange={handlePasswordInput}
        />

        <UsernameInput
          id="username-input"
          placeholder="Choose a cool username ;)"
          value={username}
          onChange={handleUsernameInput}
        />

        {error && <div className={styles.error}>{error}</div>}

        {/* {successMessage && <div className={styles.success}>{successMessage}</div>} */}

        <div className={styles.buttonContainer}>
          <Button type="submit" form="login-form">
            Register
          </Button>
          <Button>
            <Link to="/login" className={styles.link}>
              Already have an account? Login
            </Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
