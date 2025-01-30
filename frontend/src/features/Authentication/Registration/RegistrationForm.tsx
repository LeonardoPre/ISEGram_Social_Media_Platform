import React, { useState, useEffect } from 'react';
import { EmailInput } from '../InputCredentials/EmailInput';
import { PasswordInput } from '../InputCredentials/PasswordInput';
import { Button } from '../InputCredentials/FormButton';
import styles from '../Form.module.scss';
import { Link, useNavigate } from 'react-router-dom';

type Props = {
  serviceUrl: string;
};

export function RegistrationForm({ serviceUrl }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [submitClicked, setSubmitClicked] = useState(false);
  // const [successMessage, setSuccessMessage] = useState('');

  const [tempEmail, setTempEmail] = useState('');
  const [tempPassword, setTempPassword] = useState('');
  const [tempConfirmPassword, setTempConfirmPassword] = useState('');

  const navigate = useNavigate();
  const resource = serviceUrl + '/user/register';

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

  const handleTempConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempConfirmPassword(e.target.value);
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(tempEmail)) {
      setEmailError('Invalid email address');
      return;
    }
    if (tempPassword !== tempConfirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    } else {
      setPasswordError('');
    }
    setEmail(tempEmail);
    setPassword(tempPassword);
    setSubmitClicked(true);
  };

  useEffect(() => {
    if (submitClicked) {
      fetch(resource, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json();
        })
        .then((data) => {
          console.log(data);
          navigate('/login');
        })
        .catch((error) => console.error('Error:', error))
        .finally(() => setSubmitClicked(false));
    }
  }, [submitClicked, email, password, resource]);

  return (
    <div className={styles.card}>
      <h3 className={styles.maintext}>Create a new Account</h3>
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
        <PasswordInput
          id="confirmPasswordForm"
          label="Confirm Password"
          placeholder="Confirm Password"
          value={tempConfirmPassword}
          onChange={handleTempConfirmPasswordChange}
        />
        {passwordError && <div className={styles.error}>{passwordError}</div>}
        {/* {successMessage && <div className={styles.success}>{successMessage}</div>} */}
        <div className={styles.buttonContainer}>
          <Button label="Register" type="submit" className={`${styles.submit} btn btn-primary`} />
          <Link to="/login" className={`${styles.link} link-opacity-75-hover`}>
            Already have an account? Login
          </Link>
        </div>
      </form>
    </div>
  );
}
