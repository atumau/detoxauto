import Link from "next/link";
import { services } from "@/data/services";
import "./ServicesMarquee.css";

function MarqueeItems({ prefix }) {
  return services.map((s, idx) => (
    <Link
      key={`${prefix}-${s.slug}`}
      href={`/services/${s.slug}`}
      className="svc-mq-item"
      tabIndex={prefix === "b" ? -1 : 0}
      aria-hidden={prefix === "b" ? true : undefined}
    >
      <span className="svc-mq-num">{String(idx + 1).padStart(2, "0")}</span>
      <span className="svc-mq-title">{s.title}</span>
      <span className="svc-mq-cat">{s.category}</span>
      <span className="svc-mq-sep" aria-hidden="true" />
    </Link>
  ));
}

export default function ServicesMarquee() {
  return (
    <section className="svc-mq" aria-label="Services overview">
      <div className="svc-mq-viewport">
        <div className="svc-mq-track">
          <MarqueeItems prefix="a" />
          <MarqueeItems prefix="b" />
        </div>
      </div>
    </section>
  );
}
