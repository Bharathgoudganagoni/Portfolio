import React, { useEffect, useRef } from "react";

const chapters = [
  {
    number: "01",
    label: "01 / WHO I AM",
    headline: "A passionate engineer with a dual focus on code and human-centered design.",
    body: "I am Ganagoni Bharath Goud, a Computer Science student and Full Stack Developer. My approach combines technical rigor with aesthetic precision — turning complex software challenges into elegant, high-performance web solutions.",
  },
  {
    number: "02",
    label: "02 / TECHNICAL FOUNDATION",
    headline: "Mastering the end-to-end web technology ecosystem.",
    body: "I build modern applications using React, Angular, TypeScript, Node.js, Express, and MongoDB. From crafting modular frontend architectures to engineering robust backend APIs — I cover the full application lifecycle with precision.",
  },
  {
    number: "03",
    label: "03 / INDUSTRY EXPERIENCE",
    headline: "Delivering production systems and enterprise-grade solutions.",
    body: "At Keezenix Global LLP, I engineered the official corporate website (www.keezenix.com) from wireframes to live deployment. At Edunet Foundation's NxtGen 3.0, I built a full MERN Spotify Clone with JWT authentication and real-time streaming.",
  },
  {
    number: "04",
    label: "04 / DESIGN & CREATIVITY",
    headline: "Designing interfaces that captivate and convert.",
    body: "Beyond code, I dive into UX research, wireframing, and digital branding in Figma and Canva. I believe every software product should be visually compelling, responsive across all devices, and deeply intuitive.",
  },
  {
    number: "05",
    label: "05 / VISION & GOALS",
    headline: "Driven by continuous learning and breakthrough innovation.",
    body: "With exposure to Python computer vision systems, automation testing (Cypress), and full SDLC workflows, I thrive on new technological frontiers. My goal is to engineer impactful, scalable systems within forward-thinking teams.",
  },
];

function AboutChapterCard({ chapter, index }) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const side = index % 2 === 0 ? "left" : "right";

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("chapter-revealed");
          observer.unobserve(el);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      el.style.setProperty("--rx", `${(-py * 7).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(px * 9).toFixed(2)}deg`);
      el.style.setProperty("--spot", "1");
    });
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--spot", "0");
  };

  return (
    <div className={`about-stage-row about-stage-row--${side}`}>
      <div className="about-stage-node" aria-hidden="true">
        <span>{chapter.number}</span>
      </div>

      <article
        ref={cardRef}
        className={`about-3d-card about-3d-card--${side}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="about-card-spotlight" aria-hidden="true" />
        <div className="about-card-top">
          <span className="about-label-text">{chapter.label}</span>
          <span className="about-chapter-watermark">{chapter.number}</span>
        </div>
        <h3 className="about-headline-text">{chapter.headline}</h3>
        <p className="about-body-text">{chapter.body}</p>
      </article>
    </div>
  );
}

export default function About() {
  return (
    <section className="about-container" id="about" aria-labelledby="about-heading">
      <div className="section-header">
        <span className="section-subtitle">BACKGROUND &amp; IDENTITY</span>
        <h2 id="about-heading" className="section-title">About Me</h2>
        <p className="section-desc">
          Engineering full-stack systems where scalable architecture meets intuitive, human-centered design.
        </p>
      </div>

      <div className="about-3d-timeline">
        <div className="about-center-spine" aria-hidden="true" />
        {chapters.map((chapter, index) => (
          <AboutChapterCard key={chapter.number} chapter={chapter} index={index} />
        ))}
      </div>
    </section>
  );
}
