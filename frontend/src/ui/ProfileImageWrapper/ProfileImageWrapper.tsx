import { useState } from 'react';
import styles from './ProfileImageWrapper.module.scss';

type Props = {
  avatarUrl: string;
  sizeImage: 'small' | 'medium' | 'large';
};

export function ProfileImageWrapper({ avatarUrl, sizeImage }: Props) {
  const [isLoading, setIsLoading] = useState(true);
  return (
    <div className={`${styles.imgWrapper} ${styles[sizeImage]}`}>
      {isLoading ? <div className={styles.loader} /> : ''}
      <img
        className={`${styles.profileImage} ${isLoading ? styles.hidden : ''}`}
        src={avatarUrl}
        alt="Profile Pic"
        onLoad={() => setIsLoading(false)}
        onError={() => setIsLoading(false)}
      />
    </div>
  );
}
