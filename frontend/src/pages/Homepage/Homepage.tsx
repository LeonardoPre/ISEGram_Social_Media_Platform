// TODO: refactor imports
import { NavLink } from 'react-router-dom';
import { ProfileCard } from '../../features/UserProfile';
import { Feed } from '../../features/NewsFeed';
import { SuggestionsList } from '../../features/UserSuggestions/SuggestionsList/SuggestionsList';
import { LeftMenu, RightMenu, Divider } from '../../ui';
import { ChatPanel } from '../../features/Messaging/ChatPanel/ChatPanel';
import { User } from '../../types/userService';
import styles from './Homepage.module.scss';

type Props = {
  loggedUser: User;
};

export function Homepage({ loggedUser }: Props) {
  return (
    <div className={styles.homepage}>
      <ChatPanel loggedUser={loggedUser} />
      <Feed />
      <RightMenu>
        <NavLink className={styles.navLink} to="/profile">
          <ProfileCard loggedUser={loggedUser} />
        </NavLink>
        <Divider />
        <SuggestionsList loggedUser={loggedUser} />
      </RightMenu>
    </div>
  );
}
