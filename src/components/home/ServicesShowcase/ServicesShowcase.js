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
 * Responsive services showcase:
 * - Desktop with fine hover: 2-column numbered editorial grid + floating velocity preview.
 * - Tablet / touch desktop: synchronized spotlight preview card + balanced 2-column index.
 * - Mobile (< 768px): single-column full-width accordion preview with smooth grid-row expand.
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
    const list = listRef.current;
    if (reduced || !section || !preview || !list) return undefined;

    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine) and (hover: hover)");
    let teardownPointer = null;

    const setupPointerPreview = () => {
      if (teardownPointer) {
        teardownPointer();
        teardownPointer = null;
      }
      if (!mq.matches) {
        gsap.set(preview, { clearProps: "all" });
        return;
      }

      gsap.set(preview, {
        xPercent: -50,
        yPercent: -58,
        scale: 0.88,
        opacity: 0,
        rotation: 0,
        transformPerspective: 900,
      });

      const xTo = gsap.quickTo(preview, "x", { duration: 0.55, ease: "power3" });
      const yTo = gsap.quickTo(preview, "y", { duration: 0.55, ease: "power3" });
      const rTo = gsap.quickTo(preview, "rotation", { duration: 0.6, ease: "power3" });
      const rxTo = gsap.quickTo(preview, "rotationX", { duration: 0.6, ease: "power3" });
      const ryTo = gsap.quickTo(preview, "rotationY", { duration: 0.6, ease: "power3" });
      let lastX = null;
      let lastY = null;

      const onMove = (e) => {
        const rect = section.getBoundingClientRect();
        xTo(e.clientX - rect.left);
        yTo(e.clientY - rect.top);
        if (lastX !== null) {
          rTo(gsap.utils.clamp(-9, 9, (e.clientX - lastX) * 0.35));
          ryTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.22));
          rxTo(gsap.utils.clamp(-7, 7, -(e.clientY - lastY) * 0.2));
        }
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const onEnter = () =>
        gsap.to(preview, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" });
      const onLeave = () =>
        gsap.to(preview, { opacity: 0, scale: 0.88, rotation: 0, duration: 0.35, ease: "power2.in" });

      section.addEventListener("mousemove", onMove);
      list.addEventListener("mouseenter", onEnter);
      list.addEventListener("mouseleave", onLeave);

      teardownPointer = () => {
        section.removeEventListener("mousemove", onMove);
        list.removeEventListener("mouseenter", onEnter);
        list.removeEventListener("mouseleave", onLeave);
        try {
          xTo.kill();
          yTo.kill();
          rTo.kill();
          rxTo.kill();
          ryTo.kill();
        } catch {
          /* noop */
        }
      };
    };

    setupPointerPreview();
    mq.addEventListener?.("change", setupPointerPreview);

    return () => {
      mq.removeEventListener?.("change", setupPointerPreview);
      if (teardownPointer) teardownPointer();
    };
  }, [reduced]);

  const activeService = services[active] || services[0];

  return (
    <section ref={sectionRef} className="section svc-list-sec" aria-label="Our services">
      <div className="container">
        {!hideHeading && (
          <SectionHeading
            eyebrow="Services"
            title={<>PRECISION CARE FOR <span className="t-accent">EVERY DETAIL.</span></>}
            desc="Ten specialist services, one studio, zero shortcuts. Select any service to preview and explore coverage, process and booking."
          />
        )}

        {/* Floating cursor preview for desktop fine-pointer hover */}
        <div className="svc-preview" ref={previewRef} aria-hidden="true">
          {services.map((s, i) => (
            <span key={s.slug} className={`svc-preview-img ${i === active ? "is-active" : ""}`}>
              <Image src={s.image} alt="" fill sizes="360px" />
            </span>
          ))}
        </div>

        {/* Active service spotlight preview for tablets and touch laptops */}
        <div className="svc-touch-spotlight reveal">
          <div className="svc-spotlight-media">
            {services.map((s, i) => (
              <span
                key={s.slug}
                className={`svc-spotlight-layer ${i === active ? "is-active" : ""}`}
                aria-hidden={i !== active}
              >
                <Image
                  src={s.image}
                  alt={i === active ? s.title : ""}
                  fill
                  sizes="(max-width: 1023px) 48vw, 42vw"
                />
              </span>
            ))}
            <span className="svc-spotlight-index">
              {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
            </span>
          </div>

          <div className="svc-spotlight-body">
            <div className="svc-spotlight-meta">
              <span className="svc-row-cat t-serif-sm">{activeService.category}</span>
              {activeService.featured && <span className="tag svc-row-tag">Featured</span>}
            </div>
            <h3 className="svc-spotlight-title">{activeService.title}</h3>
            <p className="svc-spotlight-desc">{activeService.short}</p>
            <Link
              href={`/services/${activeService.slug}`}
              className="btn btn-primary btn-sm svc-spotlight-cta"
              data-magnetic
            >
              Explore Service <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="svc-list reveal" ref={listRef}>
          {services.map((s, i) => (
            <article
              key={s.slug}
              className={`svc-row ${i === active ? "is-active" : ""}`}
              data-cursor-label="OPEN"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="svc-row-num">{String(i + 1).padStart(2, "0")}</span>

              <div className="svc-row-main">
                <div className="svc-row-meta-mobile">
                  <span className="svc-row-cat-mobile">{s.category}</span>
                  {s.featured && <span className="tag svc-row-tag-mobile">Featured</span>}
                </div>
                <Link
                  href={`/services/${s.slug}`}
                  className="svc-row-title"
                  onFocus={() => setActive(i)}
                >
                  {s.title}
                </Link>
                <p className="svc-row-desc">{s.short}</p>
              </div>

              <span className="svc-row-side">
                <span className="svc-row-cat t-serif-sm">{s.category}</span>
                {s.featured && <span className="tag svc-row-tag">Featured</span>}
                <Link
                  href={`/services/${s.slug}`}
                  className="svc-row-arrow"
                  aria-label={`Open ${s.title}`}
                  onFocus={() => setActive(i)}
                >
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </span>

              {/* Mobile full-width smooth grid accordion */}
              <div className="svc-row-expand">
                <div className="svc-row-expand-inner">
                  <span className="svc-row-media">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(max-width: 767px) 92vw, 33vw"
                    />
                  </span>
                  <div className="svc-row-expand-foot">
                    <Link
                      href={`/services/${s.slug}`}
                      className="btn btn-primary btn-sm svc-row-cta"
                    >
                      View Service <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="services-all reveal">
          <Link href="/services" className="btn btn-ghost" data-magnetic>
            View All Services <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
