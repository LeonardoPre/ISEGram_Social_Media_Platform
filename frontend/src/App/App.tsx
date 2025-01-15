import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loadUser } from '../redux/slices/userSlice';
import { Profile, Homepage, PageNotFound, Login, Register, CheckAuth } from '../pages';
import styles from './App.module.css';
import AuthProvider from '../hooks/AuthProvider';
import PrivateRoute from '../routes/PrivateRoute';
import { User } from '../types/userService';

// Simulate user after auth.
const accountId = 15;

export default function App() {
  const dispatch = useDispatch();

  // TODO: Fix type warnings.

  const user: User = useSelector((store) => store.user);

  useEffect(() => {
    dispatch(loadUser(accountId));
  }, [user]);

  return (
    <div className={styles.app}>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/register" element={<Register />}></Route>
            <Route path="/*" element={<PageNotFound />}></Route>
            <Route element={<PrivateRoute />}>
              <Route path="/auth" element={<CheckAuth />}></Route>
              <Route path="/" element={<Homepage loggedUser={user} />}></Route>
              <Route path="/profile" element={<Profile loggedUser={user} />}></Route>
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}
