import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        Designed &amp; built by <span className={styles.name}>Tejjjj</span> · {new Date().getFullYear()}
      </p>
    </footer>
  );
}