import { useState, useEffect } from "react";
import { STATS, INFO } from "../data";
import { FadeIn } from "./UI";
import styles from "./Hero.module.css";
import profileImg from "../assets/tejashree.jpg";

function useTypewriter(text, speed = 55, startDelay = 600) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i += 1;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) clearInterval(interval);
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [text, speed, startDelay]);
  return displayed;
}

export default function Hero() {
  const typed = useTypewriter("Building products that solve real problems.");
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.inner}>
        <FadeIn threshold={0.05}>
          <div className={styles.pill}>
            <span className={styles.greenDot} />
            Available for internships &amp; collaborations
          </div>

          <h1 className={styles.name}>
            {INFO.name}<span className={styles.accent}>.</span>
          </h1>

          <p className={styles.role}>
            Full-Stack Developer &amp; CS Engineer —{" "}
            <span className={styles.typed}>
              {typed}<span className={styles.cursor}>|</span>
            </span>
          </p>

          <p className={styles.intro}>
            Second-year Computer Engineering student in Maharashtra, India.
            Co-founder of <strong className={styles.strong}>NeuroScan</strong> —
            AI-powered Parkinson's screening. I ship products people actually use.
          </p>

          <div className={styles.actions}>
            <button className={styles.btnPrimary} onClick={() => scrollTo("projects")}>
              View Projects
            </button>
            <a className={styles.btnOutline} href={INFO.cv} download>
              Download CV ↓
            </a>
          </div>

          <div className={styles.stats}>
            {STATS.map((s, i) => (
              <div key={i} className={styles.stat}
                style={{ borderRight: i < STATS.length - 1 ? "1px solid #1f1f23" : "none" }}>
                <p className={styles.statValue}>{s.value}</p>
                <p className={styles.statLabel}>{s.label}</p>
              </div>
            ))}
          </div>

          
        </FadeIn>
      </div>
      <div className={styles.glow} aria-hidden="true" />
    </section>

    
  );
}