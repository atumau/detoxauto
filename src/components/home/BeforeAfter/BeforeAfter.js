"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import BeforeAfterSlider from "@/components/common/BeforeAfterSlider/BeforeAfterSlider";
import "./BeforeAfter.css";

const examples = [
  { id: "correction", label: "Paint Correction", title: "Swirls erased. Depth restored.", before: "/images/before-after/pair-before.webp", image: "/images/before-after/pair-after.webp", note: "Multi-stage machine polishing under studio light" },
  { id: "ceramic", label: "Ceramic Coating", title: "Gloss that behaves like glass.", before: "/images/before-after/ceramic-before.webp", image: "/images/before-after/ceramic-after.webp", note: "Signature 9H hydrophobic lock on Mahindra Scorpio-N" },
  { id: "interior", label: "Interior Detailing", title: "A cabin that feels new again.", before: "/images/before-after/interior-before.webp", image: "/images/before-after/interior-after.webp", note: "Steam extraction, pore detox & leather care" },
  { id: "exterior", label: "Exterior Detailing", title: "From highway grime to showroom.", before: "/images/before-after/exterior-before.webp", image: "/images/before-after/exterior-after.webp", note: "Full exterior decontamination & gloss seal on Mahindra Thar" },
];

export default function BeforeAfter() {
  const [index, setIndex] = useState(0);
  const ex = examples[index];
  const move = (d) => setIndex((i) => (i + d + examples.length) % examples.length);

  return (
    <section id="before-after" className="section before-after-sec">
      <div className="container">
        <SectionHeading
          eyebrow="Before & After"
          title={<>SEE THE DIFFERENCE. <span className="t-accent">FEEL THE FINISH.</span></>}
          desc="Drag the handle to compare the transformation our studio process delivers."
        />
        <div className="ba-wrap reveal">
          <div className="ba-slider-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={ex.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                style={{ height: "100%" }}
              >
                <BeforeAfterSlider image={ex.image} beforeImage={ex.before} alt={`${ex.label} before and after comparison`} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="ba-panel app-card">
            <div className="ba-thumbs" role="tablist" aria-label="Choose comparison">
              {examples.map((e, i) => (
                <button
                  key={e.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className={`ba-thumb ${i === index ? "ba-thumb--active" : ""}`}
                  onClick={() => setIndex(i)}
                >
                  {e.label}
                </button>
              ))}
            </div>

            <div className="ba-caption">
              <p className="ba-caption-label">{ex.label}</p>
              <h3>{ex.title}</h3>
              <p className="t-serif-sm ba-note">{ex.note}</p>
            </div>

            <div className="ba-panel-foot">
              <div className="ba-controls">
                <button type="button" className="ba-btn" onClick={() => move(-1)} aria-label="Previous comparison">
                  <ChevronLeft size={18} />
                </button>
                <span aria-live="polite">{String(index + 1).padStart(2, "0")} / {String(examples.length).padStart(2, "0")}</span>
                <button type="button" className="ba-btn" onClick={() => move(1)} aria-label="Next comparison">
                  <ChevronRight size={18} />
                </button>
              </div>
              <Link href="/book-appointment" className="btn btn-primary btn-sm" data-magnetic>
                Book Service <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
