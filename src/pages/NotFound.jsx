import { useEffect, useState } from "react";

const STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 2 + 1,
  delay: Math.random() * 4,
  duration: Math.random() * 3 + 2,
}));

export default function NotFound() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={styles.root}>
      {/* Star field */}
      <div style={styles.stars} aria-hidden="true">
        {STARS.map((s) => (
          <span
            key={s.id}
            style={{
              ...styles.star,
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <main
        style={{
          ...styles.content,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(16px)",
        }}
      >
        <div style={styles.codeRow}>
          <span style={styles.codeLabel}>404</span>
        </div>

        <h1 style={styles.heading}>You're somewhere off the map.</h1>

        <p style={styles.body}>
          This page doesn't exist — or it did and it's gone. Either way,
          there's nothing here to find.
        </p>

        <a href="/" style={styles.link}>
          Take me home
        </a>
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=DM+Serif+Display:ital@0;1&display=swap');

        @keyframes twinkle {
          0%, 100% { opacity: 0.15; }
          50%       { opacity: 0.9; }
        }

        @keyframes drift {
          0%   { transform: translate(0, 0); }
          33%  { transform: translate(4px, -6px); }
          66%  { transform: translate(-3px, 3px); }
          100% { transform: translate(0, 0); }
        }

        @media (prefers-reduced-motion: reduce) {
          [data-animate] { animation: none !important; transition: none !important; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  root: {
    position: "relative",
    minHeight: "100vh",
    background: "#0a0c12",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    fontFamily: "'Inter', system-ui, sans-serif",
    padding: "2rem",
    boxSizing: "border-box",
  },
  stars: {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
  },
  star: {
    position: "absolute",
    borderRadius: "50%",
    background: "#fff",
    animation: "twinkle var(--dur, 3s) ease-in-out infinite",
  },
  content: {
    position: "relative",
    zIndex: 1,
    maxWidth: 520,
    textAlign: "center",
    transition: "opacity 0.6s ease, transform 0.6s ease",
  },
  codeRow: {
    marginBottom: "1.25rem",
  },
  codeLabel: {
    fontFamily: "'DM Serif Display', Georgia, serif",
    fontSize: "clamp(5rem, 18vw, 9rem)",
    fontStyle: "italic",
    lineHeight: 1,
    background: "linear-gradient(135deg, #6b7fff 0%, #a78bfa 60%, #f0abfc 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    display: "inline-block",
    animation: "drift 8s ease-in-out infinite",
    userSelect: "none",
  },
  heading: {
    margin: "0 0 1rem",
    fontFamily: "'DM Serif Display', Georgia, serif",
    fontSize: "clamp(1.4rem, 4vw, 2rem)",
    fontWeight: 400,
    color: "#e8e9f0",
    lineHeight: 1.25,
    letterSpacing: "-0.01em",
  },
  body: {
    margin: "0 0 2rem",
    fontSize: "1rem",
    lineHeight: 1.7,
    color: "#7e8099",
    fontWeight: 400,
  },
  link: {
    display: "inline-block",
    padding: "0.65rem 1.5rem",
    borderRadius: "100px",
    background: "linear-gradient(135deg, #6b7fff, #a78bfa)",
    color: "#fff",
    fontSize: "0.9rem",
    fontWeight: 500,
    textDecoration: "none",
    letterSpacing: "0.01em",
    transition: "opacity 0.2s ease, transform 0.2s ease",
    outline: "2px solid transparent",
    outlineOffset: "3px",
  },
};