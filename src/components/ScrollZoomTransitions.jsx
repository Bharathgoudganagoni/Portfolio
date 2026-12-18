import React, { useRef, useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCROLL_ZOOM_CONFIG } from "../config/scrollZoomConfig";
import "./ScrollZoomTransitions.css";

// Register ScrollTrigger plugin once
gsap.registerPlugin(ScrollTrigger);

/**
 * ScrollZoomTransitions
 *
 * Glitch-free dual-layer architecture:
 * - Outer `.scroll-zoom-panel` remains untransformed in normal document flow,
 *   providing rock-solid trigger bounds that never shift when children scale.
 * - `.scroll-zoom-enter` handles ONLY the incoming transition (for index > 0).
 * - `.scroll-zoom-exit` handles ONLY the outgoing transition (for index < last).
 * - Uses localized transformPerspective per section so sections never get pulled
 *   toward the full-page midpoint.
 */
export default function ScrollZoomTransitions({ children, onActiveSectionChange }) {
  const containerRef = useRef(null);
  const panelRefs = useRef([]);
  const enterRefs = useRef([]);
  const exitRefs = useRef([]);

  const panelChildren = React.Children.toArray(children).filter(Boolean);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const panels = panelRefs.current.filter(Boolean);
    const numPanels = panels.length;

    if (!container || numPanels < 2) return;

    const isMobile = window.innerWidth <= SCROLL_ZOOM_CONFIG.mobileBreakpoint;
    const activeCfg = isMobile ? SCROLL_ZOOM_CONFIG.mobile : SCROLL_ZOOM_CONFIG;

    const outScale = Math.max(0.84, activeCfg.outgoing.scale);
    const outZ = Math.max(-140, activeCfg.outgoing.translateZ);
    const outOpacity = Math.max(0.42, activeCfg.outgoing.opacity);

    const inStartScale = Math.max(0.84, activeCfg.incoming.startScale);
    const inStartZ = Math.max(-140, activeCfg.incoming.startTranslateZ);
    const inStartOpacity = Math.max(0.42, activeCfg.incoming.startOpacity);

    const perspectiveValue = isMobile ? 900 : 1200;
    const scrubAmount = 0.55;

    const ctx = gsap.context(() => {
      panels.forEach((panel, i) => {
        const enterEl = enterRefs.current[i];
        const exitEl = exitRefs.current[i];

        // ── INCOMING (skip Hero at i === 0) ────────────────────────────────
        if (i > 0 && enterEl) {
          gsap.fromTo(
            enterEl,
            {
              scale: inStartScale,
              z: inStartZ,
              opacity: inStartOpacity,
              transformPerspective: perspectiveValue,
              transformOrigin: "50% 15%",
            },
            {
              scale: 1,
              z: 0,
              opacity: 1,
              transformPerspective: perspectiveValue,
              transformOrigin: "50% 15%",
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top 92%",
                end: i === numPanels - 1 ? "top 65%" : "top 32%",
                scrub: scrubAmount,
                invalidateOnRefresh: true,
                onEnter: () => {
                  if (onActiveSectionChange) onActiveSectionChange(i);
                },
                onEnterBack: () => {
                  if (onActiveSectionChange) onActiveSectionChange(i - 1);
                },
              },
            }
          );
        }

        // ── OUTGOING (skip last panel before Footer) ───────────────────────
        if (i < numPanels - 1 && exitEl) {
          gsap.fromTo(
            exitEl,
            {
              scale: 1,
              z: 0,
              opacity: 1,
              transformPerspective: perspectiveValue,
              transformOrigin: "50% 85%",
            },
            {
              scale: outScale,
              z: outZ,
              opacity: outOpacity,
              transformPerspective: perspectiveValue,
              transformOrigin: "50% 85%",
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: panel,
                start: "bottom 68%",
                end: "bottom 5%",
                scrub: scrubAmount,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    }, container);

    // Refresh ScrollTrigger once fonts/images finish settling
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [panelChildren.length, onActiveSectionChange]);

  // Expose global navigation helper for SideNav / Hero CTA
  useEffect(() => {
    window.__portfolioScrollToSection = (index) => {
      const panels = panelRefs.current.filter(Boolean);
      if (index < 0 || index >= panels.length) return;
      const panel = panels[index];
      if (panel) {
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    return () => {
      delete window.__portfolioScrollToSection;
    };
  }, [panelChildren.length]);

  return (
    <div className="scroll-zoom-stage" ref={containerRef}>
      {panelChildren.map((child, index) => (
        <div
          key={index}
          className={`scroll-zoom-panel panel-index-${index}`}
          ref={(el) => (panelRefs.current[index] = el)}
        >
          <div
            className="scroll-zoom-enter"
            ref={(el) => (enterRefs.current[index] = el)}
          >
            <div
              className="scroll-zoom-exit"
              ref={(el) => (exitRefs.current[index] = el)}
            >
              {child}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
