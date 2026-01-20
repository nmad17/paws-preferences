import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>
        <span className={styles.paw}>🐾</span>
        Paws & Preferences
      </h1>
      <p className={styles.subtitle}>swipe right if you vibe, left if you don't</p>
    </header>
  );
}
