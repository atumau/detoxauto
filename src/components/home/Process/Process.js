"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CalendarCheck, SearchCheck, MessagesSquare, SprayCan, Wrench, BadgeCheck, KeyRound } from "lucide-react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./Process.css";

export const processSteps = [
  { icon: CalendarCheck, title: "Appointment Booking", desc: "Choose your service and slot online in under two minutes." },
  { icon: SearchCheck, title: "Vehicle Inspection", desc: "Paint, panels and cabin assessed under studio lighting." },
  { icon: MessagesSquare, title: "Service Consultation", desc: "A clear plan and quote — agreed before any work starts." },
  { icon: SprayCan, title: "Surface Preparation", desc: "Wash, decontamination and correction prep to a perfect base." },
  { icon: Wrench, title: "Professional Treatment", desc: "Film, coating or detailing applied with methodical craft." },
  { icon: BadgeCheck, title: "Final Quality Inspection", desc: "Every panel re-checked; nothing leaves half-finished." },
  { icon: KeyRound, title: "Vehicle Handover", desc: "Walkthrough, care guidance and keys returned with pride." },
];

export default function Process() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;

    registerGsap();
    const list = root.querySelector(".process-list");
    const steps = Array.from(root.querySelectorAll(".process-step"));
    const icons = Array.from(root.querySelectorAll(".process-step .step-icon"));
    const fill = root.querySelector(".process-progress-fill");

    const syncRail = () => {
      if (!list || icons.length < 2) return;
      const listRect = list.getBoundingClientRect();
      const firstRect = icons[0].getBoundingClientRect();
      const lastRect = icons[icons.length - 1].getBoundingClientRect();
      const centerX = firstRect.left - listRect.left + firstRect.width / 2;
      const topY = firstRect.top - listRect.top + firstRect.height / 2;
      const bottomY = Math.max(0, listRect.bottom - (lastRect.top + lastRect.height / 2));
      list.style.setProperty("--rail-x", `${centerX}px`);
      list.style.setProperty("--rail-top", `${topY}px`);
      list.style.setProperty("--rail-bottom", `${bottomY}px`);
    };

    syncRail();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncRail) : null;
    if (ro && list) ro.observe(list);
    window.addEventListener("resize", syncRail);

    const ctx = gsap.context(() => {
      if (!reduced && fill) {
        gsap.to(fill, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.35,
          },
        });
      }

      steps.forEach((step, idx) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });
    }, root);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", syncRail);
      ctx.revert();
    };
  }, [reduced]);

  const currentStep = processSteps[activeIdx] || processSteps[0];

  return (
    <section ref={sectionRef} id="process" className="section process-sec">
      <div className="container">
        <div className="process-layout">
          <div className="process-sticky reveal reveal-left">
            <span className="eyebrow">Our Process</span>
            <h2 className="process-title">
              EVERY DETAIL<br />HAS A <span className="t-accent">PURPOSE.</span>
            </h2>
            <p className="t-muted process-copy">
              Seven deliberate stages stand between your arrival and your handover. No step is skipped, blended or rushed.
            </p>
            <div className="process-stage-pill" aria-live="polite">
              <span className="process-stage-dot" aria-hidden="true" />
              <span>
                Stage {String(activeIdx + 1).padStart(2, "0")} / {String(processSteps.length).padStart(2, "0")}
              </span>
              <strong>{currentStep.title}</strong>
            </div>
            <div className="process-media">
              <Image
                src="/images/services/service.webp"
                alt="DETOX AUTO workshop bay with a vehicle under preparation"
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
              />
            </div>
          </div>
          <ol className="process-list">
            <span className="process-progress" aria-hidden="true">
              <span className="process-progress-fill" />
            </span>
            {processSteps.map((s, i) => (
              <li
                key={s.title}
                className="process-step"
                data-active={i === activeIdx ? "true" : "false"}
              >
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="step-icon">
                  <s.icon size={22} />
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
