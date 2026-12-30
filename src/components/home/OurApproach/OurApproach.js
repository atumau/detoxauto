"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { registerGsap, gsap } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./OurApproach.css";

const stages = [
  {
    n: "01",
    title: "INSPECT",
    img: "/images/services/service.webp",
    alt: "Technician inspecting vehicle paintwork under studio lights",
    desc: "Every job starts under inspection lights. Paint depth is measured and every swirl, scratch and water spot is mapped before any product touches the car.",
    points: ["Vehicle inspection", "Paint condition assessment", "Surface contamination checks", "Defect identification"],
    tags: ["Paint depth gauge", "Swirl lights", "Written report"],
  },
  {
    n: "02",
    title: "CORRECT",
    img: "/images/services/ceramic.webp",
    alt: "Machine polishing paintwork to a mirror finish",
    desc: "Multi-step machine polishing removes defects layer by layer — taking off only what the paint can safely spare. Real gloss comes from a flat, clean surface.",
    points: ["Machine polishing", "Paint correction", "Swirl & scratch treatment", "Surface preparation"],
    tags: ["1–3 step polish", "Measured removal"],
  },
  {
    n: "03",
    title: "PROTECT",
    img: "/images/services/ppf.webp",
    alt: "Installing paint protection film on a luxury car fender",
    desc: "Ceramic coating or paint protection film locks the finish in, so it keeps beading water and resisting dust, sun and stone chips long after you drive out.",
    points: ["Ceramic coating", "Graphene coating", "Paint protection film", "Long-lasting finish protection"],
    tags: ["Ceramic", "Graphene", "PPF", "Aftercare"],
  },
];

export default function OurApproach() {
  const sectionRef = useRef(null);
  const swipeStartX = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const total = stages.length;

  const goTo = useCallback((index) => {
    setActive(((index % total) + total) % total);
  }, [total]);

  const handlePrev = useCallback(() => goTo(active - 1), [active, goTo]);
  const handleNext = useCallback(() => goTo(active + 1), [active, goTo]);

  useEffect(() => {
    if (reduced || paused) return undefined;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 2500);
    return () => window.clearInterval(id);
  }, [reduced, paused, active, total]);

  useLayoutEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    if (reduced || !section) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".approach-top", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  const onPointerDown = (e) => {
    if (e.target.closest("a, button")) return;
    swipeStartX.current = e.clientX;
  };

  const onPointerUp = (e) => {
    if (swipeStartX.current === null) return;
    const delta = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="our-approach"
      className="approach"
      aria-label="Our approach — Inspect, Correct, Protect"
      aria-roledescription="carousel"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div className="approach-pin">
        <div className="container approach-top">
          <div>
            <span className="eyebrow" data-scramble>Our Approach</span>
            <h2 className="approach-top-title">
              THREE STAGES, IN THIS ORDER, ON <span className="t-accent">EVERY CAR.</span>
            </h2>
          </div>

          <div className="approach-controls">
            <span className="approach-count" aria-live="polite">
              0{active + 1} / 0{total}
            </span>
            <div className="approach-arrows" role="group" aria-label="Slider controls">
              <button
                type="button"
                className="approach-arrow-btn"
                onClick={handlePrev}
                aria-label="Previous stage"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="approach-arrow-btn"
                onClick={handleNext}
                aria-label="Next stage"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="container">
          <div
            className="approach-viewport"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { swipeStartX.current = null; }}
          >
            <div
              className="approach-track"
              style={{ transform: `translate3d(-${active * 100}%, 0, 0)` }}
            >
              {stages.map((s, idx) => (
                <article
                  key={s.n}
                  className={`approach-panel${idx === active ? " is-active" : ""}`}
                  aria-hidden={idx !== active}
                >
                  <span className="approach-ghost" aria-hidden="true">{s.title}</span>
                  <div className="approach-text">
                    <span className="approach-num">{s.n} <small>/ 0{total}</small></span>
                    <h3>{s.title}</h3>
                    <p className="approach-desc">{s.desc}</p>
                    <ul className="approach-points">
                      {s.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                    <div className="approach-tags">
                      {s.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                    </div>
                    <Link
                      href="/book-appointment"
                      className="btn btn-primary btn-sm approach-cta-btn"
                      data-magnetic
                      tabIndex={idx === active ? 0 : -1}
                    >
                      Start Your Detail <ArrowRight size={15} />
                    </Link>
                  </div>
                  <div className="approach-media">
                    <Image
                      src={s.img}
                      alt={s.alt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1023px) 100vw, 45vw"
                      className="approach-img"
                    />
                    <span className="approach-media-cap glass">
                      <strong>Stage {s.n}</strong>
                      <span className="t-serif-sm">{s.title.charAt(0) + s.title.slice(1).toLowerCase()}</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="container approach-footer">
          <div className="approach-dots" role="tablist" aria-label="Select approach stage">
            {stages.map((s, idx) => (
              <button
                key={s.n}
                type="button"
                role="tab"
                aria-selected={idx === active}
                className={`approach-dot${idx === active ? " is-active" : ""}`}
                onClick={() => goTo(idx)}
              >
                <span className="approach-dot-num">{s.n}</span>
                <span className="approach-dot-label">{s.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="approach-progress" aria-hidden="true">
          <span
            className="approach-progress-fill"
            style={{ transform: `scaleX(${(active + 1) / total})` }}
          />
        </div>
      </div>
    </section>
  );
}
