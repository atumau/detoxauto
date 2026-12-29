"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { registerGsap, gsap, ScrollTrigger, splitIntoWords, splitPlainWords } from "@/lib/animations";
import "./CinematicScroll.css";

/**
 * Global cinematic scroll system (GSAP + ScrollTrigger).
 * Re-runs on every route change and drives:
 *  - [data-split]        masked word-mask heading reveals
 *  - [data-scrub-words]  statement text that fills in as you scroll
 *  - [data-parallax]     scrubbed vertical parallax (value = travel px)
 *  - [data-clip]         image clip-path mask reveals + inner settle zoom
 *  - [data-count]        animated counters (data-count / data-suffix)
 *  - [data-marquee-x]    giant background words drifting horizontally
 *  - [data-skew]         elements that lean with scroll velocity
 *  - [data-magnetic]     magnetic pull on desktop buttons/links
 * Plus gallery image parallax and the process progress line.
 * Disabled entirely under prefers-reduced-motion.
 */
export default function CinematicScroll() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    // On mobile / data-saver, rely on lightweight IntersectionObserver (.reveal) to keep TBT low
    if (window.innerWidth < 768 || navigator.connection?.saveData) return undefined;

    registerGsap();

    let skewTrigger = null;
    const cleanups = [];

    const ctx = gsap.context(() => {
      // --- Masked heading reveals ---
      document.querySelectorAll("[data-split]").forEach((el) => {
        const inners = splitIntoWords(el);
        if (inners.length) {
          gsap.from(inners, {
            yPercent: 118,
            duration: 1.05,
            ease: "power4.out",
            stagger: 0.055,
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          });
        }
      });

      // --- Scrub-to-fill statement words ---
      document.querySelectorAll("[data-scrub-words]").forEach((el) => {
        const spans = splitPlainWords(el, "scrub-word");
        if (spans.length) {
          gsap.fromTo(spans, { opacity: 0.22 }, {
            opacity: 1,
            ease: "none",
            stagger: 0.06,
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              end: "top 24%",
              scrub: 0.4,
              refreshPriority: -1,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      // --- Eyebrow smooth decode (always restores original text cleanly) ---
      document.querySelectorAll("[data-scramble]").forEach((el) => {
        const original = el.dataset.scrambleOrig || el.textContent;
        el.dataset.scrambleOrig = original;
        const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const obj = { p: 0 };
        cleanups.push(() => { el.textContent = original; });
        gsap.to(obj, {
          p: 1, duration: 0.55, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            const resolved = Math.floor(obj.p * original.length);
            let out = original.slice(0, resolved);
            for (let i = resolved; i < original.length; i++) {
              out += original[i] === " " ? " " : glyphs[Math.floor(Math.random() * glyphs.length)];
            }
            el.textContent = out;
          },
          onComplete: () => { el.textContent = original; },
        });
      });

      // --- Vertical parallax ---
      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const amt = parseFloat(el.getAttribute("data-parallax")) || 36;
        const trigger = el.closest("[data-parallax-wrap]") || el.parentElement || el;
        gsap.fromTo(el, { y: -amt }, {
          y: amt,
          ease: "none",
          force3D: true,
          scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: 0.35 },
        });
      });

      // --- Clip-path image reveals ---
      document.querySelectorAll("[data-clip]").forEach((wrap) => {
        gsap.fromTo(wrap, { clipPath: "inset(0% 0% 100% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.25,
          ease: "power4.inOut",
          scrollTrigger: { trigger: wrap, start: "top 84%", once: true },
        });
        const img = wrap.querySelector("img");
        if (img) {
          gsap.fromTo(img, { scale: 1.18 }, {
            scale: 1,
            duration: 1.35,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: wrap, start: "top 84%", once: true },
          });
        }
      });

      // --- Counters ---
      document.querySelectorAll("[data-count]").forEach((el) => {
        const target = parseFloat(el.getAttribute("data-count")) || 0;
        const suffix = el.getAttribute("data-suffix") || "";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString("en-IN") + suffix; },
        });
      });

      // --- Giant drifting background words ---
      document.querySelectorAll("[data-marquee-x]").forEach((el) => {
        gsap.fromTo(el, { xPercent: 3 }, {
          xPercent: -16,
          ease: "none",
          force3D: true,
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.4 },
        });
      });

      // --- Gallery image parallax ---
      document.querySelectorAll(".gallery-item img").forEach((img) => {
        gsap.set(img, { scale: 1.18, force3D: true });
        gsap.fromTo(img, { yPercent: -6 }, {
          yPercent: 6,
          ease: "none",
          force3D: true,
          scrollTrigger: { trigger: img.closest(".gallery-item"), start: "top bottom", end: "bottom top", scrub: 0.35 },
        });
      });

      // --- Process timeline draw ---
      document.querySelectorAll(".process-progress-fill").forEach((fill) => {
        gsap.fromTo(fill, { scaleY: 0 }, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".process-list", start: "top 72%", end: "bottom 55%", scrub: 0.35 },
        });
      });

      // --- Velocity skew ---
      const skewEls = Array.from(document.querySelectorAll("[data-skew]"));
      if (skewEls.length) {
        const setters = skewEls.map((el) => gsap.quickTo(el, "skewY", { duration: 0.4, ease: "power3" }));
        skewTrigger = ScrollTrigger.create({
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-2.5, 2.5, self.getVelocity() ? -self.getVelocity() / 460 : 0);
            setters.forEach((fn) => fn(v));
          },
        });
      }
    }, document.body);

    // --- Magnetic elements (desktop pointers only) ---
    if (window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 1024) {
      document.querySelectorAll("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
        const onMove = (e) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.28);
        };
        const onLeave = () => { gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" }); };
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
          try { xTo.kill(); yTo.kill(); } catch { /* noop */ }
        });
      });
    }

    const refreshAll = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    const raf = requestAnimationFrame(refreshAll);
    const onLoad = () => refreshAll();
    const onEntered = () => refreshAll();
    window.addEventListener("load", onLoad);
    window.addEventListener("detox-entered", onEntered);
    const t1 = setTimeout(refreshAll, 600);
    const t2 = setTimeout(refreshAll, 2000);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1); clearTimeout(t2);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("detox-entered", onEntered);
      cleanups.forEach((fn) => fn());
      if (skewTrigger) skewTrigger.kill();
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
