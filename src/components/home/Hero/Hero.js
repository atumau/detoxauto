"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/animations";
import "./Hero.css";

const HeroWebGL = dynamic(() => import("./HeroWebGL"), { ssr: false });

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
  const mediaRef = useRef(null);
  const canvasRef = useRef(null);
  const stRef = useRef(null);

  const [skipSequence, setSkipSequence] = useState(false);

  const framesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const scrollProgressRef = useRef(0);
  const renderedFrameRef = useRef(0);
  const lastDrawnRef = useRef({ frame: -1, w: 0, h: 0 });

  // Skip 120-frame sequence only on prefers-reduced-motion or Save-Data
  useEffect(() => {
    const checkSkip = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      Boolean(navigator.connection?.saveData);

    setSkipSequence(checkSkip());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setSkipSequence(checkSkip());
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Progressively preload all 120 frames (keyframes first, then smooth batched fill)
  useEffect(() => {
    if (skipSequence) return undefined;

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
  }, [skipSequence]);

  // Text intro reveal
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

  // Pinned Scroll Sequence + Canvas Renderer (Desktop cover / Compact Portrait Mobile with Scroll Zoom)
  useLayoutEffect(() => {
    if (skipSequence) return undefined;

    const stage = stageRef.current;
    const media = mediaRef.current;
    const canvas = canvasRef.current;
    if (!stage || !media || !canvas) return undefined;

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

    const drawFrame = (ctx, img, w, h, alpha, zoom = 1) => {
      if (!img || !img.naturalWidth) return;
      const baseScale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const scale = baseScale * zoom;
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (w - dw) * 0.5;
      const dy = (h - dh) * 0.49;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const resizeCanvas = () => {
      const rect = media.getBoundingClientRect();
      const isSmall = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        lastDrawnRef.current.w = 0;
      }
    };
    resizeCanvas();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resizeCanvas) : null;
    if (ro) ro.observe(media);
    window.addEventListener("resize", resizeCanvas);

    const mm = gsap.matchMedia();

    const buildTimeline = (pinTarget, scrollFactor, exitShift) => {
      const topCopy = stage.querySelector(".hero-top-copy");
      const bottomCopy = stage.querySelector(".hero-bottom-copy");
      const syncCopyPointer = (progress) => {
        const pe = progress > 0.09 ? "none" : "auto";
        if (topCopy) topCopy.style.pointerEvents = pe;
        if (bottomCopy) bottomCopy.style.pointerEvents = pe;
      };

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: pinTarget,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * scrollFactor)}`,
          pin: true,
          anticipatePin: 1,
          refreshPriority: 10,
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            syncCopyPointer(self.progress);
          },
        },
      });
      stRef.current = scrollTl.scrollTrigger;
      syncCopyPointer(scrollTl.scrollTrigger.progress || 0);

      if (scrollTl.scrollTrigger.progress > 0) {
        const initP = scrollTl.scrollTrigger.progress;
        scrollProgressRef.current = initP;
        renderedFrameRef.current = mapScrollToFrameProgress(initP) * (TOTAL_FRAMES - 1);
      }

      scrollTl
        .fromTo(
          topCopy,
          { y: 0, opacity: 1 },
          { y: -exitShift, opacity: 0, duration: 0.125, ease: "power2.inOut", immediateRender: false },
          0
        )
        .fromTo(
          bottomCopy,
          { y: 0, opacity: 1 },
          { y: -Math.round(exitShift * 0.8), opacity: 0, duration: 0.115, ease: "power2.inOut", immediateRender: false },
          0
        )
        .to(stage.querySelector(".hero-shade"), { opacity: 0.18, duration: 0.14, ease: "none" }, 0.02)
        .set({}, {}, 1);
    };

    // Mobile (< 768px): compact auto-height Hero pinned with BrandIntro so zero bottom gap appears
    mm.add("(max-width: 767px)", () => {
      const band = stage.closest(".home-lead-band") || stage;
      buildTimeline(band, 1.25, 28);
      requestAnimationFrame(resizeCanvas);
    });

    // Tablet & Desktop (>= 768px): full-bleed Hero pinned directly
    mm.add("(min-width: 768px)", () => {
      buildTimeline(stage, 2.6, 84);
      requestAnimationFrame(resizeCanvas);
    });

    const syncTriggers = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    syncTriggers();
    timers.push(window.setTimeout(syncTriggers, 140));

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
        const smooth = 1 - Math.exp(-11.5 * dt);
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
          const isMobileViewport = window.innerWidth < 768;
          const frameRatio = f / (TOTAL_FRAMES - 1);
          const easedRatio = frameRatio * frameRatio * (3 - 2 * frameRatio);
          // Mobile zooms smoothly from 1.0x full-width up to 1.62x inside the compact 16:9 stage
          const mobileZoom = isMobileViewport ? 1 + 0.62 * easedRatio : 1;

          c2d.globalAlpha = 1;
          c2d.fillStyle = "#060f19";
          c2d.fillRect(0, 0, w, h);

          drawFrame(c2d, img0, w, h, 1, mobileZoom);
          if (img1 && img1 !== img0 && frac > 0.025 && frac < 0.975) {
            drawFrame(c2d, img1, w, h, frac, mobileZoom);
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
      if (ro) ro.disconnect();
      timers.forEach((t) => clearTimeout(t));
      window.removeEventListener("resize", resizeCanvas);
      mm.revert();
    };
  }, [skipSequence]);

  const onScrollCueClick = (e) => {
    const st = stRef.current;
    const stage = stageRef.current;
    if (st && typeof window !== "undefined") {
      e.preventDefault();
      const extraOffset = stage && st.trigger !== stage ? Math.max(0, stage.offsetHeight - 64) : 4;
      const targetY = st.end + extraOffset;
      if (window.__detoxLenis) window.__detoxLenis.scrollTo(targetY, { duration: 1.4 });
      else window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section className="hero-stage" ref={stageRef} aria-label="DETOX AUTO hero showcase">
      <div className="hero" ref={pinRef}>
        {/* Centered Top Stack: Studio badge -> Editorial quote -> Two-line flagship headline */}
        <div className="container hero-top-copy">
          <p className="hero-kicker hero-reveal">Precision Auto Care Studio</p>
          <p className="hero-quote hero-reveal">“True luxury lives in every reflection.”</p>
          <h1 className="hero-title hero-reveal">
            BEYOND <span className="t-accent">CLEAN.</span>
            <br />
            BEYOND ORDINARY.
          </h1>
        </div>

        {/* Full-bleed desktop canvas / Full-width 16:9 mobile cinema container */}
        <div className="hero-media" ref={mediaRef}>
          <Image
            src="/images/hero/frames/frame-001.webp"
            alt=""
            width={1280}
            height={720}
            priority
            sizes="100vw"
            aria-hidden="true"
            className="hero-poster-bg"
          />
          <Image
            src="/images/hero/frames/frame-001.webp"
            alt="Luxury supercar flanked by Range Rovers inside the DETOX AUTO studio"
            width={1280}
            height={720}
            priority
            sizes="100vw"
            className="hero-poster"
          />
          {!skipSequence && <canvas ref={canvasRef} className="hero-seq-canvas" aria-hidden="true" />}
          {!skipSequence && <HeroWebGL />}
          <div className="hero-shade" aria-hidden="true" />
        </div>

        {/* Centered Bottom Stack: Supporting copy + CTAs + Scroll cue */}
        <div className="container hero-bottom-copy">
          <p className="hero-bottom-sub hero-reveal">
            Precision detailing. Lasting protection. An uncompromising finish.
          </p>
          <div className="hero-ctas hero-reveal">
            <Link href="/services" className="btn btn-ghost btn-sm" data-magnetic>
              Explore Our Services <ArrowRight size={15} />
            </Link>
            <Link href="/book-appointment" className="btn btn-primary btn-sm" data-magnetic>
              <CalendarCheck size={15} /> Book Your Appointment
            </Link>
          </div>
          <a href="#brand-intro" onClick={onScrollCueClick} className="hero-scrollcue hero-reveal" aria-label="Scroll to animate and explore">
            <span className="hero-scroll-line" aria-hidden="true" />
            <span>Scroll</span>
          </a>
        </div>
      </div>
    </section>
  );
}
