import ProfileCard from '../ProfileCard/ProfileCard';
import styles from './RightMenu.module.css';

export default function RightMenu() {
  return (
    <div className={styles.rightMenu}>
      <ProfileCard />
    </div>
  );
}
