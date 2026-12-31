"use client";
import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import BeforeAfterSlider from "@/components/common/BeforeAfterSlider/BeforeAfterSlider";
import ImageLightbox from "@/components/common/ImageLightbox/ImageLightbox";
import "./ServiceGallery.css";

const galleryPool = [
  { image: "/images/before-after/ceramic-after.webp", caption: "9H ceramic hydrophobic beading" },
  { image: "/images/before-after/ba1.webp", caption: "Craft in progress" },
  { image: "/images/before-after/interior-after.webp", caption: "Cabin & leather restoration" },
  { image: "/images/before-after/exterior-after.webp", caption: "Delivery-ready studio result" },
];

function getBeforeAfterPair(slug, fallbackImage) {
  if (slug === "ceramic-coating" || slug === "graphene-coating") {
    return { before: "/images/before-after/ceramic-before.webp", after: "/images/before-after/ceramic-after.webp" };
  }
  if (slug === "interior-exterior-detailing" || slug === "sound-damping" || slug === "accessories" || slug === "car-upgrades") {
    return { before: "/images/before-after/interior-before.webp", after: "/images/before-after/interior-after.webp" };
  }
  if (slug === "premium-car-wash" || slug === "periodic-car-service" || slug === "body-shop") {
    return { before: "/images/before-after/exterior-before.webp", after: "/images/before-after/exterior-after.webp" };
  }
  return { before: "/images/before-after/pair-before.webp", after: fallbackImage || "/images/before-after/pair-after.webp" };
}

export default function ServiceGallery({ service }) {
  const [index, setIndex] = useState(null);
  const pair = getBeforeAfterPair(service.slug, service.image);
  const items = [{ image: service.image, caption: `${service.title} — main visual` }, ...galleryPool];
  const nav = (d) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length));
  return (
    <section className="section section--tight svc-gallery-sec">
      <div className="container">
        <SectionHeading eyebrow="Result Gallery" title={<>SEE THE <span className="t-accent">TRANSFORMATION.</span></>} desc="Drag the comparison handle, then explore larger studio frames." />
        <div className="reveal"><BeforeAfterSlider image={pair.after} beforeImage={pair.before} alt={`${service.title} before and after comparison`} /></div>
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
