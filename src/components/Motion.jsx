import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "../motion.css";

// Site-wide motion: scroll reveal, 3D card tilt and header parallax.
// Everything is switched off for people who prefer reduced motion,
// and tilt/parallax are mouse-only (never on touch screens).
const REVEAL =
  ".section-head, .pcard, .tile, .svc-card, .blog-card, .mgmt-card, .process__row, .value-row, .partner, .statement, .cta-banner, .split__text, .faq-item, .org__ceo, .org__support-title, .track-chip, .contact-info__item, .newsletter";
const TILT = ".pcard--link, .tile, .svc-card, .blog-card, .partner, .mgmt-card__photo";

export default function Motion() {
  const { pathname } = useLocation();

  // Scroll reveal, re-run on every page
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const timers = [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          io.unobserve(el);
          el.classList.add("in");
          // once finished, hand the element back to its normal styles
          timers.push(
            setTimeout(() => el.classList.remove("reveal", "in"), 1400),
          );
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const raf = requestAnimationFrame(() => {
      const seen = new Map();
      document.querySelectorAll(REVEAL).forEach((el) => {
        if (el.closest(".hero")) return;
        const parent = el.parentElement;
        const i = seen.get(parent) || 0;
        seen.set(parent, i + 1);
        el.style.setProperty("--rd", `${Math.min(i, 5) * 80}ms`);
        el.classList.add("reveal");
        io.observe(el);
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      io.disconnect();
    };
  }, [pathname]);

  // 3D tilt on cards + parallax on page headers (mouse only)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;
    let current = null;
    const reset = (el) => {
      if (!el) return;
      el.style.transform = "";
      el.classList.remove("tilting");
    };
    const onMove = (e) => {
      const hdr = e.target.closest?.(".page-hdr");
      if (hdr) {
        const r = hdr.getBoundingClientRect();
        hdr.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        hdr.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      }
      const el = e.target.closest?.(TILT);
      if (current && current !== el) reset(current);
      current = el || null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add("tilting");
      el.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) translateY(-3px)`;
    };
    const onLeave = () => { reset(current); current = null; };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      reset(current);
    };
  }, []);

  return null;
}
