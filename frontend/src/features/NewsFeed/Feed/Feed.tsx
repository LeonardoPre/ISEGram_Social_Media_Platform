import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { FaPlus } from 'react-icons/fa';
import { Button, Divider, SearchBar } from '../../../ui';
import { FeedPost } from '../FeedPost/FeedPost';
import { CreatePostModal } from '../CreatePostModal/CreatePostModal';
import { RootState, useAppDispatch } from '../../../redux/store';
import styles from './Feed.module.scss';
import { loadUserPosts } from '../../../redux/slices/newsFeedSlice';

export function Feed() {
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const profileId = useSelector((state: RootState) => state.user.profile.id);
  const posts = useSelector((state: RootState) => state.newsFeed.posts);

  useEffect(() => {
    if (profileId) dispatch(loadUserPosts(profileId));
  }, [profileId]);

  return (
    <div className={styles.feed}>
      <header className={styles.feedHeader}>
        {/*
         * 1. Enhance reusable Button component.
         * 2. Update design of header.
         */}
        <Button icon={FaPlus} onClick={() => setIsModalOpen(true)}>
          Create a new post
        </Button>
        <SearchBar />
      </header>

      <Divider />

      <CreatePostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/*
       * 3. Add filter bar to modify the post array
       */}

      <div className={styles.feedContent}>
        {/* {isLoading && <p>Loading posts...</p>} */}
        {/* {error && <p className={styles.error}>Error: {error}</p>} */}
        {posts && posts.map((post) => <FeedPost key={post.id} data={post} />)}
      </div>
    </div>
  );
}
