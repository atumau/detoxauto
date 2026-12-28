"use client";
import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import BeforeAfterSlider from "@/components/common/BeforeAfterSlider/BeforeAfterSlider";
import ImageLightbox from "@/components/common/ImageLightbox/ImageLightbox";
import "./ServiceGallery.css";

const galleryPool = [
  { image: "/images/before-after/ba2.webp", caption: "Studio finish close-up" },
  { image: "/images/before-after/ba1.webp", caption: "Craft in progress" },
  { image: "/images/services/wash.webp", caption: "Preparation & wash" },
  { image: "/images/hero/hero.webp", caption: "Delivery-ready result" },
];
export default function ServiceGallery({ service }) {
  const [index, setIndex] = useState(null);
  const items = [{ image: service.image, caption: `${service.title} — main visual` }, ...galleryPool];
  const nav = (d) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length));
  return (
    <section className="section section--tight svc-gallery-sec">
      <div className="container">
        <SectionHeading eyebrow="Result Gallery" title={<>SEE THE <span className="t-accent">TRANSFORMATION.</span></>} desc="Drag the comparison handle, then explore larger studio frames." />
        <div className="reveal"><BeforeAfterSlider image={service.image} alt={`${service.title} before and after comparison`} /></div>
        <div className="svc-gallery">
          {items.map((it, i) => (
            <button key={it.caption + i} type="button" className="svc-shot reveal" onClick={() => setIndex(i)} aria-label={`Enlarge ${it.caption}`}>
              <Image src={it.image} alt={it.caption} fill sizes="(max-width: 767px) 100vw, 25vw" />
              <span className="svc-shot-cap"><span>{it.caption}</span><Expand size={15} /></span>
            </button>
          ))}
        </div>
      </div>
      {index !== null && <ImageLightbox items={items} index={index} onClose={() => setIndex(null)} onNavigate={nav} />}
    </section>
  );
}
