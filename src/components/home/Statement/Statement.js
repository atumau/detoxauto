import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./Statement.css";

/**
 * Cinematic statement break: a giant line of type that fills in
 * word-by-word as it scrolls, above a compact clip-revealed paint close-up.
 */
export default function Statement() {
  return (
    <section className="statement-sec" aria-label="The DETOX AUTO statement">
      <div className="container statement-inner">
        <p className="eyebrow reveal" data-scramble>The Detox Standard</p>
        <h2 className="statement-text" data-scrub-words>
          EVERY DETAIL MAKES THE DIFFERENCE.
        </h2>
        <div className="statement-sub reveal">
          <p>
            A car should turn heads before it even moves. Every panel, every edge, every reflection —
            sharpened through inspection, correction and lasting protection.
          </p>
          <Link href="/book-appointment" className="btn btn-primary btn-sm" data-magnetic>
            Start Your Detail <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <div className="container">
        <div className="statement-media" data-clip data-parallax-wrap data-skew>
          <Image
            src="/images/hero/lineup.webp"
            alt="Mirror-finish black paint reflecting studio lights at DETOX AUTO"
            fill
            sizes="100vw"
            data-parallax="36"
            className="statement-img"
          />
          <span className="statement-media-tag glass"><strong>Finish</strong><span className="t-serif-sm">Deep studio gloss</span></span>
        </div>
      </div>
    </section>
  );
}
