import { useInView } from "../hooks/useInView";

export function Tag({ children }) {
  return (
    <span style={{
      fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.68rem", fontWeight: 600,
      letterSpacing: "0.12em", textTransform: "uppercase", color: "#2563eb",
      background: "#1e3a5f22", border: "1px solid #2563eb44",
      padding: "0.22rem 0.7rem", borderRadius: "2px", display: "inline-block",
    }}>{children}</span>
  );
}

export function Chip({ children }) {
  return (
    <span style={{
      fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72rem", fontWeight: 500,
      color: "#71717a", background: "#18181b", border: "1px solid #27272a",
      padding: "0.2rem 0.65rem", borderRadius: "2px", display: "inline-block",
    }}>{children}</span>
  );
}

export function Divider() {
  return <div style={{ width: "100%", height: "1px", background: "#1f1f23" }} />;
}

export function SectionHead({ eyebrow, title }) {
  return (
    <div style={{ marginBottom: "3.5rem" }}>
      <p style={{
        fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72rem", fontWeight: 700,
        letterSpacing: "0.18em", textTransform: "uppercase", color: "#2563eb", marginBottom: "0.75rem",
      }}>{eyebrow}</p>
      <h2 style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: "clamp(1.9rem, 4vw, 2.8rem)", fontWeight: 700,
        color: "#fafafa", letterSpacing: "-0.03em", lineHeight: 1.1,
      }}>{title}</h2>
    </div>
  );
}

export function FadeIn({ children, delay = 0, threshold = 0.12 }) {
  const [ref, visible] = useInView(threshold);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : "translateY(24px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>{children}</div>
  );
}

export function Section({ id, children, style = {} }) {
  return (
    <section id={id} style={{
      minHeight: "100vh", padding: "7rem 2rem",
      display: "flex", alignItems: "center", ...style,
    }}>
      <div style={{ maxWidth: 920, width: "100%", margin: "0 auto" }}>
        {children}
      </div>
    </section>
  );
}