import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Profile, Homepage, PageNotFound } from '../pages';
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.app}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />}></Route>
          <Route path="/profile" element={<Profile />}></Route>
          <Route path="/*" element={<PageNotFound />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
