import { PROJECTS } from "../data";
import { Section, SectionHead, FadeIn, Tag, Chip } from "./UI";
import styles from "./Projects.module.css";

function FeaturedCard({ project }) {
  return (
    <div className={styles.featured}>
      <div className={styles.featuredBody}>
        <div className={styles.tagRow}><Tag>{project.tag}</Tag></div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.desc}</p>
        <div className={styles.chips}>{project.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
      </div>
      <div className={styles.featuredLinks}>
        <a className={styles.linkPrimary} href={project.live} target="_blank" rel="noreferrer">Live ↗</a>
        <a className={styles.linkSecondary} href={project.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </div>
  );
}

function SmallCard({ project }) {
  return (
    <div className={styles.small}>
      <div className={styles.tagRow}><Tag>{project.tag}</Tag></div>
      <h3 className={styles.titleSm}>{project.title}</h3>
      <p className={styles.descSm}>{project.desc}</p>
      <div className={styles.chips}>{project.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
      <div className={styles.smallLinks}>
        <a className={styles.linkPrimary} href={project.live} target="_blank" rel="noreferrer">Live ↗</a>
        <a className={styles.linkSecondary} href={project.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </div>
  );
}

export default function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest     = PROJECTS.filter((p) => !p.featured);
  return (
    <Section id="projects" style={{ background: "#0c0c0f" }}>
      <FadeIn>
        <SectionHead eyebrow="Selected work" title="Projects" />
        <div className={styles.featuredList}>
          {featured.map((p) => <FeaturedCard key={p.title} project={p} />)}
        </div>
        <div className={styles.smallGrid}>
          {rest.map((p) => <SmallCard key={p.title} project={p} />)}
        </div>
      </FadeIn>
    </Section>
  );
}