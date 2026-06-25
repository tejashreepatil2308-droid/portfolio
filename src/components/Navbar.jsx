import { useState, useEffect } from "react";
import { INFO } from "../data";
import styles from "./Navbar.module.css";

const NAV_LINKS = ["About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const handler = () => { if (window.innerWidth > 640) setMenuOpen(false); };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
        <button className={styles.logo} onClick={() => scrollTo("home")}>
          {INFO.name}<span className={styles.dot}>.</span>
        </button>
        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <button className={styles.link} onClick={() => scrollTo(link)}>{link}</button>
            </li>
          ))}
        </ul>
        <a className={styles.cta} href={`mailto:${INFO.email}`}>Hire Me</a>
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {menuOpen && (
        <div className={styles.overlay}>
          <button className={styles.closeBtn} onClick={() => setMenuOpen(false)}>✕</button>
          {NAV_LINKS.map((link) => (
            <button key={link} className={styles.mobileLink} onClick={() => scrollTo(link)}>{link}</button>
          ))}
          <a className={styles.mobileCta} href={`mailto:${INFO.email}`}>Hire Me</a>
        </div>
      )}
    </>
  );
}
