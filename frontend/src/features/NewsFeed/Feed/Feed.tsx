import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { FaPlus } from 'react-icons/fa';
import { Button, Divider, SearchBar } from '../../../ui';
import { FeedPost } from '../FeedPost/FeedPost';
import { CreatePostModal } from '../CreatePostModal/CreatePostModal';
import { RootState, useAppDispatch } from '../../../redux/store';
import { loadUserPosts } from '../../../redux/slices/newsFeedSlice';
import styles from './Feed.module.scss';

export function Feed() {
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const profileId = useSelector((state: RootState) => state.user.profile.id);
  const { isLoading, posts } = useSelector((state: RootState) => state.newsFeed);

  useEffect(() => {
    if (profileId) dispatch(loadUserPosts(profileId));
  }, [profileId]);

  return (
    // TODO: Add filter bar to modify the post array

    <div className={styles.feed}>
      <header className={styles.feedHeader}>
        <Button icon={FaPlus} onClick={() => setIsModalOpen(true)}>
          Create a new post
        </Button>
        <SearchBar />
      </header>

      <Divider />

      <CreatePostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <div className={styles.feedContent}>
        {isLoading && <p className={styles.loadingMessage}>Loading posts...</p>}

        {!isLoading && posts.length === 0 && (
          <div className={styles.noPostsMessage}>
            <p>Looks like there&apos;s nothing here yet...</p>
            <p>Be the first to share something amazing! 🚀</p>
          </div>
        )}

        {posts.length > 0 && posts.map((post) => <FeedPost key={post.id} data={post} />)}

        {/* {error && <p className={styles.error}>Error: {error}</p>} */}
      </div>
    </div>
  );
}
