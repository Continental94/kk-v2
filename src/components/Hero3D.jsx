import { useEffect, useRef } from "react";
import logoMark from "../assets/mark-white.png";
import { ecoPillars } from "../data/siteData";
import "../hero3d.css";

// A calm 3D scene for the homepage hero: the Kreative Korner mark sits at the
// centre, orbit rings turn around it and the four pillars float at different
// depths. On desktop the whole scene tilts gently towards the mouse.
export default function Hero3D() {
  const root = useRef(null);
  const stage = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || touch) return;
    const hero = root.current?.closest(".hero") || root.current;
    const el = stage.current;
    if (!hero || !el) return;

    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--rx", `${cy.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${cx.toFixed(2)}deg`);
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.02 ? requestAnimationFrame(tick) : 0;
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tx = x * 16;
      ty = -y * 12;
      start();
    };
    const leave = () => { tx = 0; ty = 0; start(); };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="h3d" ref={root}>
      <div className="h3d__glow" />
      <div className="h3d__stage" ref={stage}>
        <div className="h3d__ring h3d__ring--a" />
        <div className="h3d__ring h3d__ring--b" />
        <div className="h3d__ring h3d__ring--c" />
        <div className="h3d__mark">
          <img src={logoMark} alt="Kreative Korner" />
        </div>
        {ecoPillars.map((p, i) => (
          <div key={p.id} className={`h3d__tile h3d__tile--${i + 1}`} aria-hidden="true">
            <span className="h3d__num" style={{ color: p.dot }}>{p.num}</span>
            <span className="h3d__label">{p.label}</span>
            <span className="h3d__bar" style={{ background: p.dot }} />
          </div>
        ))}
      </div>
    </div>
  );
}
