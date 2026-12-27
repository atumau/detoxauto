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
          A car should turn heads before it even moves. Every panel, every edge, every reflection — considered.
        </h2>
        <div className="statement-sub reveal">
          <p>
            From paint correction and ceramic coating to PPF, interiors and bodywork, each service
            sharpens your car&apos;s character — without changing what makes it yours.
          </p>
          <Link href="/book-appointment" className="btn btn-primary btn-sm" data-magnetic>
            Start Your Detail <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <div className="container">
        <div className="statement-media" data-clip data-parallax-wrap data-skew>
          <Image
            src="/images/statement/paint.jpg"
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
