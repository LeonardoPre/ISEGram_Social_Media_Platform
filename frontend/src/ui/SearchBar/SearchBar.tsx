import styles from './SearchBar.module.css';

export function SearchBar() {
  return <input className={styles.input} type="text" placeholder="Search"></input>;
}
