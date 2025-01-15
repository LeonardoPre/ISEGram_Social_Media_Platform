import { createSlice, UnknownAction } from '@reduxjs/toolkit';
import { Dispatch } from 'react';
import { Account, Profile, User } from '../../types/userService';
import {
  getAccountById,
  getProfileById,
  updateAccountById,
  updateProfileById,
} from '../../services/apiUserManagement';

type userState = {
  account: Account;
  profile: Profile;
};

// Initialize the state.

const initialState: userState = {
  account: {
    accountId: 0,
    profileId: 0,
    username: '[username]',
    email: '[email]',
    createdAt: '[createdAt]',
    updatedAt: '[updatedAt]',
    role: '[role]',
  },

  profile: {
    profileId: 0,
    firstName: '[firstName]',
    lastName: '[lastName]',
    bio: '[bio]',
    avatarUrl: '[avatarUrl]',
    website: '[website]',
    location: '[location]',
    followersCount: 0,
    followingCount: 0,
    postsCount: 0,
    privacyStatus: '[privacyStatus]',
    createdAt: '[createdAt]',
    updatedAt: '[updatedAt]',
  },
};

// Create the slice.

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loadUser(state, action) {
      // Account infos:
      state.account.accountId = action.payload.account.id;
      state.account.profileId = action.payload.account.profileId;
      state.account.username = action.payload.account.username;
      state.account.email = action.payload.account.email;
      state.account.createdAt = action.payload.account.createdAt;
      state.account.updatedAt = action.payload.account.updatedAt;
      state.account.role = action.payload.account.role;

      // Profile infos:
      state.profile.profileId = action.payload.profile.id;
      state.profile.firstName = action.payload.profile.firstName;
      state.profile.lastName = action.payload.profile.lastName;
      state.profile.bio = action.payload.profile.bio;
      state.profile.avatarUrl = action.payload.profile.avatarUrl;
      state.profile.website = action.payload.profile.website;
      state.profile.location = action.payload.profile.location;
      state.profile.followersCount = action.payload.profile.followersCount;
      state.profile.followingCount = action.payload.profile.followingCount;
      state.profile.postsCount = action.payload.profile.postsCount;
      state.profile.privacyStatus = action.payload.profile.privacyStatus;
      state.profile.createdAt = action.payload.profile.createdAt;
      state.profile.updatedAt = action.payload.profile.updatedAt;
    },

    updateUser(state, action) {
      // Account infos:
      state.account.username = action.payload.account.username;
      state.account.email = action.payload.account.email;
      state.account.createdAt = action.payload.account.createdAt;
      state.account.updatedAt = action.payload.account.updatedAt;
      state.account.role = action.payload.account.role;

      // Profile infos:
      state.profile.firstName = action.payload.profile.firstName;
      state.profile.lastName = action.payload.profile.lastName;
      state.profile.bio = action.payload.profile.bio;
      state.profile.avatarUrl = action.payload.profile.avatarUrl;
      state.profile.website = action.payload.profile.website;
      state.profile.location = action.payload.profile.location;
      state.profile.followersCount = action.payload.profile.followersCount;
      state.profile.followingCount = action.payload.profile.followingCount;
      state.profile.postsCount = action.payload.profile.postsCount;
      state.profile.privacyStatus = action.payload.profile.privacyStatus;
      state.profile.createdAt = action.payload.profile.createdAt;
      state.profile.updatedAt = action.payload.profile.updatedAt;
    },
  },
});

// Customer async action creators:

export function loadUser(accountId: number) {
  return async function (dispatch: Dispatch<UnknownAction>) {
    // API call.

    const accoutData = await getAccountById(accountId);

    const profileData = await getProfileById(accoutData.profileId);

    const userData: User = { account: accoutData, profile: profileData };

    // Return the action.

    dispatch({ type: 'user/loadUser', payload: userData });
  };
}

export function updateUser(updatedUser: User) {
  const { account, profile } = updatedUser;

  return async function (dispatch: Dispatch<UnknownAction>) {
    const updatedAccount = await updateAccountById(account, account.accountId);

    const updatedProfile = await updateProfileById(profile, profile.profileId);

    const updatedUser: User = { account: updatedAccount, profile: updatedProfile };

    dispatch({ type: 'user/updateUser', payload: updatedUser });
  };
}

// export const {  } = userSlice.actions;

export default userSlice.reducer;
