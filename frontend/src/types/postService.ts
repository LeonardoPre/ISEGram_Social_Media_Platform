export type Post = {
  postId: string;
  profileId: string;
  body: string; // For now just text posts.
  createdAt: Date;
  updatedAt: Date;
  sharedWith: string;
  likesCount: number;
  commentsCount: number;
};
