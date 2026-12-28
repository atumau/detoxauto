import Image from "next/image";
import "./ImageBreak.css";

/**
 * Full-bleed cinematic image break: the workshop lineup photo drifts
 * with scroll parallax while a giant outlined word crosses the frame.
 */
export default function ImageBreak() {
  return (
    <section className="image-break" aria-label="Inside the DETOX AUTO studio" data-parallax-wrap data-skew>
      <Image
        src="/images/hero/lineup.webp"
        alt="Luxury vehicles lined up inside the DETOX AUTO studio"
        fill
        sizes="100vw"
        data-parallax="52"
        className="image-break-bg"
      />
      <div className="image-break-shade" aria-hidden="true" />
      <span className="image-break-word" data-marquee-x aria-hidden="true">
        BEYOND&nbsp;CLEAN&nbsp;—&nbsp;BEYOND&nbsp;ORDINARY&nbsp;—&nbsp;
      </span>
      <p className="image-break-cap">
        <span className="eyebrow eyebrow--silver">Inside the studio</span>
        Supercars, SUVs and daily drivers — corrected and protected under one roof.
      </p>
    </section>
  );
}
