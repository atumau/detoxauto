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
          A car should turn heads before it even moves. Every panel, every edge, every reflection — considered.
        </h2>
        <div className="statement-sub reveal">
          <p>
            From paint correction and ceramic coating to PPF, interiors and bodywork, each service
            sharpens your car&apos;s character — without changing what makes it yours.
          </p>
          <Link href="/book-appointment" className="btn btn-primary" data-magnetic>
            Start Your Detail <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <div className="statement-media" data-clip data-parallax-wrap data-skew>
        <Image
          src="/images/statement/paint.jpg"
          alt="Mirror-finish black paint reflecting studio lights at DETOX AUTO"
          fill
          sizes="100vw"
          data-parallax="46"
          className="statement-img"
        />
        <span className="statement-media-tag glass"><strong>Finish</strong><span>Deep gloss</span></span>
      </div>
    </section>
  );
}
