"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Award, Gem, Cpu, Building2, HeartHandshake, ScanEye, HandCoins, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import { siteConfig } from "@/data/siteConfig";
import "./WhyChooseUs.css";

const reasons = [
  { icon: Award, title: "Experienced professionals", desc: "Career detailers, not weekend washers — specialists in correction, film and coatings." },
  { icon: Gem, title: "Premium-grade products", desc: "Vetted films, coatings and compounds chosen for durability and finish." },
  { icon: Cpu, title: "Advanced techniques", desc: "Paint-depth metering, pattern-cut film and multi-stage correction methods." },
  { icon: Building2, title: "Professional workshop", desc: "Dust-controlled bays and studio lighting built for flawless finishes." },
  { icon: HeartHandshake, title: "Personalised care", desc: "Plans tailored to how you drive, park and value your vehicle." },
  { icon: ScanEye, title: "Attention to every detail", desc: "Edges, badges, vents and shut-lines — inspected, not overlooked." },
  { icon: HandCoins, title: "Transparent consultation", desc: "Packages and expectations agreed in writing before work begins." },
  { icon: ShieldCheck, title: "Quality-focused execution", desc: "A final inspection gate every vehicle must pass before handover." },
];
function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const start = performance.now(), dur = 1400;
      const tick = (t) => { const p = Math.min(1, (t - start) / dur); setN(Math.round(value * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{n.toLocaleString("en-IN")}{suffix}</span>;
}
export default function WhyChooseUs() {
  const handleSpot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <section className="section why-sec">
      <div className="container">
        <div className="why-top">
          <SectionHeading eyebrow="Why Detox Auto" title={<>BUILT ON CRAFT.<br /><span className="t-accent">PROVEN BY FINISH.</span></>} />
          <div className="why-media reveal" data-clip data-parallax-wrap><Image src="/images/hero/hero.webp" alt="Finished luxury vehicle gleaming under studio lights" fill data-parallax="30" sizes="(max-width: 900px) 100vw, 44vw" /></div>
        </div>
        <div className="why-grid">
          {reasons.map((r, i) => (
            <article key={r.title} className={`why-card reveal reveal-delay-${(i % 4) + 1}`} onMouseMove={handleSpot}>
              <span className="why-icon"><r.icon size={22} /></span><h3>{r.title}</h3><p>{r.desc}</p>
            </article>
          ))}
        </div>
        <dl className="why-stats reveal">
          {siteConfig.stats.map((s) => <div key={s.label}><dt><Counter value={s.value} suffix={s.suffix} /></dt><dd>{s.label}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
