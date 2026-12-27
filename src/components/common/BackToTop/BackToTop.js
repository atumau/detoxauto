"use client";
import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import "./BackToTop.css";

const CIRC = 2 * Math.PI * 22; // r=22

export default function BackToTop() {
  const btnRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, y / max) : 0;
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(CIRC * (1 - p));
      btnRef.current?.classList.toggle("is-show", y > 700);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const lenis = window.__detoxLenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button type="button" ref={btnRef} onClick={toTop} className="back-top" aria-label="Back to top">
      <svg className="back-top-ring" viewBox="0 0 52 52" aria-hidden="true">
        <circle className="back-top-track" cx="26" cy="26" r="22" />
        <circle ref={ringRef} className="back-top-prog" cx="26" cy="26" r="22" />
      </svg>
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
