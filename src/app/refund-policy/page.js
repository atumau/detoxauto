import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import "../privacy-policy/legal.css";

export const metadata = {
  title: "Refund & Cancellation Policy",
  description: "Appointment cancellation, rescheduling, and refund policy for DETOX AUTO detailing studio in Prayagraj.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <span aria-current="page">Refund &amp; Cancellation Policy</span>
          </nav>
          <h1 data-split>Refund &amp; Cancellation Policy</h1>
          <p className="t-muted">
            Draft for review · {siteConfig.legalName} ({siteConfig.contact.address.city})
          </p>
        </div>
      </section>
      <section className="section section--tight">
        <div className="container legal-body">
          <p>
            <strong>[DRAFT — PLEASE REVIEW BEFORE LAUNCH]:</strong> This policy is a working draft prepared for{" "}
            {siteConfig.legalName}. Please review and confirm the notice windows, deposit rules, and refund timelines
            before publishing live.
          </p>

          <h2>1. Online Booking &amp; Advance Payments</h2>
          <p>
            Booking requests submitted on this website do not collect any online payment. All final pricing and scope are
            confirmed after vehicle inspection and mutual agreement at the studio or via official WhatsApp/email
            quotation.
          </p>

          <h2>2. Cancellations &amp; Rescheduling</h2>
          <p>
            If you need to cancel or reschedule a confirmed appointment, please notify us at least 12 hours before your
            scheduled bay slot via phone ({siteConfig.contact.phoneDisplay}) or WhatsApp so we can reallocate the studio
            bay.
          </p>

          <h2>3. Studio-Initiated Changes</h2>
          <p>
            In the rare event that we must reschedule your appointment due to equipment maintenance, power/weather
            disruptions, or bay availability, we will contact you promptly to offer the earliest alternative slot or
            cancel without any charge.
          </p>

          <h2>4. Advance Deposits (If Applicable)</h2>
          <p>
            If a custom-order part, film roll, or advance booking deposit is agreed in writing for a specific job,
            cancellations made within the agreed notice period are eligible for a full refund or credit toward a
            rescheduled date. Custom-ordered items already procured for your vehicle may be excluded once ordered.
          </p>

          <h2>5. Service Satisfaction &amp; Inspection at Handover</h2>
          <p>
            Every vehicle undergoes a joint inspection at handover. If you notice any finish concern related to the
            work performed, please inform us before or within 48 hours of delivery so we can inspect and rectify it.
            Completed detailing, film, or coating services are non-refundable once the vehicle has been inspected and
            handed over.
          </p>

          <h2>6. Contact for Cancellations or Refunds</h2>
          <p>
            To request a cancellation, reschedule, or refund review, contact us at{" "}
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> or{" "}
            <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}>{siteConfig.contact.phoneDisplay}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
