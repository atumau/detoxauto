"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import BeforeAfterSlider from "@/components/common/BeforeAfterSlider/BeforeAfterSlider";
import "./BeforeAfter.css";

const examples = [
  { id: "correction", label: "Paint Correction", title: "Swirls erased. Depth restored.", image: "/images/before-after/pair-after.jpg", note: "Multi-stage machine polishing" },
  { id: "ceramic", label: "Ceramic Coating", title: "Gloss that behaves like glass.", image: "/images/before-after/ba2.jpg", note: "Signature ceramic after correction" },
  { id: "interior", label: "Interior Detailing", title: "A cabin that feels new again.", image: "/images/before-after/ba3.jpg", note: "Steam extraction & leather care" },
  { id: "exterior", label: "Exterior Detailing", title: "From tired to timed-for-delivery.", image: "/images/before-after/ba4.jpg", note: "Full exterior refresh & seal" },
];
export default function BeforeAfter() {
  const [index, setIndex] = useState(0);
  const ex = examples[index];
  const move = (d) => setIndex((i) => (i + d + examples.length) % examples.length);
  return (
    <section id="before-after" className="section before-after-sec">
      <div className="container">
        <SectionHeading eyebrow="Before & After" title={<>SEE THE DIFFERENCE. <span className="t-accent">FEEL THE FINISH.</span></>} desc="Drag the handle to compare. Illustrative imagery shows the transformation our process delivers." align="center" />
        <div className="ba-wrap reveal">
          <BeforeAfterSlider key={ex.id} image={ex.image} beforeImage={ex.before} alt={`${ex.label} before and after comparison`} />
          <div className="ba-caption">
            <div><p className="ba-caption-label">{ex.label}</p><h3>{ex.title}</h3><p className="t-muted">{ex.note}</p></div>
            <div className="ba-controls">
              <button type="button" className="ba-btn" onClick={() => move(-1)} aria-label="Previous comparison"><ChevronLeft size={20} /></button>
              <span aria-live="polite">{index + 1} / {examples.length}</span>
              <button type="button" className="ba-btn" onClick={() => move(1)} aria-label="Next comparison"><ChevronRight size={20} /></button>
            </div>
          </div>
          <div className="ba-thumbs" role="tablist" aria-label="Choose comparison">
            {examples.map((e, i) => (
              <button key={e.id} type="button" role="tab" aria-selected={i === index} className={`ba-thumb ${i === index ? "ba-thumb--active" : ""}`} onClick={() => setIndex(i)}>{e.label}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
