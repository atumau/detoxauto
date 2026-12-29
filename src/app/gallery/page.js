"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Expand } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import ImageLightbox from "@/components/common/ImageLightbox/ImageLightbox";
import PageInfo from "@/components/common/PageInfo/PageInfo";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import FinalCTA from "@/components/home/FinalCTA/FinalCTA";
import "./gallery.css";

const GALLERY_ITEMS = [
  { image: "/images/hero/hero.webp", caption: "Studio delivery finish — mirror gloss", category: "Detailing" },
  { image: "/images/hero/lineup.webp", caption: "Studio bay lineup — SUVs & performance cars", category: "Workshop" },
  { image: "/images/services/ppf.webp", caption: "Paint protection film installation", category: "Protection" },
  { image: "/images/before-after/ba1.webp", caption: "Fender edge-wrapped PPF precision", category: "Protection" },
  { image: "/images/services/ceramic.webp", caption: "Ceramic coating hydrophobic beading", category: "Coating" },
  { image: "/images/before-after/ba2.webp", caption: "High-contact water beading test", category: "Coating" },
  { image: "/images/services/graphene.webp", caption: "Graphene-coated dark clearcoat depth", category: "Coating" },
  { image: "/images/about/team.webp", caption: "Interior cabin & leather refinement", category: "Detailing" },
  { image: "/images/services/wash.webp", caption: "pH-neutral snow-foam pre-wash", category: "Detailing" },
  { image: "/images/services/service.webp", caption: "Multi-brand inspection & service bay", category: "Workshop" },
  { image: "/images/services/body.webp", caption: "Controlled paint booth & colour match", category: "Workshop" },
  { image: "/images/services/upgrade.webp", caption: "OEM-style cabin & infotainment fitment", category: "Workshop" },
];

const CATEGORIES = ["All", "Protection", "Coating", "Detailing", "Workshop"];

export default function GalleryPage() {
  const [cat, setCat] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered = useMemo(
    () => (cat === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === cat)),
    [cat]
  );

  const nav = (dir) =>
    setLightbox((i) => (i === null ? i : (i + dir + filtered.length) % filtered.length));

  return (
    <>
      <section className="page-hero grain">
        <Image src="/images/hero/lineup.webp" alt="" fill priority sizes="100vw" aria-hidden="true" data-parallax="42" />
        <div className="page-hero-shade" />
        <div className="container page-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <span aria-current="page">Gallery</span>
          </nav>
          <h1 data-split>INSIDE THE <span className="t-accent">STUDIO.</span></h1>
          <p>A closer look at our Prayagraj bays, film installations, ceramic finishes, and hand-detailed deliveries.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Studio Gallery"
            title={<>CRAFT IN <span className="t-accent">EVERY FRAME.</span></>}
            desc="Filter by discipline or select any photograph to inspect it full-screen."
          />

          <div className="gal-filters" role="group" aria-label="Filter gallery">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`pf-filter ${cat === c ? "pf-filter--active" : ""}`}
                onClick={() => {
                  setCat(c);
                  setLightbox(null);
                }}
                aria-pressed={cat === c}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="gal-grid" data-skew>
            {filtered.map((item, idx) => (
              <button
                key={item.caption}
                type="button"
                className={`gal-card ${idx % 5 === 0 ? "gal-card--wide" : ""}`}
                onClick={() => setLightbox(idx)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
                }}
                data-cursor-label="VIEW"
              >
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                />
                <span className="gal-shade" aria-hidden="true" />
                <span className="gal-expand" aria-hidden="true">
                  <Expand size={16} />
                </span>
                <span className="gal-cap">
                  <small>{item.category}</small>
                  <strong>{item.caption}</strong>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <ImageLightbox
          items={filtered}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onNavigate={nav}
        />
      )}

      <PageInfo page="gallery" />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
