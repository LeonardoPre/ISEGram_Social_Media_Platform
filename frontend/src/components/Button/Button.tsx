import { IconType } from 'react-icons';
import styles from './Button.module.css';

type Props = {
  children: React.ReactNode;
  icon: IconType;
};

export default function Button({ children, icon: Icon }: Props) {
  return (
    <button className={styles.button}>
      <p className={styles.content}>
        <span className={styles.icon}>
          <Icon />
        </span>
        {children}
      </p>
    </button>
  );
}
