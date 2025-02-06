// Types for the user state slice

export type User = {
  account: Account;
  profile: Profile;
};

export type Account = {
  id: number | null;
  profileId: number | null;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  role: string;
};

export type Profile = {
  id: number | null;
  accountId: number | null;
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

export type NewProfileRequest = {
  accountId: number;
  firstName: string;
  lastName: string;
  bio?: string;
  avatarUrl?: string;
  website?: string;
  location?: string;
  privacyStatus?: string;
};
