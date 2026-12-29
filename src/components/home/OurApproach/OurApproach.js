"use client";
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/animations";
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
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const countRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    const track = trackRef.current;
    if (reduced || !section || !track) return undefined;

    const ctx = gsap.context(() => {
      const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const getScrollLen = () => Math.max(getDist(), Math.round(window.innerHeight * 1.65));

      gsap.from(".approach-top", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          refreshPriority: 1,
          once: true,
        },
      });

      const tween = gsap.to(track, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollLen()}`,
          scrub: 0.55,
          pin: true,
          anticipatePin: 1,
          refreshPriority: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
            if (countRef.current) {
              const idx = self.progress < 0.34 ? 1 : self.progress < 0.72 ? 2 : 3;
              countRef.current.textContent = `0${idx} / 03`;
            }
          },
        },
      });

      gsap.utils.toArray(".approach-img", track).forEach((img) => {
        gsap.set(img, { scale: 1.18 });
        gsap.fromTo(
          img,
          { xPercent: -7 },
          {
            xPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".approach-panel"),
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });

      gsap.utils.toArray(".approach-ghost", track).forEach((g) => {
        gsap.fromTo(
          g,
          { xPercent: 4 },
          {
            xPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: g.closest(".approach-panel"),
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    const t = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section ref={sectionRef} id="our-approach" className="approach" aria-label="Our approach — Inspect, Correct, Protect">
      <div className="approach-pin">
        <div className="container approach-top">
          <div>
            <span className="eyebrow" data-scramble>Our Approach</span>
            <h2 className="approach-top-title">
              THREE STAGES, IN THIS ORDER, ON <span className="t-accent">EVERY CAR.</span>
            </h2>
          </div>
          <span className="approach-count" ref={countRef} aria-hidden="true">01 / 03</span>
        </div>

        <div className="approach-track" ref={trackRef}>
          {stages.map((s) => (
            <article key={s.n} className="approach-panel">
              <span className="approach-ghost" aria-hidden="true">{s.title}</span>
              <div className="approach-text">
                <span className="approach-num">{s.n} <small>/ 03</small></span>
                <h3>{s.title}</h3>
                <p className="approach-desc">{s.desc}</p>
                <ul className="approach-points">
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <div className="approach-tags">
                  {s.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
                <Link href="/book-appointment" className="btn btn-primary btn-sm approach-cta-btn" data-magnetic>
                  Start Your Detail <ArrowRight size={15} />
                </Link>
              </div>
              <div className="approach-media">
                <Image src={s.img} alt={s.alt} fill priority sizes="(max-width: 1023px) 100vw, 45vw" className="approach-img" />
                <span className="approach-media-cap glass"><strong>Stage {s.n}</strong><span className="t-serif-sm">{s.title.charAt(0) + s.title.slice(1).toLowerCase()}</span></span>
              </div>
            </article>
          ))}
        </div>

        <div className="approach-progress" aria-hidden="true"><span ref={barRef} className="approach-progress-fill" /></div>
      </div>
    </section>
  );
}
