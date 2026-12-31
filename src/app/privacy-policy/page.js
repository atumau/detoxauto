import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import "./legal.css";

export const metadata = { title: "Privacy Policy", description: "How DETOX AUTO collects, uses and protects your personal information when you book or enquire.", alternates: { canonical: "/privacy-policy" } };

export default function PrivacyPage() {
  return (
    <>
      <section className="legal-hero grain">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} /><span aria-current="page">Privacy Policy</span></nav>
          <span className="eyebrow">Legal</span>
          <h1 data-split>Privacy <span className="t-accent">Policy.</span></h1>
          <p className="t-muted">Last updated: {new Date().getFullYear()} · {siteConfig.legalName}</p>
        </div>
      </section>
      <section className="section section--tight legal-sec">
        <div className="container legal-body">
          <h2>1. Information we collect</h2>
          <p>When you book an appointment or send an enquiry we collect your name, mobile number, email address, city, vehicle details and the service requested. This information is provided by you directly through our forms.</p>
          <h2>2. How we use it</h2>
          <p>We use your details solely to respond to enquiries, confirm and manage appointments, and send service-related updates via your preferred contact method (WhatsApp, phone or email). We do not sell your personal information.</p>
          <h2>3. Sharing</h2>
          <p>Your data is shared only with service providers strictly necessary to operate bookings and communications (for example email or messaging providers), and where required by law.</p>
          <h2>4. Data retention &amp; security</h2>
          <p>We retain booking and enquiry records only as long as needed for service delivery and legitimate business records, and apply reasonable technical safeguards. Secrets and credentials are never stored in client-side code or configuration files shared publicly.</p>
          <h2>5. Cookies &amp; Consent-Gated Analytics</h2>
          <p>We ask for your consent before loading optional analytics. Only if you accept cookies do we track aggregated interaction events (such as phone call clicks, WhatsApp clicks, booking submissions, and enquiry submissions) to understand which services visitors find helpful. If you decline, no analytics scripts are loaded and no tracking events are recorded. You can clear your browser&apos;s site storage at any time to reset your preference.</p>
          <h2>6. Your rights</h2>
          <p>You may request access to, correction of, or deletion of your personal data at any time by contacting us at <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.</p>
          <h2>7. Contact</h2>
          <p>{siteConfig.legalName} · {siteConfig.contact.address.line1}, {siteConfig.contact.address.line2}, {siteConfig.contact.address.city}, {siteConfig.contact.address.state} {siteConfig.contact.address.pincode} · {siteConfig.contact.phoneDisplay}</p>
        </div>
      </section>
    </>
  );
}
