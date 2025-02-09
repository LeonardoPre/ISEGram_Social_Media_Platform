import { createSlice, UnknownAction } from '@reduxjs/toolkit';
import { Dispatch } from 'react';
import { Post } from '../../types/postService';
import {
  getAllPosts,
  //getPostsByUserId,
} from '../../services/apiPostManagement';

// Initialize the state.

// Create the slice.

const postsSlice = createSlice({
  name: 'posts',
  initialState: [] as Post[],
  reducers: {
    loadPosts(state, action) {
      //     state.length = 0; // Clear existing posts
      state.push(...action.payload); // Add new posts
    },
  },
});

// Custom action creators returning thunks:

export function loadAllPosts() {
  return async function (dispatch: Dispatch<UnknownAction>) {
    try {
      const postData = await getAllPosts();
      console.log(postData);

      if (!postData || postData.length === 0) {
        console.error('No post found in the database.');
        return;
      }

      const posts: Post[] = postData;
      console.log(posts);

      dispatch({ type: 'posts/loadPosts', payload: posts });
    } catch (error) {
      console.error('Failed to load post:', error);

      // TODO: Optional: Dispatch an error action
      // dispatch({ type: 'user/loadUserFailed', error });
    }
  };
}

//export const { loadPost } = postsSlice.actions;

export default postsSlice.reducer;
