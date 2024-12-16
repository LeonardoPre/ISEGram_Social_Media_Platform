import { IconType } from 'react-icons';
import styles from './Button.module.scss';
import { MouseEventHandler } from 'react';

type Props = {
  children: React.ReactNode;
  icon?: IconType;
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLButtonElement>;
  style?: React.CSSProperties;
};

export function Button({ children, icon: Icon, type = 'button', onClick, style }: Props) {
  return (
    <button className={styles.defaultButtonStyle} type={type} onClick={onClick} style={style}>
      <div className={styles.contentWrapper}>
        <span className={styles.icon}>{Icon && <Icon />}</span>
        <p className={styles.content}>{children}</p>
      </div>
    </button>
  );
}
