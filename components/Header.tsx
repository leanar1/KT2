import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>Enblox</div>
      <nav className={styles.nav}>
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#features">Features</a>
        <a href="#blog">Blog</a>
        <a href="#pricing">Pricing</a>
      </nav>
      <button className={styles.cta}>TRY IT FOR FREE →</button>
    </header>
  );
}