import React from 'react';

type Props = {
  id: string;
  label: string;
  placeholder: string;
};

export function EmailInput({ id, label, placeholder }: Props) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input type="email" className="form-control" id={id} placeholder={placeholder} />
    </div>
  );
}
