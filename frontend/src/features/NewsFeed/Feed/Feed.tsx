import { FaPlus } from 'react-icons/fa';
import { Button, Divider, SearchBar } from '../../../ui';
import { FeedPost } from '../FeedPost/FeedPost';
import styles from './Feed.module.scss';

// Dummy data
//import { dummyPosts } from '../../../assets/dummyData';
import { CreatePostModal } from '../CreatePostModal/CreatePostModal';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
//import { getAllPosts } from '../../../services/apiPostManagement';
import { loadAllPosts } from '../../../redux/slices/postsSlice';
//import { Post } from '../../../types/postService';
import { RootState } from '../../../redux/store';

export function Feed() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const posts = useSelector((state: RootState) => state.posts);
  const [isLoading] = useState(true);
  const [error] = useState<string | null>(null);

  useEffect(() => {

    loadAllPosts();
  }, [dispatch]); // Runs once on mount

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
        <SearchBar />
      </header>

      <Divider />

      <CreatePostModal isOpen={isModalOpen} onClose={handleCloseModal} />

      {/*
       * 3. Add filter bar to modify the post array
       */}

<div className={styles.feedContent}>
        {isLoading && <p>Loading posts...</p>}
        {error && <p className={styles.error}>Error: {error}</p>}
        {!isLoading &&
          !error &&
          posts.map((post) => <FeedPost key={post.postId} data={post} />)}
      </div>
    </div>
  );
}
