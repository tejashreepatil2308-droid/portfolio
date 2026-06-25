import { SKILLS } from "../data";
import { Section, SectionHead, FadeIn } from "./UI";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <Section id="skills">
      <FadeIn>
        <SectionHead eyebrow="What I work with" title="Skills & Stack" />
        <div className={styles.grid}>
          {SKILLS.map((group) => (
            <div key={group.category} className={styles.card}>
              <p className={styles.category}>{group.category}</p>
              <ul className={styles.list}>
                {group.items.map((item) => (
                  <li key={item} className={styles.item}>
                    <span className={styles.arrow}>▶</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}