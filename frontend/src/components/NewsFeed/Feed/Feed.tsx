import { FaPlus } from 'react-icons/fa';
import { IoIosSearch } from 'react-icons/io';
import SearchBar from '../../SearchBar/SearchBar';
import Button from '../../Button/Button';
import { FeedPost } from '../FeedPost/FeedPost';
import { Divider } from '../../Divider/Divider';
import styles from './Feed.module.css';

// Dummy data
import { dummyPosts } from '../../../assets/dummyData';

export function Feed() {
  return (
    <div className={styles.feed}>
      <header className={styles.feedHeader}>
        {/*
         * 1. Enhance reusable Button component.
         * 2. Update design of header.
         */}
        <Button icon={FaPlus}> Create a new post</Button>
        <SearchBar icon={IoIosSearch} />
      </header>

      <Divider />

      {/*
       * 3. Add filter bar to modify the post array
       */}

      <div className={styles.feedContent}>
        {dummyPosts.map((post, i) => (
          <FeedPost key={i} data={post} />
        ))}
      </div>
    </div>
  );
}
