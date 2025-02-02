import { createSlice, UnknownAction } from '@reduxjs/toolkit';
import { Dispatch } from 'react';
import { Post } from '../../types/postService';
import { getPostById, createPost } from '../../services/apiPostManagement';

// Initialize the state.

type postState = Post;

const initialState: postState = {
  postId: null,
  profileId: null,
  body: 'What are you thinking about?',
  createdAt: null,
  updatedAt: null,
  sharedWith: 'None',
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

      const post: Post = postData;

      dispatch({ type: 'post/loadPost', payload: post });
    } catch (error) {
      console.error('Failed to load post:', error);
    }
  };
}

export function createNewPost(newPost: Post) {
  return async function (dispatch: Dispatch<UnknownAction>) {
    if (!newPost.profileId) throw new Error('Profile ID not provided for the post.');
    try {
      const postData = await createPost(newPost);

      const post: Post = postData;

      dispatch({ type: 'post/createPost', payload: post });
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  };
}

export default postSlice.reducer;
