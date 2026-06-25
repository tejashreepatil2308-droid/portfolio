import { INFO, SOCIALS } from "../data";
import { Section, SectionHead, FadeIn } from "./UI";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <Section id="contact">
      <FadeIn>
        <SectionHead eyebrow="Let's connect" title="Get In Touch" />
        <div className={styles.inner}>
          <p className={styles.body}>
            Whether you have a project idea, a collaboration opportunity, or just want to say hi —
            I'm always open to a good conversation. My inbox is the fastest way to reach me.
          </p>
          <a className={styles.cta} href={`mailto:${INFO.email}`}>Send a Message →</a>
          <div className={styles.divider} />
          <div className={styles.socials}>
            {SOCIALS.map((s) => (
              <a key={s.label} className={styles.social} href={s.href} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}