import React from 'react';
import styles from './Input.module.scss';

type Props = {
  id: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function UsernameInput({ id, placeholder, value, onChange }: Props) {
  return (
    <input
      className={styles.input}
      type="text"
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}
