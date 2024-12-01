import React from 'react';

type Props = {
  label: string;
  type: 'button' | 'submit' | 'reset';
  className: string;
  onClick?: () => void;
};

export function Button({ label, type, className, onClick }: Props) {
  return (
    <button type={type} className={className} onClick={onClick}>
      {label}
    </button>
  );
}
