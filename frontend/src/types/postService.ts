// Post types

export type Post = {
  id: number | null;
  profileId: number | null;
  body: string; // For now just text posts.
  createdAt: string;
  updatedAt: string | null;
  sharedWith: string;
  likesCount: number;
  commentsCount: number;
};

export type NewPost = {
  profileId: number;
  body: string;
};

// Comments types

export type Comment = {
  id: number | null;
  postEntity: Post | null;
  profileId: number | null;
  body: string;
  createdAt: string | null;
  updatedAt: string | null;
};
