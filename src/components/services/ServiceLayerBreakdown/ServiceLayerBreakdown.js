"use client";
import { useState } from "react";
import { Shield, Sparkles, Droplets, Layers } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import "./ServiceLayerBreakdown.css";

const LAYERS = [
  {
    id: "topcoat",
    num: "04",
    icon: Droplets,
    title: "Hydrophobic Ceramic / Graphene Topcoat",
    spec: "110°+ Contact Angle · UV & Chemical Shield",
    desc: "Seals the outer surface with slick water-beading chemistry so mud, acid rain, and road grime rinse off effortlessly.",
  },
  {
    id: "ppf",
    num: "03",
    icon: Shield,
    title: "Self-Healing TPU Paint Protection Film",
    spec: "190–215 Microns · Heat-Activated Recovery",
    desc: "Optically clear urethane armour that absorbs stone chips, highway debris, and light swirl marks before they ever reach paint.",
  },
  {
    id: "correction",
    num: "02",
    icon: Sparkles,
    title: "Multi-Stage Paint Correction Base",
    spec: "90%+ Swirl & Haze Removal · Depth Gloss",
    desc: "Machine polishing guided by paint-depth gauges levels micro-scratches and oxidation so protection locks in true mirror clarity.",
  },
  {
    id: "clearcoat",
    num: "01",
    icon: Layers,
    title: "Factory OEM Clearcoat & Primer",
    spec: "Preserved Original Thickness",
    desc: "Our goal is zero unnecessary abrasion — keeping your factory finish intact, measurable, and protected for years.",
  },
];

export default function ServiceLayerBreakdown() {
  const [activeId, setActiveId] = useState("ppf");
  const activeLayer = LAYERS.find((l) => l.id === activeId) || LAYERS[0];

  return (
    <section className="section section--tight slb-sec" aria-label="Protection layer anatomy">
      <div className="container">
        <SectionHeading
          eyebrow="Layer Architecture"
          title={
            <>
              ANATOMY OF <span className="t-accent">STUDIO PROTECTION.</span>
            </>
          }
          desc="Select any layer below to inspect how correction, film, and ceramic chemistry stack together on your paint."
        />

        <div className="slb-grid">
          <div className="slb-stack" role="tablist" aria-label="Protection layers">
            {LAYERS.map((layer, index) => {
              const isActive = layer.id === activeId;
              const Icon = layer.icon;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`slb-layer ${isActive ? "slb-layer--active" : ""}`}
                  style={{ "--layer-offset": `${index * 10}px` }}
                  onClick={() => setActiveId(layer.id)}
                  onMouseEnter={() => setActiveId(layer.id)}
                >
                  <span className="slb-layer-num">{layer.num}</span>
                  <span className="slb-layer-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="slb-layer-meta">
                    <strong>{layer.title}</strong>
                    <small>{layer.spec}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <aside className="slb-detail glass" role="tabpanel" aria-live="polite">
            <span className="slb-detail-badge">Layer {activeLayer.num}</span>
            <h3>{activeLayer.title}</h3>
            <p className="slb-detail-spec">{activeLayer.spec}</p>
            <p className="slb-detail-desc">{activeLayer.desc}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
