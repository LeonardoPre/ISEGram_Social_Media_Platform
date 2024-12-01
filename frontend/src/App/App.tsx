import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Profile, Homepage, PageNotFound } from '../pages';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />}></Route>
        <Route path="/profile" element={<Profile />}></Route>
        <Route path="/*" element={<PageNotFound />}></Route>
      </Routes>
    </BrowserRouter>
  );
}
