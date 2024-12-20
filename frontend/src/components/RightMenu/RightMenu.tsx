import { NavLink } from 'react-router-dom';
import { Divider } from '../Divider/Divider';
import { ProfileCard } from '../ProfileCard/ProfileCard';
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
