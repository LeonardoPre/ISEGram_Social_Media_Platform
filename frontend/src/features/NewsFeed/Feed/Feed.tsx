import { FaPlus } from 'react-icons/fa';
import { Button, Divider, SearchBar } from '../../../ui';
import { FeedPost } from '../FeedPost/FeedPost';
import styles from './Feed.module.scss';

// Dummy data
//import { dummyPosts } from '../../../assets/dummyData';
import { CreatePostModal } from '../CreatePostModal/CreatePostModal';
import { useState, useEffect } from 'react';
import { Post } from '../../../types/postService';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';

const API_BASE_URL_POSTS = 'http://localhost:8082/posts';

export function Feed() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const user = useSelector((state: RootState) => state.user.profile.id);

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);

      if (!user) return;

      try {
        const response = await fetch(`${API_BASE_URL_POSTS}/user/${user}`);
        const posts = (await response.json()) as Post[];
        console.log(posts);
        setPosts(posts);
      } catch (e: unknown) {
        if (e instanceof Error) setError(e.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [user]);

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
          posts &&
          posts.map((post) => <FeedPost key={post.id} data={post} />)}
      </div>
    </div>
  );
}
