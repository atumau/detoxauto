"use client";
import { useEffect, useRef, useState } from "react";
import "./Preloader.css";

/**
 * Native-app style splash: brand letters rise, a hairline progress bar
 * fills with a giant outlined counter, then the curtain lifts and the
 * hero intro is triggered via the "detox-entered" event.
 */
export default function Preloader() {
  const [phase, setPhase] = useState("run"); // run | exit | gone
  const numRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("detox-entered") === "1"; } catch { /* private mode */ }
    const duration = reduced ? 60 : seen ? 420 : 1500;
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
        enterTimer = window.setTimeout(() => window.dispatchEvent(new CustomEvent("detox-entered")), reduced ? 30 : 260);
        exitTimer = window.setTimeout(() => {
          setPhase("gone");
          document.body.style.overflow = "";
        }, reduced ? 60 : 760);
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

  if (phase === "gone") return null;
  const word = "DETOX AUTO".split("");
  return (
    <div className={`preloader ${phase === "exit" ? "is-exit" : ""}`} role="status" aria-label="DETOX AUTO premium detailing studio, loading">
      <span className="pre-glow" aria-hidden="true" />
      <div className="pre-center">
        <span className="pre-chip">Premium Detailing Studio</span>
        <h1 className="pre-word" aria-hidden="true">
          {word.map((ch, i) => (
            <span key={i} className={`pre-letter ${i > 5 ? "pre-letter--accent" : ""}`} style={{ animationDelay: `${i * 55}ms` }}>
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </h1>
        <div className="pre-bar" aria-hidden="true"><span ref={barRef} className="pre-bar-fill" /></div>
      </div>
      <span className="pre-place" aria-hidden="true">Lucknow — India</span>
      <span className="pre-count" aria-hidden="true"><span ref={numRef}>0</span><span className="pre-count-pct">%</span></span>
    </div>
  );
}
