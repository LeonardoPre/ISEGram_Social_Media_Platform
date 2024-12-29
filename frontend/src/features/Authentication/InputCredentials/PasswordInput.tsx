import React from 'react';
import styles from './Input.module.css';

type Props = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function PasswordInput({ id, label, placeholder, value, onChange }: Props) {
  return (
    <div className={styles['formGroup']}>
      <label htmlFor={id}>{label}</label>
      <input
        type="password"
        className={styles['formControl']}
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
