// Types for the user state slice

export type User = {
  account: Account;
  profile: Profile;
};

export type Account = {
  accountId: number;
  profileId: number;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  role: string;
};

export type Profile = {
  profileId: number;
  firstName: string;
  lastName: string;
  bio: string;
  avatarUrl: string;
  website: string;
  location: string;
  followersCount: number;
  followingCount: number;
  following: number[];
  followers: number[];
  postsCount: number;
  privacyStatus: string;
  createdAt: string;
  updatedAt: string;
};
