"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/animations";
import "./Hero.css";

const TOTAL_FRAMES = 120;

function getFrameSrc(index) {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, "0");
  return `/images/hero/frames/frame-${num}.webp`;
}

/**
 * C1-continuous scroll-to-frame curve:
 * - [0.00 -> 0.15]: stays at Frame 1 while top & bottom texts disappear totally.
 * - [0.15 -> 1.00]: starts frame motion smoothly with zero velocity jump,
 *   cruises cleanly through all 120 frames, and lands softly on Frame 120.
 */
function mapScrollToFrameProgress(sp) {
  const startMove = 0.15;
  if (sp <= startMove) return 0;

  const u = Math.min(1, Math.max(0, (sp - startMove) / (1 - startMove)));
  const a = 0.14;
  const b = 0.92;
  const c = 1 - b;
  const k = 1 / (a * (2 * b - a + c));
  const slope = 2 * k * a;

  if (u <= a) return k * u * u;
  if (u <= b) return k * a * a + slope * (u - a);
  const k2 = (k * a) / c;
  return 1 - k2 * Math.pow(1 - u, 2);
}

export default function Hero() {
  const stageRef = useRef(null);
  const pinRef = useRef(null);
  const canvasRef = useRef(null);

  const [enableSequence, setEnableSequence] = useState(false);

  const framesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const scrollProgressRef = useRef(0);
  const renderedFrameRef = useRef(0);
  const lastDrawnRef = useRef({ frame: -1, w: 0, h: 0 });

  // Detect desktop + motion + data-saver; only enable 120-frame sequence on desktop after first paint
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean(navigator.connection?.saveData);
    if (isMobile || reduced || saveData) return undefined;

    let cancelled = false;
    let idleId = 0;
    let timeoutId = 0;

    const startAfterPaint = () => {
      if (cancelled) return;
      setEnableSequence(true);
    };

    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if ("requestIdleCallback" in window) {
          idleId = window.requestIdleCallback(startAfterPaint, { timeout: 500 });
        } else {
          timeoutId = window.setTimeout(startAfterPaint, 150);
        }
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (idleId && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // Progressively preload 120 frames only when sequence is enabled (desktop, after first paint)
  useEffect(() => {
    if (!enableSequence) return undefined;

    let cancelled = false;
    const imgs = framesRef.current;
    const order = [];
    const seen = new Set();

    const enqueue = (idx) => {
      if (idx >= 0 && idx < TOTAL_FRAMES && !seen.has(idx)) {
        seen.add(idx);
        order.push(idx);
      }
    };

    enqueue(0);
    for (let i = 0; i < TOTAL_FRAMES; i += 8) enqueue(i);
    enqueue(TOTAL_FRAMES - 1);
    for (let i = 1; i < TOTAL_FRAMES; i++) enqueue(i);

    const loadImage = (idx) =>
      new Promise((resolve) => {
        if (cancelled) return resolve();
        const img = new window.Image();
        img.decoding = "async";
        img.onload = () => {
          imgs[idx] = img;
          if (idx === 0) lastDrawnRef.current.frame = -1;
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameSrc(idx);
      });

    (async () => {
      await Promise.all(order.slice(0, 16).map(loadImage));
      for (let i = 16; i < order.length; i += 8) {
        if (cancelled) break;
        await Promise.all(order.slice(i, i + 8).map(loadImage));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [enableSequence]);

  // Text intro reveal (runs on both static & sequence modes, skipped on reduced motion)
  useEffect(() => {
    const stage = stageRef.current;
    const pin = pinRef.current;
    if (!stage || !pin) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;

    registerGsap();
    const timers = [];
    let enterHandler = null;

    const ctx = gsap.context(() => {
      const textEls = pin.querySelectorAll(".hero-reveal");
      gsap.set(textEls, { y: 18, opacity: 0 });

      let played = false;
      const playIntro = () => {
        if (played) return;
        played = true;
        gsap.to(textEls, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
        });
      };

      let seen = false;
      try {
        seen = sessionStorage.getItem("detox-entered") === "1";
      } catch {
        /* ignore */
      }
      if (seen) {
        timers.push(window.setTimeout(playIntro, 200));
      } else {
        enterHandler = playIntro;
        window.addEventListener("detox-entered", enterHandler, { once: true });
        timers.push(window.setTimeout(playIntro, 4500));
      }
    }, stage);

    return () => {
      timers.forEach((t) => clearTimeout(t));
      if (enterHandler) window.removeEventListener("detox-entered", enterHandler);
      ctx.revert();
    };
  }, []);

  // Desktop-only Pinned Scroll Sequence + Canvas Renderer
  useLayoutEffect(() => {
    if (!enableSequence) return undefined;

    const stage = stageRef.current;
    const pin = pinRef.current;
    const canvas = canvasRef.current;
    if (!stage || !pin || !canvas) return undefined;

    registerGsap();
    const timers = [];

    const findNearestLoaded = (idx) => {
      const imgs = framesRef.current;
      if (imgs[idx]?.complete && imgs[idx].naturalWidth > 0) return imgs[idx];
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        const down = idx - d;
        const up = idx + d;
        if (down >= 0 && imgs[down]?.complete && imgs[down].naturalWidth > 0) return imgs[down];
        if (up < TOTAL_FRAMES && imgs[up]?.complete && imgs[up].naturalWidth > 0) return imgs[up];
      }
      return null;
    };

    const drawCover = (ctx, img, w, h, alpha) => {
      if (!img || !img.naturalWidth) return;
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (w - dw) * 0.5;
      const dy = (h - dh) * 0.48;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const resizeCanvas = () => {
      const rect = pin.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        lastDrawnRef.current.w = 0;
      }
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 2.6)}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });

      if (scrollTl.scrollTrigger.progress > 0) {
        const initP = scrollTl.scrollTrigger.progress;
        scrollProgressRef.current = initP;
        renderedFrameRef.current = mapScrollToFrameProgress(initP) * (TOTAL_FRAMES - 1);
      }

      scrollTl
        .fromTo(
          ".hero-top-copy",
          { y: 0, opacity: 1 },
          { y: -84, opacity: 0, pointerEvents: "none", duration: 0.125, ease: "power2.inOut", immediateRender: false },
          0
        )
        .fromTo(
          ".hero-bottom-copy",
          { y: 0, opacity: 1 },
          { y: -68, opacity: 0, pointerEvents: "none", duration: 0.115, ease: "power2.inOut", immediateRender: false },
          0
        )
        .to(".hero-shade", { opacity: 0.18, duration: 0.14, ease: "none" }, 0.02)
        .set({}, {}, 1);

      timers.push(window.setTimeout(() => ScrollTrigger.refresh(), 120));
    }, stage);

    const c2d = canvas.getContext("2d", { alpha: false });
    let raf = 0;
    let lastTime = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.01 });
    io.observe(stage);

    const renderTick = (now) => {
      raf = requestAnimationFrame(renderTick);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!visible) return;

      const sp = scrollProgressRef.current;
      const targetFrame = mapScrollToFrameProgress(sp) * (TOTAL_FRAMES - 1);

      if (targetFrame === 0 && renderedFrameRef.current < 0.02) {
        renderedFrameRef.current = 0;
      } else {
        const smooth = 1 - Math.exp(-10.5 * dt);
        renderedFrameRef.current += (targetFrame - renderedFrameRef.current) * smooth;
      }

      const f = Math.min(TOTAL_FRAMES - 1, Math.max(0, renderedFrameRef.current));
      const last = lastDrawnRef.current;

      if (Math.abs(f - last.frame) > 0.002 || canvas.width !== last.w || canvas.height !== last.h) {
        const w = canvas.width;
        const h = canvas.height;
        const i0 = Math.floor(f);
        const i1 = Math.min(TOTAL_FRAMES - 1, i0 + 1);
        const frac = f - i0;

        const img0 = findNearestLoaded(i0);
        const img1 = findNearestLoaded(i1);

        if (img0 && c2d) {
          c2d.globalAlpha = 1;
          c2d.fillStyle = "#060f19";
          c2d.fillRect(0, 0, w, h);

          drawCover(c2d, img0, w, h, 1);
          if (img1 && img1 !== img0 && frac > 0.025 && frac < 0.975) {
            drawCover(c2d, img1, w, h, frac);
          }

          last.frame = f;
          last.w = w;
          last.h = h;
        }
      }
    };
    raf = requestAnimationFrame(renderTick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      timers.forEach((t) => clearTimeout(t));
      window.removeEventListener("resize", resizeCanvas);
      ctx.revert();
    };
  }, [enableSequence]);

  return (
    <section className="hero-stage" ref={stageRef} aria-label="DETOX AUTO hero showcase">
      <div className="hero" ref={pinRef}>
        <div className="hero-media">
          <Image
            src="/images/hero/frames/frame-001.webp"
            alt="Luxury supercar flanked by Range Rovers inside the DETOX AUTO studio"
            fill
            priority
            sizes="100vw"
            className="hero-poster"
          />
          {enableSequence && <canvas ref={canvasRef} className="hero-seq-canvas" aria-hidden="true" />}
        </div>

        <div className="hero-shade" aria-hidden="true" />

        {/* Centered Top Stack: 4-word sub text -> Quote Heading -> Main Heading */}
        <div className="container hero-top-copy">
          <p className="hero-kicker hero-reveal">Precision Auto Care Studio</p>
          <p className="hero-quote hero-reveal">“True luxury lives in every reflection.”</p>
          <h1 className="hero-title hero-reveal">BEYOND ORDINARY.</h1>
        </div>

        {/* Centered Bottom Stack: Compact <p> sub text right above Scroll cue */}
        <div className="container hero-bottom-copy">
          <p className="hero-bottom-sub hero-reveal">
            Precision PPF, ceramic &amp; paint care.
          </p>
          <a href="#brand-intro" className="hero-scrollcue hero-reveal" aria-label="Scroll to animate and explore">
            <span className="hero-scroll-line" aria-hidden="true" />
            <span>Scroll</span>
          </a>
        </div>
      </div>
    </section>
  );
}
