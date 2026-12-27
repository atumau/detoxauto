"use client";
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { registerGsap, gsap } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./OurApproach.css";

const stages = [
  {
    n: "01",
    title: "INSPECT",
    img: "/images/services/service.jpg",
    alt: "Technician inspecting vehicle paintwork under studio lights",
    desc: "We begin with a thorough diagnostic walkaround under calibrated studio lamps, measuring clearcoat thickness and charting swirls, hazing and bonded contaminants before choosing a pad or compound.",
    points: ["Vehicle inspection", "Paint condition assessment", "Surface contamination checks", "Defect identification"],
    tags: ["Paint depth gauge", "Swirl lights", "Written report"],
  },
  {
    n: "02",
    title: "CORRECT",
    img: "/images/services/ceramic.jpg",
    alt: "Machine polishing paintwork to a mirror finish",
    desc: "Controlled machine polishing levels out micro-marring and oxidation stage by stage, preserving clearcoat health while restoring crisp reflection and true colour depth.",
    points: ["Machine polishing", "Paint correction", "Swirl & scratch treatment", "Surface preparation"],
    tags: ["1–3 step polish", "Measured removal"],
  },
  {
    n: "03",
    title: "PROTECT",
    img: "/images/services/ppf.jpg",
    alt: "Installing paint protection film on a luxury car fender",
    desc: "Once the paint is optically clean, we seal it with self-healing paint protection film or ceramic and graphene coatings to guard against road grit, harsh sun and daily wash wear.",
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
    if (reduced || !sectionRef.current || !trackRef.current) return undefined;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDist()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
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

      // Inner image + ghost-word parallax driven by the horizontal move
      gsap.utils.toArray(".approach-img", track).forEach((img) => {
        gsap.set(img, { scale: 1.24 });
        gsap.fromTo(img, { xPercent: -8 }, {
          xPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: img.closest(".approach-panel"), containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        });
      });
      gsap.utils.toArray(".approach-ghost", track).forEach((g) => {
        gsap.fromTo(g, { xPercent: 5 }, {
          xPercent: -5,
          ease: "none",
          scrollTrigger: { trigger: g.closest(".approach-panel"), containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        });
      });
    });

    return () => mm.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="approach" aria-label="Our approach — Inspect, Correct, Protect">
      <div className="approach-pin">
        <div className="container approach-top">
          <div>
            <span className="eyebrow">Our Approach</span>
            <p className="approach-top-title">Three stages, in this order, on <span className="t-accent">every car.</span></p>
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
                <span className="approach-media-cap glass"><strong>Stage {s.n}</strong><span>{s.title.charAt(0) + s.title.slice(1).toLowerCase()}</span></span>
              </div>
            </article>
          ))}
        </div>

        <div className="approach-progress" aria-hidden="true"><span ref={barRef} className="approach-progress-fill" /></div>
      </div>
    </section>
  );
}
