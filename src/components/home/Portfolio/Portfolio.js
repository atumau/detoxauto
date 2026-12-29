"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
        {showHeading && (
          <SectionHeading
            eyebrow="Our Work"
            title={<>THE FINISH <span className="t-accent">SPEAKS FOR ITSELF.</span></>}
            desc="Real studio transformations, finished vehicles and the craft behind them. Filter by service or tap to enlarge."
          />
        )}
        <div className="pf-filters" role="group" aria-label="Filter projects">
          {portfolioCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`pf-filter ${cat === c.id ? "pf-filter--active" : ""}`}
              onClick={() => setCat(c.id)}
              aria-pressed={cat === c.id}
            >
              {c.label}
            </button>
          ))}
        </div>
        <motion.div layout className="pf-grid" data-skew>
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => {
              const isWide = shown.length >= 6 && (i % 6 === 0 || i % 6 === 5);
              return (
                <motion.button
                  key={p.id + p.title}
                  type="button"
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className={`pf-card ${isWide ? "pf-card--wide" : ""}`}
                  onClick={() => setLightbox(i)}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
                  }}
                  data-cursor-label="VIEW"
                  aria-label={`View ${p.title}, ${p.vehicle}`}
                >
                  <Image src={p.image} alt={`${p.title} — ${p.vehicle}, ${p.service}`} fill sizes="(max-width: 767px) 100vw, 33vw" />
                  <span className="pf-shade" />
                  <span className="pf-expand"><Expand size={15} /></span>
                  <span className="pf-info">
                    <strong>{p.title}</strong>
                    <span className="t-serif-sm">{p.vehicle} · {p.service}</span>
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
        {limit && (
          <p className="pf-more">
            <Link href="/our-work" className="btn btn-ghost btn-sm" data-magnetic>
              View Full Portfolio <ArrowRight size={15} />
            </Link>
          </p>
        )}
      </div>
      {lightbox !== null && (
        <ImageLightbox
          items={shown.map((p) => ({ image: p.image, caption: `${p.title} — ${p.vehicle} (${p.service})` }))}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onNavigate={nav}
        />
      )}
    </section>
  );
}
