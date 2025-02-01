import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import authenticationReducer from './slices/authenticationSlice';
import postReducer from './slices/postSlice';
import postsReducer from './slices/postsSlice';
import { useDispatch } from 'react-redux';

const store = configureStore({
  reducer: {
    user: userReducer,
    authentication: authenticationReducer,
    post: postReducer,
    posts: postsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export default store;
