import React from 'react';
import styles from './Input.module.scss';

type Props = {
  id: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function EmailInput({ id, placeholder, value, onChange }: Props) {
  return (
    <input
      className={styles.input}
      type="email"
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}
