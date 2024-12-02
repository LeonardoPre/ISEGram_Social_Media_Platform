import { IconType } from 'react-icons';
import styles from './SearchBar.module.css';

type Props = {
  icon: IconType;
};

export default function SearchBar({ icon: Icon }: Props) {
  return <input className={styles.input} type="text" placeholder="Search"></input>;
}
