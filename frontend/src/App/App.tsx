import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../redux/store';
import { loadUser } from '../redux/slices/userSlice';
import { Profile, Homepage, PageNotFound, Login, Register, CheckAuth } from '../pages';
import styles from './App.module.css';
import AuthProvider from '../hooks/AuthProvider';
import PrivateRoute from '../routes/PrivateRoute';
import { User } from '../types/userService';
import { RootState } from '../redux/store';

// Simulate user after auth.
const accountId = 12;

export default function App() {
  const dispatch = useAppDispatch();

  const user: User = useSelector((store: RootState) => store.user);

  useEffect(() => {
    // TODO: Change for when the user gets updated ...
    if (!user.account.id) dispatch(loadUser(accountId));
  }, [user, dispatch]);

  // TODO: Build better loading screen ...
  if (!user.account.id) return <div>Loading...</div>;

  return (
    <div className={styles.app}>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/*" element={<PageNotFound />} />
            <Route element={<PrivateRoute />}>
              <Route path="/auth" element={<CheckAuth />} />
              <Route path="/" element={<Homepage loggedUser={user} />} />
              <Route path="/profile" element={<Profile loggedUser={user} />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}
