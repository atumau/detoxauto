"use client";
import { useEffect, useRef } from "react";
import "./CursorGlow.css";

/**
 * Trailing cursor glow (desktop fine-pointer only). The ring expands
 * over interactive elements and morphs into a filled label chip over
 * elements carrying `data-cursor-label` (e.g. VIEW / DRAG / OPEN).
 * The native cursor stays visible; disabled on touch / reduced motion.
 */
export default function CursorGlow() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return undefined;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx; let ry = my;
    let scale = 1; let targetScale = 1;
    let raf = 0;

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    };
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      scale += (targetScale - scale) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      raf = requestAnimationFrame(loop);
    };
    const onOver = (e) => {
      const labelled = e.target.closest("[data-cursor-label]");
      if (labelled) {
        label.textContent = labelled.getAttribute("data-cursor-label");
        ring.classList.add("cursor-ring--label");
        targetScale = 2.35;
      } else {
        ring.classList.remove("cursor-ring--label");
        targetScale = e.target.closest("a, button, input, select, textarea, label") ? 1.8 : 1;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div className="cursor-glow" aria-hidden="true">
      <span ref={dotRef} className="cursor-dot" />
      <span ref={ringRef} className="cursor-ring">
        <span ref={labelRef} className="cursor-label" />
      </span>
    </div>
  );
}
