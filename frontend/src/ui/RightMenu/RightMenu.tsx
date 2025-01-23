import styles from './RightMenu.module.scss';

type Props = {
  children: React.ReactNode;
};

export default function RightMenu({ children }: Props) {
  return <div className={styles.rightMenu}>{children}</div>;
}
