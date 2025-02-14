import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NewsFeed } from '../../types/newsFeedService';
import { AppDispatch } from '../store';
import { getPostsByProfileId } from '../../services/apiPostManagement';
import { Post } from '../../types/postService';

// Initialize the state.

type NewsFeedState = NewsFeed;

const initialState: NewsFeedState = {
  posts: [],
};

// Create the slice.

const newsFeedSlice = createSlice({
  name: 'newsFeed',
  initialState,
  reducers: {
    setPosts(state, action: PayloadAction<Post[]>) {
      state.posts = action.payload;
    },
  },
});

// Custom thunk action creators.

export function loadUserPosts(profileId: number) {
  return async function (dispatch: AppDispatch) {
    try {
      const posts: Post[] = await getPostsByProfileId(profileId);

      dispatch({ type: 'newsFeed/setPosts', payload: posts });
    } catch (error) {
      console.error(error);
    }
  };
}

export default newsFeedSlice.reducer;
