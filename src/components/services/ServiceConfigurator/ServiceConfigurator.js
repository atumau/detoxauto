"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, Minus, CalendarCheck } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import { siteConfig } from "@/data/siteConfig";
import "./ServiceConfigurator.css";

const VEHICLE_TYPES = [
  { id: "Hatchback", label: "Hatchback", bookingValue: "Hatchback" },
  { id: "Sedan", label: "Sedan", bookingValue: "Sedan" },
  { id: "SUV", label: "SUV", bookingValue: "SUV" },
  { id: "Luxury", label: "Luxury", bookingValue: "Luxury Car" },
];

export default function ServiceConfigurator({ service }) {
  const [vehicle, setVehicle] = useState(VEHICLE_TYPES[1]); // Sedan default
  const inc = service.includes || [];

  const rows = [
    { feature: "Studio lighting & surface inspection", basic: true, premium: true, ultimate: true },
    { feature: inc[0] || "Core surface preparation", basic: true, premium: true, ultimate: true },
    { feature: inc[1] || "Primary treatment application", basic: true, premium: true, ultimate: true },
    { feature: inc[2] || "Multi-stage refinement & finishing", basic: false, premium: true, ultimate: true },
    { feature: inc[3] || "Extended edge & trim coverage", basic: false, premium: true, ultimate: true },
    { feature: inc[4] || "Top-coat seal & aftercare kit guidance", basic: false, premium: false, ultimate: true },
  ];

  const tiers = [
    { key: "Basic", desc: "Essential care for daily-driven vehicles", featured: false },
    { key: "Premium", desc: "Balanced depth, refinement & coverage", featured: true },
    { key: "Ultimate", desc: "Full-scope studio protection & finish", featured: false },
  ];

  const buildBookingHref = (tier) => {
    const q = new URLSearchParams({
      service: service.slug,
      vehicleType: vehicle.bookingValue,
    });
    if (tier) q.set("tier", tier);
    return `/book-appointment?${q.toString()}`;
  };

  return (
    <section className="section section--tight svc-config-sec" aria-label="Vehicle selector and package comparison">
      <div className="container">
        <SectionHeading
          eyebrow="Tailored To Your Car"
          title={<>CHOOSE YOUR <span className="t-accent">VEHICLE &amp; TIER.</span></>}
          desc="Select your vehicle category to pre-fill your booking request, then compare package inclusions."
        />

        <div className="svc-vtype-bar reveal" role="group" aria-label="Select vehicle type">
          <span className="svc-vtype-label">Vehicle Type:</span>
          <div className="svc-vtype-pills">
            {VEHICLE_TYPES.map((vt) => (
              <button
                key={vt.id}
                type="button"
                className={`svc-vtype-btn ${vehicle.id === vt.id ? "is-active" : ""}`}
                onClick={() => setVehicle(vt)}
                aria-pressed={vehicle.id === vt.id}
              >
                {vt.label}
              </button>
            ))}
          </div>
          <Link href={buildBookingHref("")} className="btn btn-primary btn-sm svc-vtype-cta">
            <CalendarCheck size={15} /> Book for {vehicle.label}
          </Link>
        </div>

        <div className="svc-compare-wrap reveal">
          <table className="svc-compare-table">
            <thead>
              <tr>
                <th scope="col">What&apos;s Included ({vehicle.label})</th>
                {tiers.map((t) => (
                  <th key={t.key} scope="col" className={t.featured ? "is-featured" : ""}>
                    <span className="svc-tier-name">{t.key}</span>
                    <span className="svc-tier-desc">{t.desc}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.feature}>
                  <th scope="row">{r.feature}</th>
                  <td>{r.basic ? <Check size={18} className="svc-inc-yes" aria-label="Included" /> : <Minus size={16} className="svc-inc-no" aria-label="Not included" />}</td>
                  <td className="is-featured">{r.premium ? <Check size={18} className="svc-inc-yes" aria-label="Included" /> : <Minus size={16} className="svc-inc-no" aria-label="Not included" />}</td>
                  <td>{r.ultimate ? <Check size={18} className="svc-inc-yes" aria-label="Included" /> : <Minus size={16} className="svc-inc-no" aria-label="Not included" />}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Estimate</th>
                {tiers.map((t) => (
                  <td key={t.key} className={t.featured ? "is-featured" : ""}>
                    <Link href={buildBookingHref(t.key)} className={`btn btn-sm ${t.featured ? "btn-primary" : "btn-ghost"}`}>
                      {siteConfig.pricingEnabled ? `Select ${t.key}` : "Request a Quote"}
                    </Link>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}
