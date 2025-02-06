import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import authenticationReducer from './slices/authenticationSlice';
import { useDispatch } from 'react-redux';

const store = configureStore({
  reducer: { user: userReducer, authentication: authenticationReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export default store;
