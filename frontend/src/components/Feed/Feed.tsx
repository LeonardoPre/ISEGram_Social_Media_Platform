import { IoAdd } from 'react-icons/io5';
import { IoIosSearch } from 'react-icons/io';
import SearchBar from '../SearchBar/SearchBar';
import Button from '../Button/Button';
import styles from './Feed.module.css';

export default function Feed() {
  return (
    <div className={styles.feed}>
      <header className={styles.header}>
        <Button icon={IoAdd}> New Post </Button>
        <SearchBar icon={IoIosSearch} />
      </header>
      <hr className={styles.divider} />
      <div className={styles.content}>Content</div>
    </div>
  );
}
