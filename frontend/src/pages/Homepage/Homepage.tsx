// TODO: refactor imports
import LeftMenu from '../../ui/LeftMenu/LeftMenu';
import RightMenu from '../../ui/RightMenu/RightMenu';
import { ProfileCard } from '../../features/UserProfile';
import { Feed } from '../../features/NewsFeed';
import styles from './Homepage.module.css';
import { User } from '../../types/userService';

type Props = {
  loggedUser: User;
};

export function Homepage({ loggedUser }: Props) {
  return (
    <div className={styles.homepage}>
      <LeftMenu />
      <Feed />
      <RightMenu>
        <ProfileCard loggedUser={loggedUser} />
      </RightMenu>
    </div>
  );
}
