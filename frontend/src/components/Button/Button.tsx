import { IconType } from 'react-icons';
import styles from './Button.module.css';

type Props = {
  children: React.ReactNode;
  icon: IconType;
};

export default function Button({ children, icon: Icon }: Props) {
  return (
    <button className={styles.button}>
      <div className={styles.contentWrapper}>
        <span className={styles.icon}>
          <Icon />
        </span>
        <p className={styles.content}>{children}</p>
      </div>
    </button>
  );
}
