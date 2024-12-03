import { Post } from '../types/postService';

// A File containing dummy data in support of the frontend development.

export const dummyPosts: Post[] = [
  {
    postId: 'ete1ddnj67',
    profileId: 'g062zmfhla',
    body: 'Just finished an awesome project!',
    createdAt: new Date('2023-12-18T17:13:00.616Z'),
    updatedAt: new Date('2024-10-17T17:13:00.616Z'),
    sharedWith: 'Public',
    likesCount: 467,
    commentsCount: 68,
  },
  {
    postId: 'dk8f4m4wh5',
    profileId: 'tg15in493f',
    body: 'What did I do today?',
    createdAt: new Date('2024-07-29T17:13:00.616Z'),
    updatedAt: new Date('2024-03-29T17:13:00.616Z'),
    sharedWith: 'Friends',
    likesCount: 681,
    commentsCount: 78,
  },
  {
    postId: '1igfvj7fzv',
    profileId: '6rqp3oz9wo',
    body: 'Feeling motivated to get things done.',
    createdAt: new Date('2024-05-02T17:13:00.616Z'),
    updatedAt: new Date('2024-07-06T17:13:00.616Z'),
    sharedWith: 'Private',
    likesCount: 195,
    commentsCount: 40,
  },
];
