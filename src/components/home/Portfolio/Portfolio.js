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
        <div className="pf-grid" data-skew>
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={cat}
              className="pf-grid-items"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {shown.map((p, i) => (
                <button
                  key={p.id + p.title}
                  type="button"
                  className="pf-card"
                  onClick={() => setLightbox(i)}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
                  }}
                  data-cursor-label="VIEW"
                  aria-label={`View ${p.title}, ${p.vehicle}`}
                >
                  <Image
                    src={p.image}
                    alt={`${p.title} — ${p.vehicle}, ${p.service}`}
                    fill
                    sizes="(max-width: 560px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  />
                  <span className="pf-shade" />
                  <span className="pf-expand"><Expand size={15} /></span>
                  <span className="pf-info">
                    <strong>{p.title}</strong>
                    <span className="t-serif-sm">{p.vehicle} · {p.service}</span>
                  </span>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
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
