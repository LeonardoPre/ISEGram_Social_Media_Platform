import { NavLink } from 'react-router-dom';
import { Divider } from '..';
import styles from './RightMenu.module.css';

type Props = {
  children: React.ReactNode;
};

export default function RightMenu({ children }: Props) {
  return (
    <div className={styles.rightMenu}>
      <NavLink className={styles.navLink} to="/profile">
        {children}
      </NavLink>
      <Divider />
    </div>
  );
}
