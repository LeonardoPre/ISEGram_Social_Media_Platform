import { createSlice, PayloadAction, UnknownAction } from '@reduxjs/toolkit';
import { Dispatch } from 'react';
import {
  Account,
  ProfileRequest,
  Profile,
  User,
  ProfileCreationResponse,
} from '../../types/userService';
import {
  getAccountByEmail,
  getProfileById,
  postProfile,
  updateAccountById,
  updateProfileById,
} from '../../services/apiUserManagement';
import { AppDispatch } from '../store';

// Initialize the state.

type userState = User;

const initialState: userState = {
  account: {
    id: null,
    profileId: null,
    username: '[username]',
    email: '[email]',
    createdAt: '[createdAt]',
    updatedAt: '[updatedAt]',
    role: '[role]',
  },

  profile: {
    id: null,
    accountId: null,
    firstName: '[firstName]',
    lastName: '[lastName]',
    bio: '[bio]',
    avatarUrl: '[avatarUrl]',
    website: '[website]',
    location: '[location]',
    followersCount: 0,
    followingCount: 0,
    following: [],
    followers: [],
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
    loadUser(state, action: PayloadAction<User>) {
      // Account infos:
      state.account.id = action.payload.account.id;
      state.account.profileId = action.payload.account.profileId;
      state.account.username = action.payload.account.username;
      state.account.email = action.payload.account.email;
      state.account.createdAt = action.payload.account.createdAt;
      state.account.updatedAt = action.payload.account.updatedAt;
      state.account.role = action.payload.account.role;

      // Profile infos:
      state.profile.id = action.payload.profile.id;
      state.profile.accountId = action.payload.profile.accountId;
      state.profile.firstName = action.payload.profile.firstName;
      state.profile.lastName = action.payload.profile.lastName;
      state.profile.bio = action.payload.profile.bio;
      state.profile.avatarUrl = action.payload.profile.avatarUrl;
      state.profile.website = action.payload.profile.website;
      state.profile.location = action.payload.profile.location;
      state.profile.followersCount = action.payload.profile.followersCount;
      state.profile.followingCount = action.payload.profile.followingCount;
      state.profile.following = action.payload.profile.following;
      state.profile.followers = action.payload.profile.followers;
      state.profile.postsCount = action.payload.profile.postsCount;
      state.profile.privacyStatus = action.payload.profile.privacyStatus;
      state.profile.createdAt = action.payload.profile.createdAt;
      state.profile.updatedAt = action.payload.profile.updatedAt;
    },

    updateUser(state, action) {
      // Account infos:
      state.account.id = action.payload.account.id;
      state.account.profileId = action.payload.account.profileId;
      state.account.username = action.payload.account.username;
      state.account.email = action.payload.account.email;
      state.account.createdAt = action.payload.account.createdAt;
      state.account.updatedAt = action.payload.account.updatedAt;
      state.account.role = action.payload.account.role;

      // Profile infos:
      state.profile.id = action.payload.profile.id;
      state.profile.accountId = action.payload.profile.accountId;
      state.profile.firstName = action.payload.profile.firstName;
      state.profile.lastName = action.payload.profile.lastName;
      state.profile.bio = action.payload.profile.bio;
      state.profile.avatarUrl = action.payload.profile.avatarUrl;
      state.profile.website = action.payload.profile.website;
      state.profile.location = action.payload.profile.location;
      state.profile.followersCount = action.payload.profile.followersCount;
      state.profile.followingCount = action.payload.profile.followingCount;
      state.profile.following = action.payload.profile.following;
      state.profile.followers = action.payload.profile.followers;
      state.profile.postsCount = action.payload.profile.postsCount;
      state.profile.privacyStatus = action.payload.profile.privacyStatus;
      state.profile.createdAt = action.payload.profile.createdAt;
      state.profile.updatedAt = action.payload.profile.updatedAt;
    },
  },
});

// Custom thunk action creator:

export function loadUser(accountEmail: string) {
  return async function (dispatch: Dispatch<UnknownAction>) {
    try {
      const account: Account = await getAccountByEmail(accountEmail);

      if (!account.profileId) {
        console.error('No profileId found for account: ', accountEmail);
        return;
      }

      const profile: Profile = await getProfileById(account.profileId);

      const userData: User = { account: account, profile: profile };

      dispatch({ type: 'user/loadUser', payload: userData });
    } catch (error) {
      console.error('Failed to load user:', error);

      // TODO: Optional: Dispatch an error action
      // dispatch({ type: 'user/loadUserFailed', error });
    }
  };
}

export function updateUser(updatedUser: User) {
  const { account, profile } = updatedUser;

  return async function (dispatch: Dispatch<UnknownAction>) {
    if (!account.id || !profile.id) throw new Error('Account ID or Profile ID is not defined');

    const updatedAccount: Account = await updateAccountById(account, account.id);

    const updatedProfile: Profile = await updateProfileById(profile, profile.id);

    const updatedUser: User = { account: updatedAccount, profile: updatedProfile };

    dispatch({ type: 'user/updateUser', payload: updatedUser });
  };
}

export function createProfile(newProfile: ProfileRequest) {
  return async function (dispatch: AppDispatch) {
    try {
      const profileCreationResponse: ProfileCreationResponse = await postProfile(newProfile);

      if ('error' in profileCreationResponse) throw new Error(profileCreationResponse.error);

      // TODO: Dispatch success message (Notification service slice).
      // ...

      console.log('createdProfile: ', profileCreationResponse);

      localStorage.removeItem('createProfileForAccountId');

      return true;
    } catch (error) {
      let errorMessage = 'Login failed!';

      if (error instanceof Error) errorMessage = error.message;

      dispatch({
        type: 'authentication/setError',
        payload: errorMessage,
      });

      return false;
    }
  };
}

// export const {  } = userSlice.actions;

export default userSlice.reducer;
