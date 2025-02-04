import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../redux/store';
import { Profile, Homepage, PageNotFound, Login, Register } from '../pages';
import { User } from '../types/userService';
import { RootState } from '../redux/store';
import { verifyTokenFromStorage } from '../redux/slices/authenticationSlice';
import styles from './App.module.scss';

export default function App() {
  const dispatch = useAppDispatch();

  const user: User = useSelector((store: RootState) => store.user);
  const isTokenValid: boolean = useSelector(
    (store: RootState) => store.authentication.isTokenVerified
  );

  useEffect(() => {
    // Auto-login user if token exists

    dispatch(verifyTokenFromStorage());

    // TODO: Load user by Email when token is valid.
  }, [dispatch]);

  return (
    <div className={styles.app}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={isTokenValid ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={isTokenValid ? <Navigate to="/" /> : <Register />} />
          <Route path="/*" element={<PageNotFound />} />

          {/* Private Routes */}
          <Route
            path="/"
            element={isTokenValid ? <Homepage loggedUser={user} /> : <Navigate to="/login" />}
          />
          <Route
            path="/profile"
            element={isTokenValid ? <Profile loggedUser={user} /> : <Navigate to="/login" />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
