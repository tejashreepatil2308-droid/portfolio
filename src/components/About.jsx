import { FACTS, INFO } from "../data";
import { Section, SectionHead, FadeIn } from "./UI";
import styles from "./About.module.css";

export default function About() {
  return (
    <Section id="about" style={{ background: "#0c0c0f" }}>
      <FadeIn>
        <SectionHead eyebrow="Who I am" title="About Me" />
        <div className={styles.grid}>
          <div className={styles.bio}>
            <p>I'm a Computer Engineering student based in Mumbai, Maharashtra, India, with a focus on building full-stack products and AI-powered tools. I care about shipping things that work — not just demos.</p>
            <p>I co-founded <span className={styles.highlight}>NeuroScan</span> — an AI-powered Parkinson's disease screening app we pitched at <em>Shark Tank Elite Forums 2026</em>. I also build business tools for <span className={styles.highlight}>Patil Brothers</span>, an industrial glass equipment company in Boisar.</p>
            <p>I'm drawn to the intersection of engineering and entrepreneurship — finding problems worth solving and building the solution myself.</p>
          </div>
          <div className={styles.table}>
            {FACTS.map(([key, value]) => (
              <div key={key} className={styles.row}>
                <span className={styles.key}>{key}</span>
                <span className={styles.value}>
                  {key === ""
                    ? <a href={`mailto:${INFO.email}`} className={styles.emailLink}>{value}</a>
                    : value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}