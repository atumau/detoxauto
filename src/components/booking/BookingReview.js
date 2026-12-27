import { Pencil } from "lucide-react";
import { services } from "@/data/services";
import { bookingPackages } from "@/lib/validation";

export default function BookingReview({ data, onEdit, register, errors }) {
  const pkgLabel = (() => {
    if (!data.packageId) return "—";
    const [slug, id] = data.packageId.split(":");
    const p = (bookingPackages[slug] || []).find((x) => x.id === id);
    const s = services.find((x) => x.slug === slug);
    return p ? `${s?.title || ""} — ${p.name} (${p.duration})` : data.packageId;
  })();
  const rows = [
    { label: "Services", value: (data.services || []).map((s) => services.find((x) => x.slug === s)?.title).filter(Boolean).join(", "), step: 0 },
    { label: "Vehicle", value: `${data.year || ""} ${data.brand || ""} ${data.model || ""} · ${data.vehicleType || ""} · ${data.fuel || ""}${data.registration ? ` · ${data.registration}` : ""}`, step: 1 },
    { label: "Package", value: pkgLabel, step: 2 },
    { label: "Appointment", value: `${data.date || ""} at ${data.time || ""}`, step: 3 },
    { label: "Customer", value: `${data.fullName || ""} · ${data.mobile || ""} · ${data.email || ""} · ${data.city || ""} (prefers ${data.contactMethod || ""})`, step: 4 },
  ];
  return (
    <div>
      <h2 className="bk-step-title">Review &amp; Confirm</h2>
      <p className="bk-step-desc">Check everything below. You can jump back to any step to make changes.</p>
      <div className="bk-review">
        {rows.map((r) => (
          <div key={r.label} className="bk-review-row">
            <div><span className="bk-review-label">{r.label}</span><p>{r.value || "—"}</p></div>
            <button type="button" className="bk-edit" onClick={() => onEdit(r.step)}><Pencil size={14} /> Edit</button>
          </div>
        ))}
        {data.additional && <div className="bk-review-row"><div><span className="bk-review-label">Additional Requirements</span><p>{data.additional}</p></div></div>}
      </div>
      <label className="consent">
        <input type="checkbox" {...register("consent")} />
        <span>I agree to the <a href="/terms" target="_blank" rel="noreferrer">Terms &amp; Conditions</a> and confirm my details are correct. DETOX AUTO will contact me to confirm this appointment.</span>
      </label>
      {errors.consent && <span className="field-error" role="alert">{errors.consent.message}</span>}
    </div>
  );
}
