"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./DetailShowcase.css";

const PROMO_CARDS = [
  {
    id: "recent-work",
    title: "Our Recent Work.",
    description: "Explore our premium detailing projects and transformations.",
    cta: "Explore Work.",
    href: "/our-work",
    image: "/images/detail-showcase/polishing-work.webp",
    alt: "Master detailer polishing a mirror-black luxury hood with a rotary polisher under studio lights",
    cursorLabel: "WORK",
  },
  {
    id: "find-studio",
    title: "Find Our Studio.",
    description: "Locate the nearest Detox Auto studio near you.",
    cta: "Find a Studio.",
    href: "/contact",
    image: "/images/detail-showcase/studio-bay.webp",
    alt: "Minimalist dark-luxury Detox Auto ceramic coating and PPF detailing studio bay",
    cursorLabel: "STUDIO",
  },
];

/**
 * Editorial showcase immediately following Services: bold italic studio
 * promise, full-width 3-car dark studio visual, and dual promotional cards.
 */
export default function DetailShowcase() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  useEffect(() => {
    registerGsap();
    const root = sectionRef.current;
    if (!root || reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".de-anim-copy", {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root,
          start: "top 90%",
          once: true,
        },
      });

      gsap.from(".de-visual-frame", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".de-visual-frame",
          start: "top 90%",
          once: true,
        },
      });

      gsap.fromTo(
        ".de-visual-img",
        { scale: 1.075 },
        {
          scale: 1,
          duration: 1.25,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".de-visual-frame",
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.from(".de-card", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".de-cards",
          start: "top 90%",
          once: true,
        },
      });
    }, root);

    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section ref={sectionRef} className="section de-section" aria-labelledby="de-heading">
      <div className="container de-container">
        <header className="de-header de-anim-copy">
          <span className="de-label">SERVICES</span>
          <p className="de-tagline">Same process and products at every studio.</p>
        </header>

        <div className="de-editorial">
          <h2 id="de-heading" className="de-heading de-anim-copy">
            <span className="de-heading-white">WHERE EVERY DETAIL </span>
            <span className="de-heading-accent">MAKES A DIFFERENCE.</span>
          </h2>
          <p className="de-desc de-anim-copy">
            Experience the art of automotive detailing. From flawless paint correction to advanced
            ceramic protection, we bring back the beauty and brilliance of your vehicle.
          </p>
        </div>

        <figure className="de-visual-frame" data-cursor-label="STUDIO">
          <div className="de-visual-media">
            <Image
              src="/images/detail-showcase/main-lineup.webp"
              alt="Two glossy black luxury SUVs flanking a vibrant emerald-green sports car inside a dark detailing studio with mirror floor reflections"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1400px) 92vw, 1280px"
              className="de-visual-img"
            />
          </div>
        </figure>

        <div className="de-cards">
          {PROMO_CARDS.map((card) => (
            <article
              key={card.id}
              className="de-card"
              data-cursor-label={card.cursorLabel}
              onMouseMove={handleCardPointerMove}
            >
              <Link
                href={card.href}
                className="de-card-media"
                tabIndex={-1}
                aria-hidden="true"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="de-card-img"
                />
              </Link>

              <div className="de-card-body">
                <div className="de-card-copy">
                  <h3 className="de-card-title">{card.title}</h3>
                  <p className="de-card-desc">{card.description}</p>
                </div>

                <Link
                  href={card.href}
                  className="btn btn-primary btn-sm de-card-cta"
                  data-magnetic
                >
                  {card.cta} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
