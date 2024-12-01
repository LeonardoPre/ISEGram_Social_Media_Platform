import React from 'react';
import { EmailInput } from './EmailInput';
import { PasswordInput } from './PasswordInput';
import { Button } from './FormButton';
import styles from './LoginForm.module.css';

type Props = {
  name: string;
};

export default function LoginForm({ name }: Props) {
  return (
    <>
      <h1 className={styles.heading}>{name}</h1>
      <div className={styles.card}>
        <form>
          <EmailInput id="emailForm" label="Email address" placeholder="Enter email" />
          <PasswordInput id="passwordForm" label="Password" placeholder="Password" />
          <div className={styles.buttonContainer}>
            <Button label="Submit" type="submit" className={`${styles.submit} btn btn-primary`} />
            <Button label="Create New Account" type="button" className="btn btn-secondary" />
          </div>
        </form>
      </div>
    </>
  );
}
