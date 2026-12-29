"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./Preloader.css";

/**
 * Native-app style splash: short on first visit (~650ms) and skipped
 * completely on repeat visits in the same session.
 */
export default function Preloader() {
  const [phase, setPhase] = useState("run"); // run | exit | gone
  const numRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("detox-entered") === "1"; } catch { /* private mode */ }
    if (seen) {
      setPhase("gone");
      document.body.style.overflow = "";
      window.dispatchEvent(new CustomEvent("detox-entered"));
      return undefined;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 60 : 650;
    document.body.style.overflow = "hidden";

    let raf = 0;
    let exitTimer = 0;
    let enterTimer = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * 100);
      if (numRef.current) numRef.current.textContent = String(val);
      if (barRef.current) barRef.current.style.transform = `scaleX(${eased})`;
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase("exit");
        try { sessionStorage.setItem("detox-entered", "1"); } catch { /* ignore */ }
        enterTimer = window.setTimeout(() => window.dispatchEvent(new CustomEvent("detox-entered")), reduced ? 20 : 140);
        exitTimer = window.setTimeout(() => {
          setPhase("gone");
          document.body.style.overflow = "";
        }, reduced ? 40 : 420);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      clearTimeout(enterTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const finishEarly = () => {
    setPhase("exit");
    try { sessionStorage.setItem("detox-entered", "1"); } catch { /* ignore */ }
    window.dispatchEvent(new CustomEvent("detox-entered"));
    window.setTimeout(() => {
      setPhase("gone");
      document.body.style.overflow = "";
    }, 260);
  };

  if (phase === "gone") return null;
  return (
    <div className={`preloader ${phase === "exit" ? "is-exit" : ""}`} role="status" aria-label="DETOX AUTO premium detailing studio, loading">
      <span className="pre-glow" aria-hidden="true" />
      <button type="button" className="pre-skip" onClick={finishEarly} aria-label="Skip intro">Skip</button>
      <div className="pre-center">
        <span className="pre-chip">Premium Detailing Studio</span>
        <div className="pre-logo-wrap">
          <Image
            src="/images/logo.webp"
            alt="DETOX AUTO — Detailing Studio & Service Center"
            width={1022}
            height={134}
            priority
            className="pre-logo"
          />
        </div>
        <div className="pre-bar" aria-hidden="true"><span ref={barRef} className="pre-bar-fill" /></div>
      </div>
      <span className="pre-place" aria-hidden="true">Prayagraj — India</span>
      <span className="pre-count" aria-hidden="true"><span ref={numRef}>0</span><span className="pre-count-pct">%</span></span>
    </div>
  );
}
