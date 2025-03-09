import { Post } from './postService';

export type NewsFeed = {
  posts: Post[];
  isLoading: boolean;
};
