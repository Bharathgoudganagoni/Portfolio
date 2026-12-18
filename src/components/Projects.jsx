import React, { useState, useRef, useEffect } from "react";
import { FaExternalLinkAlt, FaTimes, FaRocket, FaLock, FaGithub, FaArrowRight } from "react-icons/fa";

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

const projects = [
  {
    id: "sportassist",
    title: "SportAssist AI — Multi-Store Support Platform",
    category: "Enterprise AI & RAG SaaS",
    desc: "Multi-store AI customer support SaaS with Head Office & Store portals, isolated pgvector RAG knowledge bases, and live bilingual customer chat.",
    longDesc:
      "Engineered a full-stack multi-tenant AI customer support platform inspired by sports retail operations. Features store-isolated JWT authentication with refresh rotation and PostgreSQL Row Level Security (RLS), a Head Office portal (/hq) for cross-store analytics and global knowledge management, a Store Manager portal (/store) supporting PDF/CSV knowledge ingestion, lessons, and pending-question email escalation via Resend/SMTP, plus a live public customer chat (/chat/:slug) supporting English and Hindi with Google Gemini RAG, timezone-aware opening hours, order-number capture, and medical safety guards.",
    tech: ["React 19", "TypeScript", "Node.js", "PostgreSQL", "pgvector", "Prisma", "Gemini AI"],
    link: "https://sportassist-frontend.vercel.app/chat/decathlon-hyderabad",
    linkLabel: "Live Customer Chat",
    extraLinks: [
      {
        label: "Admin / Store Portal",
        url: "https://sportassist-frontend.vercel.app",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/Bharathgoudganagoni/decathlon-ai-assistant",
        icon: "github",
      },
    ],
    thumbnail: assetUrl("images/sportassist.png"),
    status: "Production Live",
  },
  {
    id: "uiuxcritic",
    title: "AI UI/UX Critic & Redesign Studio",
    category: "AI Design & Code Generation",
    desc: "Full-stack AI UI/UX analyzer auditing screenshots and live sites across WCAG, layout, contrast, and hierarchy with Before/After Redesign Studio & React code export.",
    longDesc:
      "Built a modular full-stack AI UI/UX analysis and redesign platform combining a React 19 + Framer Motion studio frontend, Node.js/Express orchestration backend with Prisma & PostgreSQL, and a Python FastAPI AI microservice (Ollama LLaVA / LLaMA 3 + Gemini fallback). Evaluates screenshots or live URLs across Layout, Typography, Color & Contrast, Visual Hierarchy, and WCAG Accessibility, features an interactive Before/After split-screen Redesign Studio slider, and exports production-ready React + CSS code.",
    tech: ["React 19", "Node.js", "Python FastAPI", "PostgreSQL", "Prisma", "Ollama / Gemini"],
    link: "https://uiux-analyzer.vercel.app/",
    linkLabel: "Launch Live App",
    extraLinks: [
      {
        label: "GitHub Repository",
        url: "https://github.com/Bharathgoudganagoni/UIUX-Analyzer",
        icon: "github",
      },
    ],
    thumbnail: assetUrl("images/uiux-critic.png"),
    status: "Production Live",
  },

  {
    id: "keezenix",
    title: "Keezenix Corporate Website",
    category: "Commercial Platform & Branding",
    desc: "The official high-fidelity corporate platform for Keezenix, built to showcase tech services and enterprise solutions.",
    longDesc:
      "Designed and engineered the complete brand interface and official corporate platform for Keezenix Global LLP. Built with React, TypeScript, and modern styling architectures, the website features glassmorphic interface cards, fast page transitions, responsive layouts, interactive service components, and customized branding assets. Optimized for high speed, search engines, and touch displays.",
    tech: ["React", "TypeScript", "CSS3", "HSL Palette", "Responsive Design"],
    link: "https://www.keezenix.com",
    linkLabel: "Launch Live Site",
    thumbnail: assetUrl("images/keezenix.png"),
    status: "Production Live",
  },
  {
    id: "nnclicks",
    title: "NN-Clicks Client Website",
    category: "Client Platform",
    desc: "A professional client website built for NN-Clicks, delivering a polished brand experience with modern web technologies.",
    longDesc:
      "Developed a complete client-facing website for NN-Clicks featuring a sleek, modern design with smooth animations, responsive layouts, and optimized performance. Built with attention to conversion-focused design principles, the site showcases the client's services with interactive components and professional UI patterns.",
    tech: ["React", "Vercel", "CSS3", "Responsive Design"],
    link: "https://nn-clicks.vercel.app",
    linkLabel: "Launch Live Site",
    thumbnail: assetUrl("images/nnclicks.png"),
    status: "Production Live",
  },
  {
    id: "gesture",
    title: "Gesture Control System",
    category: "Computer Vision & AI",
    desc: "A real-time gesture recognition system that controls computer actions using hand signs.",
    longDesc:
      "A highly intelligent computer-vision desktop gesture utility. Utilizes OpenCV to capture raw webcam feeds, Google MediaPipe to map 21 distinct 3D hand coordinates in real-time, and a customized TensorFlow model to recognize hand gestures. Translates real-time signs into OS-level commands, enabling users to adjust volume, trigger desktop windows, or toggle media playback.",
    tech: ["Python", "OpenCV", "MediaPipe", "TensorFlow", "JavaScript"],
    link: "https://drive.google.com/file/d/1IMNEuqDxAF_q8LeBsghonXDGG8qhY9L_/view",
    linkLabel: "Watch Live Demo",
    thumbnail: assetUrl("images/gesture-control.jpg"),
    status: "Demo Available",
  },
  {
    id: "netflix",
    title: "Netflix Clone",
    category: "Full Stack Streaming App",
    desc: "Full stack movie streaming clone with authentication and OTP verification.",
    longDesc:
      "A high-performance full-stack web cloning project of Netflix. Built with a scalable MERN (MongoDB, Express, React, Node.js) structure, pulling real-time movie and series data feeds from the TMDB API. Includes robust security implementations such as jsonwebtoken (JWT) cookie credentials, secure user registrations, and one-time password (OTP) email validation flows.",
    tech: ["React", "Node.js", "Express", "MongoDB", "TMDB API", "JWT Auth"],
    link: "https://mern-movie-app-n.onrender.com/",
    linkLabel: "Launch Live App",
    thumbnail: assetUrl("images/netflix-clone.jpg"),
    status: "Live Application",
  },
  {
    id: "calculator",
    title: "Voice-Enabled Calculator",
    category: "Interactive Web App",
    desc: "Voice-enabled JavaScript calculator with theme toggle and animated UI.",
    longDesc:
      "A digital calculator featuring customizable visual themes, smooth click soundscapes, and advanced voice arithmetic support. Integrates Web Speech Recognition API to parse spoken speech calculations and output audio answers seamlessly.",
    tech: ["JavaScript", "Web Speech API", "CSS Grid", "Voice Recognition"],
    link: "https://bharathgoudganagoni.github.io/calculator-project/",
    linkLabel: "Launch Live App",
    thumbnail: assetUrl("images/calculator.png"),
    status: "Live App",
  },
  {
    id: "whatsapp",
    title: "WhatsApp Emergency Alert System",
    category: "Full Stack Incident System",
    desc: "Emergency alert system using React frontend and Node.js backend.",
    longDesc:
      "A secure incident dashboard designed to dispatch automated emergency notification broadcasts to priority target groups. Connects a React console with a Node/Express backend that maps incidents, triggers WhatsApp business API calls, and runs SMS fallbacks if connections fail.",
    tech: ["React", "Node.js", "Express", "Twilio API", "Webhooks"],
    link: "",
    thumbnail: assetUrl("images/whatsapp-alert.jpg"),
    status: "Under Active Staging",
  },
];

