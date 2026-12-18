import React, { useEffect, useRef } from "react";
import "./FooterNameParticles.css";

const DISPLAY_TEXT = "BHARATH GOUD";

export default function FooterNameParticles() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = reducedMotionQuery.matches;

    const isTouchDevice =
      window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
      navigator.maxTouchPoints > 0;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let fontSize = 100;
    let interactionRadius = 68;

    let textParticles = [];

    const pointer = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      vx: 0,
      vy: 0,
      isInside: false,
    };

    let rafId = null;
    let isVisible = true;

    /**
     * Draw uppercase text with consistent letter tracking across browsers.
     */
    const drawTrackedText = (targetCtx, text, centerX, centerY, size, tracking) => {
      targetCtx.font = `800 ${size}px 'Space Grotesk', 'Outfit', 'Inter', system-ui, sans-serif`;
      targetCtx.textBaseline = "middle";
      targetCtx.textAlign = "left";

      const chars = text.split("");
      const charWidths = chars.map((ch) => targetCtx.measureText(ch).width);
      const totalWidth =
        charWidths.reduce((sum, w) => sum + w, 0) + tracking * Math.max(0, chars.length - 1);

      let cursorX = centerX - totalWidth / 2;
      for (let i = 0; i < chars.length; i++) {
        targetCtx.fillText(chars[i], cursorX, centerY);
        cursorX += charWidths[i] + tracking;
      }

      return totalWidth;
    };

    /**
     * Sample BHARATH GOUD typography into textured, grainy light-grey dots.
     */
    const buildTextParticles = () => {
      if (width <= 0 || height <= 0) return;

      const offscreen = document.createElement("canvas");
      offscreen.width = Math.max(1, Math.floor(width));
      offscreen.height = Math.max(1, Math.floor(height));
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const refSize = 100;
      const refTracking = refSize * 0.045;
      offCtx.font = `800 ${refSize}px 'Space Grotesk', 'Outfit', 'Inter', system-ui, sans-serif`;
      const chars = DISPLAY_TEXT.split("");
      const refWidth =
        chars.reduce((sum, ch) => sum + offCtx.measureText(ch).width, 0) +
        refTracking * (chars.length - 1);

      const targetMaxWidth = width < 640 ? width * 0.96 : width * 0.96;
      const maxByHeight = Math.floor(height * 0.78);
      fontSize = Math.max(
        26,
        Math.min(148, maxByHeight, Math.floor((refSize * targetMaxWidth) / refWidth))
      );
      const tracking = fontSize * 0.045;
      interactionRadius = Math.max(42, Math.min(82, fontSize * 0.62));

      offCtx.clearRect(0, 0, offscreen.width, offscreen.height);
      offCtx.fillStyle = "#ffffff";
      drawTrackedText(
        offCtx,
        DISPLAY_TEXT,
        offscreen.width / 2,
        offscreen.height / 2,
        fontSize,
        tracking
      );

      const imgData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height).data;

      const step = 2;
      const keepProbability = width < 560 ? 0.78 : width < 960 ? 0.66 : 0.56;
      const maxParticles = width < 560 ? 2400 : 4800;

      const sampled = [];

      for (let y = 0; y < offscreen.height; y += step) {
        for (let x = 0; x < offscreen.width; x += step) {
          const alpha = imgData[(y * offscreen.width + x) * 4 + 3];
          if (alpha > 110 && Math.random() <= keepProbability) {
            const jitterX = (Math.random() - 0.5) * 1.65;
            const jitterY = (Math.random() - 0.5) * 1.65;
            const px = x + jitterX;
            const py = y + jitterY;
            const alphaNorm = alpha / 255;

            sampled.push({
              originX: px,
              originY: py,
              x: px,
              y: py,
              vx: 0,
              vy: 0,
              size: 0.8 + Math.random() * 0.8,
              grey: 150 + Math.floor(Math.random() * 75),
              baseAlpha: (0.45 + Math.random() * 0.5) * alphaNorm,
              // Per-particle extraction vector so each dot separates differently
              angleOffset: (Math.random() - 0.5) * 2.4,
              extractBoost: 0.65 + Math.random() * 1.15,
              heat: 0,
              warmShift: Math.floor(Math.random() * 75),
            });
          }
        }
      }

      if (sampled.length > maxParticles) {
        const stride = sampled.length / maxParticles;
        const reduced = [];
        for (let i = 0; i < maxParticles; i++) {
          reduced.push(sampled[Math.floor(i * stride)]);
        }
        textParticles = reduced;
      } else {
        textParticles = sampled;
      }
    };

    /**
     * Resize canvas cleanly with capped devicePixelRatio.
     */
    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const nextWidth = Math.max(1, rect.width);
      const nextHeight = Math.max(1, rect.height);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      if (
        Math.abs(nextWidth - width) < 1 &&
        Math.abs(nextHeight - height) < 1 &&
        nextDpr === dpr
      ) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildTextParticles();

      if (prefersReducedMotion) {
        renderStaticFrame();
      }
    };

    const renderStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < textParticles.length; i++) {
        const p = textParticles[i];
        ctx.fillStyle = `rgba(${p.grey}, ${p.grey}, ${p.grey}, ${p.baseAlpha})`;
        ctx.fillRect(p.originX, p.originY, p.size, p.size);
      }
    };

    /**
     * Main animation loop: transparent canvas + text dot extraction on cursor hover.
     */
    const animate = () => {
      if (!isVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const radiusSq = interactionRadius * interactionRadius;
      const spring = 0.068;
      const damping = 0.84;

      pointer.vx *= 0.8;
      pointer.vy *= 0.8;

      let needsUpdate = false;

      for (let i = 0; i < textParticles.length; i++) {
        const p = textParticles[i];

        if (pointer.isInside) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq) || 0.001;
            const force = 1 - dist / interactionRadius;
            const baseAngle = Math.atan2(dy, dx) + p.angleOffset * force;
            const push = force * 5.2 * p.extractBoost;

            p.vx += Math.cos(baseAngle) * push + pointer.vx * force * 0.28;
            p.vy += Math.sin(baseAngle) * push + pointer.vy * force * 0.28;
            p.heat = Math.min(1, p.heat + force * 0.48);
          }
        }

        const homeDx = p.originX - p.x;
        const homeDy = p.originY - p.y;

        if (
          Math.abs(homeDx) > 0.02 ||
          Math.abs(homeDy) > 0.02 ||
          Math.abs(p.vx) > 0.02 ||
          Math.abs(p.vy) > 0.02
        ) {
          p.vx = (p.vx + homeDx * spring) * damping;
          p.vy = (p.vy + homeDy * spring) * damping;
          p.x += p.vx;
          p.y += p.vy;
          needsUpdate = true;
        } else {
          p.x = p.originX;
          p.y = p.originY;
          p.vx = 0;
          p.vy = 0;
        }

        if (p.heat > 0.005) {
          p.heat *= 0.91;
          needsUpdate = true;
        } else {
          p.heat = 0;
        }

        if (p.heat > 0.02) {
          const h = p.heat;
          const r = Math.round(p.grey + (255 - p.grey) * h);
          const g = Math.round(p.grey + (78 + p.warmShift - p.grey) * h);
          const b = Math.round(p.grey * (1 - h * 0.9));
          const alpha = Math.min(1, p.baseAlpha + h * 0.35);

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        } else {
          ctx.fillStyle = `rgba(${p.grey}, ${p.grey}, ${p.grey}, ${p.baseAlpha})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }

      if (pointer.isInside || needsUpdate) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible && !prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const updatePointerPosition = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      if (pointer.prevX > -5000) {
        pointer.vx = x - pointer.prevX;
        pointer.vy = y - pointer.prevY;
      }
      pointer.prevX = x;
      pointer.prevY = y;
      pointer.x = x;
      pointer.y = y;
      pointer.isInside = true;

      startLoop();
    };

    const handleMouseMove = (e) => {
      if (prefersReducedMotion) return;
      updatePointerPosition(e.clientX, e.clientY);
    };

    const handleMouseLeave = () => {
      pointer.isInside = false;
      pointer.prevX = -9999;
      pointer.prevY = -9999;
      startLoop();
    };

    const handleTouchStart = (e) => {
      if (prefersReducedMotion || !isTouchDevice) return;
      if (e.touches && e.touches[0]) {
        updatePointerPosition(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchMove = (e) => {
      if (prefersReducedMotion || !isTouchDevice) return;
      if (e.touches && e.touches[0]) {
        updatePointerPosition(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchEnd = () => {
      handleMouseLeave();
    };

    canvas.addEventListener("mousemove", handleMouseMove, { passive: true });
    canvas.addEventListener("mouseleave", handleMouseLeave);
    canvas.addEventListener("touchstart", handleTouchStart, { passive: true });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: true });
    canvas.addEventListener("touchend", handleTouchEnd, { passive: true });
    canvas.addEventListener("touchcancel", handleTouchEnd, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      startLoop();
    });
    resizeObserver.observe(stage);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !prefersReducedMotion) {
            startLoop();
          } else {
            stopLoop();
          }
        });
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(stage);

    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!active) return;
        buildTextParticles();
        if (prefersReducedMotion) {
          renderStaticFrame();
        } else {
          startLoop();
        }
      });
    }

    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopLoop();
        renderStaticFrame();
      } else {
        startLoop();
      }
    };

    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", handleMotionChange);
    }

    resize();
    if (!prefersReducedMotion) {
      startLoop();
    }

    return () => {
      active = false;
      stopLoop();
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleTouchEnd);
      canvas.removeEventListener("touchcancel", handleTouchEnd);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (reducedMotionQuery.removeEventListener) {
        reducedMotionQuery.removeEventListener("change", handleMotionChange);
      }
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="footer-particles-stage"
      aria-label="BHARATH GOUD interactive particle display"
    >
      <h2 className="footer-particles-sr-only">{DISPLAY_TEXT}</h2>
      <canvas ref={canvasRef} className="footer-particles-canvas" />
    </div>
  );
}
