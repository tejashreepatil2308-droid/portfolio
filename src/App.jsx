import { useState, useEffect } from "react";
import Navbar        from "./components/Navbar";
import SectionDots   from "./components/SectionDots";
import Hero          from "./components/Hero";
import About         from "./components/About";
import Skills        from "./components/Skills";
import Projects      from "./components/Projects";
import Contact       from "./components/Contact";
import Footer        from "./components/Footer";
import { Divider }   from "./components/UI";
import { useActiveSection } from "./hooks/useActiveSection";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{ background: "#09090b", color: "#a1a1aa", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar scrolled={scrolled} />
      <SectionDots active={active} />
      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Skills />
        <Divider />
        <Projects />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}