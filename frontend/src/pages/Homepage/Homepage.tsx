// TODO: refactor imports
import LeftMenu from '../../components/LeftMenu/LeftMenu';
import RightMenu from '../../components/RightMenu/RightMenu';
import Feed from '../../components/Feed/Feed';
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
