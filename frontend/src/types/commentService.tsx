import { Post } from './postService';

export type Comment = {
  id: number | null;
  postEntity: Post | null;
  profileId: number | null;
  body: string; 
  createdAt: string | null;
  updatedAt: string | null;
};
