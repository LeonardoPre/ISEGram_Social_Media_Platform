import LeftMenu from '../components/LeftMenu/LeftMenu';
import RightMenu from '../components/RightMenu/RightMenu';
import Feed from '../components/Feed/Feed';
import styles from './App.module.css';

export default function App() {
  // TODO: Add Router for different pages

  return (
    <div className={styles.app}>
      <LeftMenu />
      <Feed />
      <RightMenu />
    </div>
  );
}
