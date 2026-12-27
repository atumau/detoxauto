"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import { services } from "@/data/services";
import { registerGsap, gsap } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./ServicesShowcase.css";

/**
 * Cinematic services index: numbered editorial rows. On desktop the
 * active row's photograph floats after the cursor with velocity tilt;
 * on touch screens rows expand inline with imagery.
 */
export default function ServicesShowcase({ hideHeading = false }) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const previewRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    const preview = previewRef.current;
    if (reduced || !section || !preview) return undefined;
    if (!window.matchMedia("(pointer: fine)").matches || window.innerWidth < 1024) return undefined;

    gsap.set(preview, { xPercent: -50, yPercent: -58, scale: 0.88, opacity: 0, rotate: 0 });
    const xTo = gsap.quickTo(preview, "x", { duration: 0.55, ease: "power3" });
    const yTo = gsap.quickTo(preview, "y", { duration: 0.55, ease: "power3" });
    const rTo = gsap.quickTo(preview, "rotate", { duration: 0.6, ease: "power3" });
    const rxTo = gsap.quickTo(preview, "rotationX", { duration: 0.6, ease: "power3" });
    const ryTo = gsap.quickTo(preview, "rotationY", { duration: 0.6, ease: "power3" });
    gsap.set(preview, { transformPerspective: 900 });
    let lastX = null; let lastY = null;

    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      xTo(e.clientX - rect.left);
      yTo(e.clientY - rect.top);
      if (lastX !== null) {
        rTo(gsap.utils.clamp(-9, 9, (e.clientX - lastX) * 0.35));
        ryTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.22));
        rxTo(gsap.utils.clamp(-7, 7, -(e.clientY - lastY) * 0.2));
      }
      lastX = e.clientX; lastY = e.clientY;
    };
    const onEnter = () => gsap.to(preview, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" });
    const onLeave = () => gsap.to(preview, { opacity: 0, scale: 0.88, rotate: 0, duration: 0.35, ease: "power2.in" });

    section.addEventListener("mousemove", onMove);
    listRef.current?.addEventListener("mouseenter", onEnter);
    listRef.current?.addEventListener("mouseleave", onLeave);
    return () => {
      section.removeEventListener("mousemove", onMove);
      listRef.current?.removeEventListener("mouseenter", onEnter);
      listRef.current?.removeEventListener("mouseleave", onLeave);
      try { xTo.kill(); yTo.kill(); rTo.kill(); rxTo.kill(); ryTo.kill(); } catch { /* noop */ }
    };
  }, [reduced]);

  return (
    <section ref={sectionRef} className="section svc-list-sec" aria-label="Our services">
      <div className="container">
        {!hideHeading && (
          <SectionHeading
            eyebrow="Services"
            title={<>PRECISION CARE FOR <span className="t-accent">EVERY DETAIL.</span></>}
            desc="Ten specialist services, one studio, zero shortcuts. Hover to preview, select to explore coverage, process and booking."
          />
        )}

        <div className="svc-preview" ref={previewRef} aria-hidden="true">
          {services.map((s, i) => (
            <span key={s.slug} className={`svc-preview-img ${i === active ? "is-active" : ""}`}>
              <Image src={s.image} alt="" fill sizes="400px" />
            </span>
          ))}
        </div>

        <div className="svc-list reveal" ref={listRef}>
          {services.map((s, i) => (
            <article
              key={s.slug}
              className={`svc-row ${i === active ? "is-active" : ""}`} data-cursor-label="OPEN"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="svc-row-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="svc-row-main">
                <Link
                  href={`/services/${s.slug}`}
                  className="svc-row-title"
                  onFocus={() => setActive(i)}
                  aria-label={`View ${s.title}`}
                >
                  {s.title}
                </Link>
                <p className="svc-row-desc">{s.short}</p>
                <div className="svc-row-expand">
                  <span className="svc-row-media">
                    <Image src={s.image} alt={s.title} fill sizes="(max-width: 1023px) 100vw, 33vw" />
                  </span>
                  <Link href={`/services/${s.slug}`} className="svc-row-link">View Service <ArrowUpRight size={15} /></Link>
                </div>
              </div>
              <span className="svc-row-side">
                <span className="svc-row-cat">{s.category}</span>
                {s.featured && <span className="tag svc-row-tag">Featured</span>}
                <Link href={`/services/${s.slug}`} className="svc-row-arrow" aria-label={`Open ${s.title}`} tabIndex={-1}>
                  <ArrowUpRight size={20} />
                </Link>
              </span>
            </article>
          ))}
        </div>

        <p className="services-all reveal">
          <Link href="/services" className="btn btn-ghost" data-magnetic>View All Services <ArrowRight size={16} /></Link>
        </p>
      </div>
    </section>
  );
}
