"use client";
import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import ImageLightbox from "@/components/common/ImageLightbox/ImageLightbox";
import "./Gallery.css";

const shots = [
  { image: "/images/before-after/ba2.webp", caption: "Ceramic coating — water behaviour" },
  { image: "/images/before-after/ba1.webp", caption: "PPF installation in progress" },
  { image: "/images/services/wash.webp", caption: "Snow-foam premium wash" },
  { image: "/images/about/team.webp", caption: "Interior detailing, cabin reset" },
  { image: "/images/hero/hero.webp", caption: "Studio delivery finish" },
  { image: "/images/services/service.webp", caption: "Workshop preparation bay" },
  { image: "/images/services/body.webp", caption: "Body shop colour matching" },
  { image: "/images/services/upgrade.webp", caption: "Upgrades & accessories fitment" },
];
export default function Gallery() {
  const [index, setIndex] = useState(null);
  const nav = (d) => setIndex((i) => (i === null ? i : (i + d + shots.length) % shots.length));
  return (
    <section id="gallery" className="section gallery-sec">
      <div className="container">
        <SectionHeading eyebrow="Gallery" title={<>INSIDE THE <span className="t-accent">STUDIO.</span></>} desc="Workshop discipline, professional equipment and finished vehicles — tap any frame to view it full-screen." />
        <div className="gallery-grid">
          {shots.map((s, i) => (
            <button key={s.caption} type="button" className={`gallery-item reveal reveal-delay-${(i % 3) + 1} ${i === 0 ? "gallery-item--tall" : ""}`} onClick={() => setIndex(i)} data-cursor-label="VIEW" aria-label={`Enlarge: ${s.caption}`}>
              <Image src={s.image} alt={s.caption} fill sizes="(max-width: 767px) 100vw, 33vw" />
              <span className="gallery-shade" />
              <span className="gallery-cap"><span>{s.caption}</span><Expand size={16} /></span>
            </button>
          ))}
        </div>
      </div>
      {index !== null && <ImageLightbox items={shots} index={index} onClose={() => setIndex(null)} onNavigate={nav} />}
    </section>
  );
}
