"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Expand, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import ImageLightbox from "@/components/common/ImageLightbox/ImageLightbox";
import { portfolio, portfolioCategories } from "@/data/portfolio";
import "./Portfolio.css";

export default function Portfolio({ limit = 6, showHeading = true }) {
  const [cat, setCat] = useState("all");
  const [lightbox, setLightbox] = useState(null);
  const filtered = useMemo(() => portfolio.filter((p) => cat === "all" || p.category === cat), [cat]);
  const shown = limit ? filtered.slice(0, limit) : filtered;
  const nav = (d) => setLightbox((i) => (i === null ? i : (i + d + shown.length) % shown.length));
  return (
    <section className="section portfolio-sec" aria-label="Our work portfolio">
      <div className="container">
        {showHeading && <SectionHeading eyebrow="Our Work &amp; Gallery" title={<>THE FINISH <span className="t-accent">SPEAKS FOR ITSELF.</span></>} desc="Real studio transformations, workshop craft and finished vehicles. Filter by service or tap any frame to enlarge." />}
        <div className="pf-filters" role="group" aria-label="Filter projects">
          {portfolioCategories.map((c) => (
            <button key={c.id} type="button" className={`pf-filter ${cat === c.id ? "pf-filter--active" : ""}`} onClick={() => setCat(c.id)} aria-pressed={cat === c.id}>{c.label}</button>
          ))}
        </div>
        <div className="pf-grid">
          {shown.map((p, i) => (
            <motion.button key={p.id + p.title} type="button" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .35, ease: [0.22, 1, 0.36, 1] }} className={`pf-card ${i % 5 === 0 ? "pf-card--wide" : ""}`} onClick={() => setLightbox(i)} data-cursor-label="VIEW" aria-label={`${p.title}, ${p.vehicle}`}>
              <Image src={p.image} alt={`${p.title} — ${p.vehicle}, ${p.service}`} fill sizes="(max-width: 767px) 100vw, 33vw" />
              <span className="pf-shade" />
              <span className="pf-expand"><Expand size={16} /></span>
              <span className="pf-info"><strong>{p.title}</strong><span>{p.vehicle} · {p.service}</span></span>
            </motion.button>
          ))}
        </div>
        {limit && <p className="pf-more"><Link href="/our-work" className="btn btn-ghost">View Full Portfolio <ArrowRight size={16} /></Link></p>}
      </div>
      {lightbox !== null && <ImageLightbox items={shown.map((p) => ({ image: p.image, caption: `${p.title} — ${p.vehicle} (${p.service})` }))} index={lightbox} onClose={() => setLightbox(null)} onNavigate={nav} />}
    </section>
  );
}
