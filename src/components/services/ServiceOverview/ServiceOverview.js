import Image from "next/image";
import { Check } from "lucide-react";
import "./ServiceOverview.css";

export default function ServiceOverview({ service }) {
  return (
    <section className="section svc-overview">
      <div className="container svc-overview-grid">
        <div className="reveal reveal-left">
          <span className="eyebrow">Service Overview</span>
          <h2 className="svc-h2">{service.title} — done <span className="t-accent">properly.</span></h2>
          <p className="svc-overview-text">{service.overview}</p>
          <h3 className="svc-sub">What&apos;s included</h3>
          <ul className="svc-includes">
            {service.includes.map((item) => <li key={item}><Check size={16} /> {item}</li>)}
          </ul>
        </div>
        <div className="svc-overview-media reveal reveal-right" data-clip>
          <Image src={service.image} alt={`${service.title} in progress at DETOX AUTO studio`} width={880} height={1000} />
          <p className="svc-media-cap glass"><strong>Studio standard</strong><span>Inspected before, tested after — every time.</span></p>
        </div>
      </div>
    </section>
  );
}
