import { createSlice, UnknownAction } from '@reduxjs/toolkit';
import { Account, Profile } from '../../types/userService';
import { Dispatch } from 'react';

type userState = {
  account: Account;
  profile: Profile;
};

// Initialize the state.

const initialState: userState = {
  account: {
    accountId: 0,
    username: '[username]',
    email: '',
    createdAt: '',
    updatedAt: '',
    role: '',
  },

  profile: {
    profileId: 0,
    firstName: '[firstName]',
    lastName: '[lastName]',
    bio: '',
    avatarUrl: '',
    website: '',
    location: '',
    followersCount: 0,
    followingCount: 0,
    postsCount: 0,
    privacyStatus: '',
    createdAt: '',
    updatedAt: '',
    isEditing: false,
  },
};

// Create the slice.

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loadInitialUserData(state, action) {
      // Account
      state.account.accountId = action.payload.account.id;
      state.account.username = action.payload.account.username;
      state.account.email = action.payload.account.email;
      state.account.createdAt = action.payload.account.createdAt;
      state.account.updatedAt = action.payload.account.updatedAt;
      state.account.role = action.payload.account.role;

      // Profile
      state.profile.profileId = action.payload.profile.profileId;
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

    editingProfileSettings(state, action) {
      state.profile.isEditing = action.payload;
    },

    // Add missing properties ...
    // updateUser: {
    //   prepare(firstName, lastName, username) {
    //     return {
    //       payload: {
    //         firstName,
    //         lastName,
    //         username,
    //       },
    //     };
    //   },

    //   reducer(state, action) {
    //     state.profile.firstName = action.payload.firstName;
    //     state.profile.lastName = action.payload.lastName;
    //     state.username = action.payload.username;
    //   },
    // },
  },
});

// Customer action creators:

export function loadUser(profileId: number) {
  return async function (dispatch: Dispatch<UnknownAction>) {
    // API call.
    // TODO: Refactor API call sequence: 1. Call account infos 2. Use profileId to call profile infos.

    const responseProfile = await fetch(`http://localhost:8081/profiles/${profileId}`); // TODO: Better organize API URLs.
    const dataProfile = await responseProfile.json();

    const responseAccount = await fetch(`http://localhost:8081/accounts/${dataProfile.accountId}`); // TODO: Better organize API URLs.
    const dataAccount = await responseAccount.json();

    const data = { account: dataAccount, profile: dataProfile };

    // Return the action.

    dispatch({ type: 'user/loadInitialUserData', payload: data });
  };
}

export const { editingProfileSettings } = userSlice.actions;

export default userSlice.reducer;
