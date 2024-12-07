//import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import styles from './Input.module.css';

type Props = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function EmailInput({ id, label, placeholder, value, onChange }: Props) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input
        type="email"
        className={styles['form-control']}
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
