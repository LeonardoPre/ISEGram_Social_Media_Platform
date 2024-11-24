import SearchBar from '../SearchBar/SearchBar';
import styles from './Feed.module.css';

export default function Feed() {
  return (
    <div className={styles.feed}>
      <header className={styles.header}>
        <SearchBar />
        {/* Add "New Post" button */}
      </header>
      <hr className={styles.divider} />
      <div className={styles.header}>Content</div>
    </div>
  );
}
