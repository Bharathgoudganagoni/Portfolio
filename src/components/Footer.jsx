import React from "react";
import { FaEnvelope, FaLinkedin, FaInstagram } from "react-icons/fa";
import { SiThreads } from "react-icons/si";
import FooterNameParticles from "./FooterNameParticles";

const footerLinks = [
  { id: "home", idx: 0, label: "Home" },
  { id: "about", idx: 1, label: "About" },
  { id: "experience", idx: 2, label: "Experience" },
  { id: "skills", idx: 3, label: "Skills" },
  { id: "projects", idx: 4, label: "Projects" },
  { id: "contact", idx: 5, label: "Contact" },
];

export default function Footer() {
  const scrollToSection = (id, idx) => {
    if (window.__portfolioScrollToSection) {
      window.__portfolioScrollToSection(idx);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="footer-container">
      {/* Interactive Grainy Particle Name Directly Above Footer Details */}
      <FooterNameParticles />

      <div className="footer-inner">
        <div className="footer-left">
          <div className="footer-brand-row">
            <span className="footer-brand">Ganagoni Bharath Goud</span>
            <span className="footer-status-pill">
              <span className="footer-status-dot" />
              Available
            </span>
          </div>
          <p className="footer-tagline">MERN Full Stack Developer &amp; UI/UX Designer</p>
        </div>

        <div className="footer-center">
          <nav className="footer-nav-links" aria-label="Footer navigation">
            {footerLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                className="footer-nav-btn"
                onClick={() => scrollToSection(item.id, item.idx)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <span className="footer-copyright">
            © {new Date().getFullYear()} Ganagoni Bharath Goud. All rights reserved.
          </span>
        </div>

        <div className="footer-right">
          <a
            href="mailto:bharathgoudganagoni123@gmail.com"
            aria-label="Email"
            className="footer-social-link"
          >
            <FaEnvelope />
          </a>
          <a
            href="https://www.linkedin.com/in/ganagoni-bharath-goud"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="footer-social-link"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.instagram.com/bharathgoudganagoni/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="footer-social-link"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.threads.com/@ganagoni_bharath_goud"
            target="_blank"
            rel="noreferrer"
            aria-label="Threads"
            className="footer-social-link"
          >
            <SiThreads />
          </a>
        </div>
      </div>
    </footer>
  );
}
