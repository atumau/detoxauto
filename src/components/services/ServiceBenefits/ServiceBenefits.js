import { Sparkle } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import "./ServiceBenefits.css";

export default function ServiceBenefits({ service }) {
  return (
    <section className="section section--tight svc-benefits">
      <div className="container">
        <SectionHeading eyebrow="Benefits" title={<>WHY IT <span className="t-accent">MATTERS.</span></>} />
        <div className="svc-benefits-grid">
          {service.benefits.map((b, i) => (
            <article key={b.title} className={`svc-benefit reveal reveal-delay-${(i % 4) + 1}`}>
              <span className="svc-benefit-num">{String(i + 1).padStart(2, "0")}</span>
              <Sparkle size={18} className="svc-benefit-ic" aria-hidden="true" />
              <h3>{b.title}</h3><p>{b.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
