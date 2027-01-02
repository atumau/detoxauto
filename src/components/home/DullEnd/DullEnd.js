"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./DullEnd.css";

/**
 * Sticky normal-scroll highway section ("Drive In Dull / Drive Out New"):
 * CSS `position: sticky` locks `.dullend-sticky` smoothly while scrolling through
 * `.dullend-sec`, keeping all road text completely fixed in view while:
 * - 4 center-style dashed road lines stream top -> bottom
 * - 75%-width V-formation overhead cars drive bottom -> top above all text
 * - Glowing cross-strike slices cleanly across "Drive In Dull" simultaneously.
 */
export default function DullEnd() {
  const sectionRef = useRef(null);
  const carsRef = useRef(null);
  const strikeRef = useRef(null);
  const dullTextRef = useRef(null);
  const endHereRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    const cars = carsRef.current;
    const strike = strikeRef.current;
    const dullText = dullTextRef.current;
    const endHere = endHereRef.current;

    if (reduced || !section || !cars || !strike || !dullText || !endHere) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const sticky = section.querySelector(".dullend-sticky");
      const dashes = section.querySelectorAll(".dullend-dashes");
      const glow = section.querySelector(".dullend-cars-glow");

      gsap.set(strike, { yPercent: -50, scaleX: 0, transformOrigin: "left center", force3D: true });
      gsap.set(cars, { x: 0, force3D: true });
      gsap.set(dashes, { force3D: true });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 25%",
          end: "bottom bottom",
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });

      // 1. All 4 center-style dashed road lines stream continuously top -> bottom
      tl.fromTo(
        dashes,
        { y: 0 },
        { y: 1152, ease: "none", duration: 1 },
        0
      );

      // 2. Cars travel bottom -> completely past the top edge BEFORE "bottom bottom" starts scrolling section away
      tl.fromTo(
        cars,
        {
          y: () => {
            const sh = sticky?.offsetHeight || window.innerHeight;
            const ch = cars.offsetHeight || sh * 0.65;
            return Math.round(sh * 0.5 + ch * 0.42);
          },
          scale: 0.96,
        },
        {
          y: () => {
            const sh = sticky?.offsetHeight || window.innerHeight;
            const ch = cars.offsetHeight || sh * 0.65;
            return -Math.round((sh + ch * 1.04) * 0.5 + 48);
          },
          scale: 1.02,
          ease: "none",
          duration: 0.88,
        },
        0
      );

      if (glow) {
        tl.fromTo(
          glow,
          { opacity: 0.35 },
          { opacity: 0.95, ease: "sine.inOut", duration: 0.45 },
          0.16
        );
      }

      // 3. Laser strike slices smoothly across fixed "Drive In Dull" text together with cars
      tl.fromTo(
        strike,
        { yPercent: -50, scaleX: 0 },
        { yPercent: -50, scaleX: 1, ease: "power2.inOut", duration: 0.36 },
        0.22
      )
        .fromTo(
          dullText,
          { opacity: 1 },
          { opacity: 0.34, ease: "power1.inOut", duration: 0.32 },
          0.26
        )
        .fromTo(
          endHere,
          { opacity: 0.84 },
          { opacity: 1, ease: "power2.out", duration: 0.32 },
          0.26
        );
    }, section);

    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="dull-end"
      className="dullend-sec"
      aria-labelledby="dullend-heading"
    >
      <div className="dullend-sticky">
        {/* Layer 1 (back): Wide 4-line center-dash highway */}
        <div className="dullend-road" aria-hidden="true">
          <div className="dullend-lane dullend-lane--1">
            <span className="dullend-dashes" />
          </div>
          <div className="dullend-lane dullend-lane--2">
            <span className="dullend-dashes" />
          </div>
          <div className="dullend-lane dullend-lane--3">
            <span className="dullend-dashes" />
          </div>
          <div className="dullend-lane dullend-lane--4">
            <span className="dullend-dashes" />
          </div>
        </div>

        {/* Layer 2 (middle, fixed during sticky scroll): Stationary typography */}
        <div className="container dullend-content">
          <div className="dullend-backdrop" aria-hidden="true" />
          <h2 id="dullend-heading" className="dullend-heading">
            <span className="dullend-dull">
              <span className="dullend-dull-text" ref={dullTextRef}>
                Drive In Dull
              </span>
              <span className="dullend-strike" ref={strikeRef} aria-hidden="true" />
            </span>
            <span className="dullend-endhere" ref={endHereRef}>
              Drive Out New
            </span>
          </h2>
          <p className="dullend-desc">
            Swirls, oxidation, and highway haze stop at our studio doors. Every vehicle leaves
            paint-corrected, protected, and beaming with mirror-deep clarity.
          </p>
        </div>

        {/* Layer 3 (top, above text & road): Centered 75%-width top-view convoy */}
        <div className="dullend-cars-layer" aria-hidden="true">
          <div className="dullend-cars-track" ref={carsRef}>
            <div className="dullend-cars-glow" />
            <div className="dullend-cars-img-wrap">
              <Image
                src="/images/dull-end/topdown-lineup.webp"
                alt=""
                width={1471}
                height={939}
                sizes="(max-width: 1520px) 75vw, 1140px"
                className="dullend-cars-img"
              />
            </div>
          </div>
        </div>

        <div className="dullend-vignette" aria-hidden="true" />
      </div>
    </section>
  );
}
