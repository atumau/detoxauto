import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./Statement.css";

/**
 * Cinematic statement break (reference-style): a giant line of type
 * that fills in word-by-word as it scrolls, above a full-bleed
 * clip-revealed paint close-up with parallax.
 */
export default function Statement() {
  return (
    <section className="statement-sec" aria-label="The DETOX AUTO statement">
      <div className="container statement-inner">
        <p className="eyebrow reveal">The Detox Standard</p>
        <h2 className="statement-text" data-scrub-words>
          True automotive care shows in the quiet details — clean edges, balanced gloss and protection built for Indian roads.
        </h2>
        <div className="statement-sub reveal">
          <p>
            Whether your car needs multi-stage paint correction, ceramic or graphene protection, PPF,
            or cabin restoration, we focus on lasting finish quality over rushed turnarounds.
          </p>
          <Link href="/book-appointment" className="btn btn-primary" data-magnetic>
            Start Your Detail <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <div className="statement-media" data-clip data-parallax-wrap data-skew>
        <Image
          src="/images/hero/lineup.jpg"
          alt="Luxury vehicles lined up inside the DETOX AUTO studio"
          fill
          sizes="100vw"
          data-parallax="46"
          className="statement-img"
        />
        <span className="statement-word" data-marquee-x aria-hidden="true">
          BEYOND&nbsp;CLEAN&nbsp;—&nbsp;BEYOND&nbsp;ORDINARY&nbsp;—&nbsp;
        </span>
        <span className="statement-media-tag glass">
          <strong>Inside the studio</strong>
          <span>Supercars, SUVs &amp; daily drivers</span>
        </span>
      </div>
    </section>
  );
}
