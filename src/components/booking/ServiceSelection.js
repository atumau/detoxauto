import Image from "next/image";
import { Check } from "lucide-react";
import { services } from "@/data/services";

export default function ServiceSelection({ selected, onToggle, error }) {
  return (
    <div>
      <h2 className="bk-step-title">Select Service</h2>
      <p className="bk-step-desc">Choose one or more services. You can mix protection, detailing and servicing in a single visit.</p>
      {error && <p className="field-error bk-error" role="alert">{error}</p>}
      <div className="bk-service-grid">
        {services.map((s) => {
          const active = selected.includes(s.slug);
          return (
            <button key={s.slug} type="button" className={`bk-service ${active ? "bk-service--active" : ""}`} onClick={() => onToggle(s.slug)} aria-pressed={active}>
              <span className="bk-service-media"><Image src={s.image} alt="" fill sizes="200px" /></span>
              <span className="bk-service-body"><strong>{s.title}</strong><span>{s.short}</span></span>
              <span className="bk-check" aria-hidden="true">{active && <Check size={15} />}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
