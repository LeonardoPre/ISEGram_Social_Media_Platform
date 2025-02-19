import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NewsFeed } from '../../types/newsFeedService';
import { AppDispatch } from '../store';
import { getPostsByProfileId, createPost, deletePostById } from '../../services/apiPostManagement';
import { NewPost, Post } from '../../types/postService';

// Initialize the state.

type NewsFeedState = NewsFeed;

const initialState: NewsFeedState = {
  posts: [],
  isLoading: false,
};

// Create the slice.

const newsFeedSlice = createSlice({
  name: 'newsFeed',
  initialState,
  reducers: {
    loading(state) {
      state.isLoading = true;
    },

    loadUserPosts(state, action: PayloadAction<Post[]>) {
      state.posts = action.payload;
      state.isLoading = false;
    },

    addNewPost(state, action: PayloadAction<Post>) {
      state.posts.push(action.payload);
    },

    removePost(state, action: PayloadAction<number>) {
      state.posts = state.posts.filter((post) => post.id !== action.payload);
    },
  },
});

// Custom thunk action creators.

export function loadUserPosts(profileId: number) {
  return async function (dispatch: AppDispatch) {
    try {
      dispatch({ type: 'newsFeed/loading' });

      const posts: Post[] = await getPostsByProfileId(profileId);

      dispatch({ type: 'newsFeed/loadUserPosts', payload: posts });
    } catch (error) {
      console.error(error);
    }
  };
}

export function addNewPost(newPost: NewPost) {
  return async function (dispatch: AppDispatch) {
    try {
      const createdPost: Post = await createPost(newPost);

      dispatch({ type: 'newsFeed/addNewPost', payload: createdPost });
    } catch (error) {
      console.error(error);
    }
  };
}

export function removePost(postId: number) {
  return async function (dispatch: AppDispatch) {
    try {
      const isDeleted = await deletePostById(postId);

      if (!isDeleted) throw new Error();

      dispatch({ type: 'newsFeed/removePost', payload: postId });
    } catch (error) {
      console.error(error);
    }
  };
}

export default newsFeedSlice.reducer;
