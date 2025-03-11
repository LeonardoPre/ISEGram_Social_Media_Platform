import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../redux/store';
import { Profile, Homepage, PageNotFound, Login, Register, Messaging } from '../pages';
import styles from './App.module.scss';
import { Profile, Homepage, PageNotFound, Login, Register, Messaging } from '../pages';
import { User } from '../types/userService';
import { RootState } from '../redux/store';
import { verifyTokenFromStorage } from '../redux/slices/authenticationSlice';
import { AuthenticatedUser } from '../types/authenticationService';
import { loadUser } from '../redux/slices/userSlice';
import { CreateProfile } from '../pages/CreateProfile/CreateProfile';
import styles from './App.module.scss';

// TODO:
// Fix Homepage view.
// Add loading screens for images
// Enhance error handling.

export default function App() {
  const dispatch = useAppDispatch();

  const user: User = useSelector((store: RootState) => store.user);
  const { isTokenVerified, email }: AuthenticatedUser = useSelector(
    (store: RootState) => store.authentication
  );

  useEffect(() => {
    dispatch(verifyTokenFromStorage());
    if (email) dispatch(loadUser(email));
  }, [dispatch, email]);

  return (
    <div className={styles.app}>
      <BrowserRouter>
        <Routes>
          <Route path="/messaging" element={<Messaging />} />
          <Route path="/login" element={isTokenVerified ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={isTokenVerified ? <Navigate to="/" /> : <Register />} />
          <Route path="/create-profile" element={<CreateProfile />} />
          <Route path="/*" element={<PageNotFound />} />
          <Route path="/messaging" element={<Messaging />} />

          {/* Private Routes */}
          <Route
            path="/"
            element={isTokenVerified ? <Homepage loggedUser={user} /> : <Navigate to="/login" />}
          />
          <Route
            path="/profile"
            element={isTokenVerified ? <Profile loggedUser={user} /> : <Navigate to="/login" />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
