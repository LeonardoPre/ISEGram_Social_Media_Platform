// TODO: refactor imports
import LeftMenu from '../../ui/LeftMenu/LeftMenu';
import RightMenu from '../../ui/RightMenu/RightMenu';
import { Feed } from '../../features/NewsFeed';
import styles from './Homepage.module.css';

export function Homepage() {
  return (
    <div className={styles.homepage}>
      <LeftMenu />
      <Feed />
      <RightMenu />
    </div>
  );
}
