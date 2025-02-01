import { createSlice, UnknownAction } from '@reduxjs/toolkit';
import { Dispatch } from 'react';
import { Post } from '../../types/postService';
import {
  //getAllPosts,
  getPostById,
  //getPostsByUserId,
  //  createPost,
  //  updatePostById,
  //  deletePostById,
} from '../../services/apiPostManagement';

// Initialize the state.

type postState = Post;

const initialState: postState = {
  postId: null,
  profileId: null,
  body: '[body]',
  createdAt: new Date('2024-05-02T17:13:00.616Z'),
  updatedAt: new Date('2024-05-02T17:13:00.616Z'),
  sharedWith: '[sharedWith]',
  likesCount: 0,
  commentsCount: 0,
};

// Create the slice.

const postSlice = createSlice({
  name: 'post',
  initialState,
  reducers: {
    loadPost(state, action) {
      state.postId = action.payload.postId;
      state.profileId = action.payload.profileId;
      state.body = action.payload.body;
      state.createdAt = action.payload.createdAt;
      state.updatedAt = action.payload.updatedAt;
      state.sharedWith = action.payload.sharedWith;
      state.likesCount = action.payload.likesCount;
      state.commentsCount = action.payload.commentsCount;
    },

    updatePost(state, action) {
      state.postId = action.payload.postId;
      state.profileId = action.payload.profileId;
      state.body = action.payload.body;
      state.createdAt = action.payload.createdAt;
      state.updatedAt = action.payload.updatedAt;
      state.sharedWith = action.payload.sharedWith;
      state.likesCount = action.payload.likesCount;
      state.commentsCount = action.payload.commentsCount;
    },
  },
});

// Custom action creators returning thunks:

export function loadPost(postId: number) {
  return async function (dispatch: Dispatch<UnknownAction>) {
    try {
      const postData = await getPostById(postId);

      if (!postData.postId) {
        console.error('No post found for id:', postId);
        return;
      }

      //const profileData = await getPostById(postData.id);

      const post: Post = postData;

      dispatch({ type: 'post/loadPost', payload: post });
    } catch (error) {
      console.error('Failed to load post:', error);

      // TODO: Optional: Dispatch an error action
      // dispatch({ type: 'user/loadUserFailed', error });
    }
  };
}

/* export function updateUser(updatedUser: User) {
  const { account, profile } = updatedUser;

  return async function (dispatch: Dispatch<UnknownAction>) {
    if (!account.id || !profile.id) throw new Error('Account ID or Profile ID is not defined');

    const updatedAccount: Account = await updateAccountById(account, account.id);

    const updatedProfile: Profile = await updateProfileById(profile, profile.id);

    const updatedUser: User = { account: updatedAccount, profile: updatedProfile };

    dispatch({ type: 'user/updateUser', payload: updatedUser });
  };
} */

//export const { loadPost } = postSlice.actions;

export default postSlice.reducer;
