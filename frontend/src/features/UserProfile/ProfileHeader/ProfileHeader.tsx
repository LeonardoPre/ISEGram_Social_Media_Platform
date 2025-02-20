import { NavLink } from 'react-router-dom';
import { BsBoxArrowInLeft } from 'react-icons/bs';
import { User } from '../../../types/userService';
import { ProfileImageWrapper } from '../../../ui';
import styles from './ProfileHeader.module.scss';

type Props = {
  loggedUser: User;
};

export function ProfileHeader({ loggedUser }: Props) {
  const {
    account: { username },
    profile: { firstName, lastName, avatarUrl, createdAt: isoCreatedAt, updatedAt: isoUpdatedAt },
  } = loggedUser;

  const createdAt = new Date(isoCreatedAt);
  const updatedAt = new Date(isoUpdatedAt);

  return (
    <header className={styles.profileHeader}>
      <NavLink className={styles.navLink} to="/">
        <BsBoxArrowInLeft className={styles.navLinkIcon} />
      </NavLink>

      <div className={styles.profileContent}>
        <ProfileImageWrapper avatarUrl={avatarUrl} sizeImage="medium" />

        <div className={styles.infoWrapper}>
          <p className={styles.profileName}>
            {firstName} {lastName}
          </p>
          <p className={styles.profileUsername}>{`@${username}`}</p>
        </div>
        <div className={styles.metadataWrapper}>
          <p>
            Created: <span>{createdAt.toLocaleString()}</span>
          </p>
          <p>
            Last Update: <span>{updatedAt.toLocaleString()}</span>
          </p>
        </div>
      </div>
    </header>
  );
}
