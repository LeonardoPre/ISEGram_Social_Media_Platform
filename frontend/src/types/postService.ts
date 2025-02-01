export type Post = {
  postId: string | null;
  profileId: string | null;
  body: string; // For now just text posts.
  createdAt: Date;
  updatedAt: Date;
  sharedWith: string;
  likesCount: number;
  commentsCount: number;
};
