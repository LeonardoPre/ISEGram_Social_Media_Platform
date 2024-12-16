import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Profile, Homepage, PageNotFound, Login, Register, CheckAuth } from '../pages';
import styles from './App.module.css';
import AuthProvider from '../hooks/AuthProvider';
import PrivateRoute from '../routes/PrivateRoute';

export default function App() {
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
              <Route path="/" element={<Homepage />}></Route>
              <Route path="/profile" element={<Profile />}></Route>
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}
