import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import "./legal.css";

export const metadata = { title: "Terms & Conditions", description: "Detox Auto website terms: bookings, quotations, service expectations and liability.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <>
      <section className="legal-hero grain">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} /><span aria-current="page">Terms &amp; Conditions</span></nav>
          <span className="eyebrow">Legal</span>
          <h1 data-split>Terms &amp; <span className="t-accent">Conditions.</span></h1>
          <p className="t-muted">Last updated: {new Date().getFullYear()} · {siteConfig.legalName}</p>
        </div>
      </section>
      <section className="section section--tight legal-sec">
        <div className="container legal-body">
          <h2>1. Bookings</h2>
          <p>Submitting the online booking form records a request. Your appointment is confirmed only when we contact you by your preferred method. Please arrive within 15 minutes of your slot; late arrivals may be rescheduled.</p>
          <h2>2. Quotations &amp; pricing</h2>
          <p>Prices shown as “Request a Quote” are confirmed after vehicle inspection. Final pricing depends on vehicle size, condition and selected package, and is agreed with you before work begins. No work beyond the agreed scope will be charged without your approval.</p>
          <h2>3. Vehicle care</h2>
          <p>Please remove valuables from the vehicle before your visit. While reasonable care is taken, DETOX AUTO cannot be responsible for pre-existing damage or personal items left in the vehicle.</p>
          <h2>4. Cancellations &amp; rescheduling</h2>
          <p>You may cancel or reschedule free of charge up to 12 hours before your appointment by phone or WhatsApp. Repeated no-shows may require advance confirmation for future bookings.</p>
          <h2>5. Coatings &amp; film care</h2>
          <p>Durability statements are guidance based on correct installation and recommended aftercare. Avoid harsh chemicals and automatic brush washes on coated or filmed surfaces unless advised otherwise at handover.</p>
          <h2>6. Website content</h2>
          <p>Service descriptions on this site do not constitute a warranty; specific coverage, where offered, is documented in writing at booking.</p>
          <h2>7. Contact</h2>
          <p>{siteConfig.legalName} · {siteConfig.contact.email} · {siteConfig.contact.phoneDisplay}</p>
        </div>
      </section>
    </>
  );
}
