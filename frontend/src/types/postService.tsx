export type Post = {
  postId: string | null;
  profileId: number | null;
  body: string; // For now just text posts.
  createdAt: string | null;
  updatedAt: string | null;
  sharedWith: string;
  likesCount: number;
  commentsCount: number;
};
