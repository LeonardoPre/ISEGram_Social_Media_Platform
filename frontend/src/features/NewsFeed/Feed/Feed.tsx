import { FaPlus } from 'react-icons/fa';
import { IoIosSearch } from 'react-icons/io';
import { Button, Divider, SearchBar } from '../../../ui';
import { FeedPost } from '../FeedPost/FeedPost';
import styles from './Feed.module.scss';

// Dummy data
import { dummyPosts } from '../../../assets/dummyData';
import { CreatePostModal } from '../CreatePostModal/CreatePostModal';
import { useState } from 'react';

export function Feed() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <div className={styles.feed}>
      <header className={styles.feedHeader}>
        {/*
         * 1. Enhance reusable Button component.
         * 2. Update design of header.
         */}
        <Button icon={FaPlus} onClick={handleOpenModal}>
          Create a new post
        </Button>
        <SearchBar icon={IoIosSearch} />
      </header>

      <Divider />

      <CreatePostModal isOpen={isModalOpen} onClose={handleCloseModal} />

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
