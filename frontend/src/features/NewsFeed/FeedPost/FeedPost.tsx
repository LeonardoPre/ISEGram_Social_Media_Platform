import { Post } from '../../../types/postService';
import { FeedPostFooter } from './FeedPostFooter/FeedPostFooter';
import { FeedPostHeader } from './FeedPostHeader/FeedPostHeader';
import { useEffect, useState } from 'react';
import { getAccountById, getProfileById } from '../../../services/apiUserManagement';
import { Account } from '../../../types/userService';
import styles from './FeedPost.module.scss';

type Props = {
  data: Post;
};

export function FeedPost({ data }: Props) {
  const { profileId, body, createdAt, updatedAt, likesCount } = data;
  const [postProfile, setPostProfile] = useState<{
    firstName: string | null;
    lastName: string | null;
    avatarUrl: string | null;
    username: string | null;
  }>({
    firstName: null,
    lastName: null,
    avatarUrl: null,
    username: null,
  });

  useEffect(() => {
    const fetchUserProfile = async (profileId: number) => {
      const { firstName, lastName, avatarUrl, accountId } = await getProfileById(profileId);

      let username = '';
      if (accountId !== null) {
        const account: Account = await getAccountById(accountId);
        username = account.username;
      }

      setPostProfile((postProfile) => ({
        ...postProfile,
        firstName,
        lastName,
        avatarUrl,
        username,
      }));
    };

    if (profileId) fetchUserProfile(profileId);
  }, [updatedAt]);

  return (
    <article className={styles.post}>
      {data.id && <FeedPostHeader profileInformation={postProfile} postId={data.id} />}

      <section className={styles.postContent}>
        <p>{body}</p>
      </section>

      <FeedPostFooter createdAt={createdAt ? createdAt : ''} likesCount={likesCount} />
    </article>
  );
}
