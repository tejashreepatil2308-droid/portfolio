import { SECTIONS } from "../data";
import styles from "./SectionDots.module.css";

export default function SectionDots({ active }) {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav className={styles.dots} aria-label="Section navigation">
      {SECTIONS.map((id) => (
        <button
          key={id}
          className={`${styles.dot} ${active === id ? styles.active : ""}`}
          onClick={() => scrollTo(id)}
          title={id.charAt(0).toUpperCase() + id.slice(1)}
          aria-label={`Go to ${id}`}
        />
      ))}
    </nav>
  );
}