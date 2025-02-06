import styles from './Logo.module.scss';

export function Logo() {
  return (
    <div className={styles.logo}>
      <span className={styles.ise}>ISE</span>
      <span className={styles.gram}>gram</span>
    </div>
  );
}
