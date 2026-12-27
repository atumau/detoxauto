"use client";
import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import "./BackToTop.css";

const PERIM = 4 * 48; // 48x48 perimeter

export default function BackToTop() {
  const btnRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(document.documentElement);
    window.addEventListener("resize", measure, { passive: true });

    const update = () => {
      const y = window.scrollY;
      const p = maxScroll > 0 ? Math.min(1, y / maxScroll) : 0;
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(PERIM * (1 - p));
      btnRef.current?.classList.toggle("is-show", y > 700);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (ro) ro.disconnect();
    };
  }, []);

  const toTop = () => {
    const lenis = window.__detoxLenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button type="button" ref={btnRef} onClick={toTop} className="back-top" aria-label="Back to top">
      <svg className="back-top-ring" viewBox="0 0 52 52" aria-hidden="true">
        <rect className="back-top-track" x="2" y="2" width="48" height="48" />
        <rect ref={ringRef} className="back-top-prog" x="2" y="2" width="48" height="48" />
      </svg>
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
