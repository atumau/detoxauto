import { Clock3, Check } from "lucide-react";
import { bookingPackages } from "@/lib/validation";
import { services } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

export default function PackageSelection({ selectedServices, register, errors }) {
  const groups = selectedServices.map((slug) => ({ service: services.find((s) => s.slug === slug), pkgs: bookingPackages[slug] || [] })).filter((g) => g.service);
  return (
    <div>
      <h2 className="bk-step-title">Select Package</h2>
      <p className="bk-step-desc">{siteConfig.pricingEnabled ? "Choose the package that fits your vehicle." : "Pricing is confirmed on quotation — choose the level of care and we will confirm exact pricing before work begins."}</p>
      {errors.packageId && <p className="field-error bk-error" role="alert">{errors.packageId.message}</p>}
      {groups.map((g) => (
        <div key={g.service.slug} className="bk-pkg-group">
          <h3>{g.service.title}</h3>
          <div className="bk-pkg-grid">
            {g.pkgs.map((p) => (
              <label key={p.id} className="bk-pkg">
                <input type="radio" value={`${g.service.slug}:${p.id}`} {...register("packageId")} />
                <span className="bk-pkg-body">
                  <strong>{p.name}</strong><span className="bk-pkg-desc">{p.desc}</span>
                  <span className="bk-pkg-meta"><Clock3 size={14} /> {p.duration} · {siteConfig.pricingEnabled && p.price ? `${siteConfig.currencySymbol}${p.price}` : "Request a Quote"}</span>
                  <span className="bk-pkg-inc">{p.includes.map((x) => <span key={x}><Check size={13} /> {x}</span>)}</span>
                </span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
