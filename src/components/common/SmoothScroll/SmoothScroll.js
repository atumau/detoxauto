"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/animations";

/**
 * Lenis smooth scrolling, synced to the GSAP ticker so ScrollTrigger
 * pins/puffers stay perfectly in frame with the scroll position.
 * Also jumps to the top on route changes and routes in-page anchors
 * through Lenis.
 */
export default function SmoothScroll({ children }) {
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const lenisRef = useRef(null);
  const firstPathRef = useRef(true);
  useScrollAnimation(pathname);

  // Route change -> back to top (after first paint)
  useEffect(() => {
    if (firstPathRef.current) { firstPathRef.current = false; return; }
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const t = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    registerGsap();
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return undefined;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;
    window.__detoxLenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => { lenis.raf(time * 1000); };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e) => {
      const a = e.target.closest('a[href^="/#"], a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href").split("#")[1];
      const el = hash && document.getElementById(hash);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -70 }); }
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__detoxLenis;
    };
  }, [reduced]);

  return <>{children}</>;
}
