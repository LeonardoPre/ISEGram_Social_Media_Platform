import { NavLink } from 'react-router-dom';
import { Divider } from '../UiElements';
import { ProfileCard } from '../../features/UserProfile';
import styles from './RightMenu.module.css';

export default function RightMenu() {
  return (
    <div className={styles.rightMenu}>
      <NavLink className={styles.navLink} to="/profile">
        <ProfileCard />
      </NavLink>
      <Divider />
    </div>
  );
}