function ProjectCard({ project, index, onClick }) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const isFeatured = index === 0;
  const isWide = index >= 1 && index <= 4;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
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

    const maxTiltX = isFeatured ? 4.5 : 7.5;
    const maxTiltY = isFeatured ? 5.5 : 9;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      el.style.setProperty("--rx", `${(-py * maxTiltX).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(px * maxTiltY).toFixed(2)}deg`);
      el.style.setProperty("--tx", `${(-px * 10).toFixed(1)}px`);
      el.style.setProperty("--ty", `${(-py * 8).toFixed(1)}px`);
      el.style.setProperty("--spot", "1");
    });
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
    el.style.setProperty("--spot", "0");
  };

  const thumbnailContent = (
    <>
      <img
        src={project.thumbnail}
        alt={`${project.title} preview`}
        className="project-thumbnail-img"
        loading="lazy"
      />
      <div className="project-thumbnail-scrim" />
      <div className="project-thumb-corner-index">0{index + 1}</div>
      <div className="project-thumb-overlay-badge">
        <span className="project-thumb-cta-pill">
          {project.link ? (
            <>
              <span>{project.linkLabel || "Open Live Link"}</span>
              <FaExternalLinkAlt />
            </>
          ) : (
            <span>View Project Preview</span>
          )}
        </span>
      </div>
    </>
  );

  return (
    <article
      ref={cardRef}
      className={`project-card-3d ${isFeatured ? "project-card--featured" : ""} ${
        isWide ? "project-card--wide" : ""
      } ${visible ? "card-revealed" : ""}`}
      style={{ transitionDelay: `${index * 0.06}s` }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Interactive Cursor Spotlight Glow Layer */}
      <div className="project-cursor-spotlight" aria-hidden="true" />
      <div className="project-border-glow" aria-hidden="true" />

      {/* Clickable Live Preview Thumbnail */}
      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-thumbnail-wrap"
          onClick={(e) => e.stopPropagation()}
          aria-label={`Open ${project.title} live site`}
          title={`Open ${project.title}`}
        >
          {thumbnailContent}
        </a>
      ) : (
        <div className="project-thumbnail-wrap" title={`Preview ${project.title}`}>
          {thumbnailContent}
        </div>
      )}

      <div className="project-card-content">
        <div>
          <div className="card-top-bar">
            <span className="project-category-tag">
              {isFeatured ? `FEATURED • ${project.category}` : project.category}
            </span>
            {project.link ? (
              <span className="status-indicator live">
                <span className="pulse-green"></span> Live
              </span>
            ) : (
              <span className="status-indicator private">
                <FaLock className="lock-icon" /> Staging
              </span>
            )}
          </div>

          <div className="project-card-body">
            <h3 className="project-card-title">{project.title}</h3>
            <p className="project-card-desc">{project.desc}</p>
          </div>

          <div className="project-card-tech">
            {project.tech.map((t, idx) => (
              <span key={idx} className="project-tech-pill">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="project-card-footer">
          <button
            type="button"
            className="view-details-btn"
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
          >
            <span>Explore Architecture</span>
            <FaArrowRight className="btn-icon" />
          </button>

          {project.link && (
            <div className="project-card-quick-links">
              {project.extraLinks?.map((extra, idx) =>
                extra.icon === "github" ? (
                  <a
                    key={idx}
                    href={extra.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-icon-link-pill"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.title} GitHub`}
                    title={extra.label}
                  >
                    <FaGithub />
                  </a>
                ) : null
              )}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-live-link-pill"
                onClick={(e) => e.stopPropagation()}
              >
                {project.linkIcon === "github" ? <FaGithub /> : null}
                <span>
                  {isFeatured
                    ? "Open Live Chat"
                    : project.linkIcon === "github"
                    ? "GitHub"
                    : "Live"}
                </span>
                <FaExternalLinkAlt />
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section className="projects-container" id="projects" aria-labelledby="projects-heading">
      <div className="section-header">
        <span className="section-subtitle">PORTFOLIO SHOWCASE</span>
        <h2 id="projects-heading" className="section-title">Projects</h2>
        <p className="section-desc">
          Interactive 3D showcase of enterprise AI SaaS platforms, commercial websites, computer vision systems, and full-stack applications.
        </p>
      </div>

      <div className="projects-grid-3d">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onClick={() => setActiveProject(project)}
          />
        ))}
      </div>

      {/* Detailed Project View Modal */}
      {activeProject && (
        <div className="modal-backdrop" onClick={() => setActiveProject(null)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-icon"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
            >
              <FaTimes />
            </button>

            <div className="modal-header">
              <span className="modal-tag">{activeProject.category}</span>
              <h3 className="modal-title">{activeProject.title}</h3>
            </div>

            <div className="modal-body">
              {activeProject.thumbnail &&
                (activeProject.link ? (
                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-thumbnail-preview"
                  >
                    <img
                      src={activeProject.thumbnail}
                      alt={`${activeProject.title} preview`}
                    />
                    <span className="modal-thumbnail-caption">
                      <span>{activeProject.linkLabel || "Open Live Link"}</span>
                      <FaExternalLinkAlt />
                    </span>
                  </a>
                ) : (
                  <div className="modal-thumbnail-preview">
                    <img
                      src={activeProject.thumbnail}
                      alt={`${activeProject.title} preview`}
                    />
                  </div>
                ))}

              <div className="modal-section">
                <h4>Project Overview</h4>
                <p>{activeProject.longDesc}</p>
              </div>

              <div className="modal-section">
                <h4>Technology Stack</h4>
                <div className="modal-tech-list">
                  {activeProject.tech.map((t, idx) => (
                    <span key={idx} className="modal-tech-pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-meta-grid">
                <div className="meta-box">
                  <span className="meta-label">Deployment Status</span>
                  <span className="meta-value">{activeProject.status}</span>
                </div>
                <div className="meta-box">
                  <span className="meta-label">Engineering Focus</span>
                  <span className="meta-value">{activeProject.category}</span>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              {activeProject.link ? (
                <div className="modal-links-group">
                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-launch-btn"
                  >
                    <FaRocket /> {activeProject.linkLabel || "Launch Project"}
                  </a>
                  {activeProject.extraLinks?.map((extra, idx) => (
                    <a
                      key={idx}
                      href={extra.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-secondary-btn"
                    >
                      {extra.icon === "github" ? <FaGithub /> : <FaExternalLinkAlt />}
                      <span>{extra.label}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="modal-staging-notice">
                  <FaLock /> Codebase is under active staging. Access provided upon request.
                </div>
              )}
              <button
                className="modal-close-btn"
                onClick={() => setActiveProject(null)}
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
