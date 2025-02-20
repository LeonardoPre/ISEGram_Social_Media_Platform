import { configureStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import userReducer from './slices/userSlice';
import authenticationReducer from './slices/authenticationSlice';
import newsFeedReducer from './slices/newsFeedSlice';

const store = configureStore({
  reducer: {
    user: userReducer,
    authentication: authenticationReducer,
    newsFeed: newsFeedReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export default store;
