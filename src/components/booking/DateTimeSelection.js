import { useMemo } from "react";
import { siteConfig } from "@/data/siteConfig";

export default function DateTimeSelection({ register, errors, watch }) {
  const days = useMemo(() => {
    const out = [];
    const cfg = siteConfig.booking;
    for (let i = cfg.minLeadDays; i <= cfg.maxLeadDays; i++) {
      const d = new Date(); d.setDate(d.getDate() + i);
      if (!cfg.workingDays.includes(d.getDay())) continue;
      out.push(d);
      if (out.length >= 18) break;
    }
    return out;
  }, []);
  const chosenDate = watch("date");
  return (
    <div>
      <h2 className="bk-step-title">Date &amp; Time</h2>
      <p className="bk-step-desc">We receive appointments Monday–Saturday. Sundays are reserved for studio deep-detailing.</p>
      <div className="field"><label>Select Date *</label>
        <div className="bk-days">
          {days.map((d) => {
            const iso = d.toISOString().slice(0, 10);
            return (
              <label key={iso} className={`bk-day ${chosenDate === iso ? "bk-day--active" : ""}`}>
                <input type="radio" value={iso} {...register("date")} />
                <span>{d.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                <strong>{d.getDate()}</strong>
                <span>{d.toLocaleDateString("en-IN", { month: "short" })}</span>
              </label>
            );
          })}
        </div>{errors.date && <span className="field-error">{errors.date.message}</span>}</div>
      <div className="field field-spaced"><label>Select Time Slot *</label>
        <div className="bk-slots">
          {siteConfig.booking.slots.map((t) => (
            <label key={t} className="bk-slot"><input type="radio" value={t} {...register("time")} /><span>{t}</span></label>
          ))}
        </div>{errors.time && <span className="field-error">{errors.time.message}</span>}</div>
    </div>
  );
}
