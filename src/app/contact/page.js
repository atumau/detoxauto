import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone, Mail, MapPin, Clock, CalendarCheck } from "lucide-react";
import EnquiryForm from "@/components/common/EnquiryForm/EnquiryForm";
import FAQAccordion from "@/components/common/FAQAccordion/FAQAccordion";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import PageInfo from "@/components/common/PageInfo/PageInfo";
import { faqs } from "@/data/faqs";
import { InstagramIcon, FacebookIcon, YoutubeIcon, WhatsAppIcon } from "@/components/common/SocialIcons";
import { siteConfig } from "@/data/siteConfig";
import "./contact.css";

export const metadata = {
  title: "Contact DETOX AUTO Prayagraj — Shree Ram Chauraha, Raj Marg 330",
  description:
    "Visit DETOX AUTO at Shree Ram Chauraha, Raj Marg 330, Bhadri Near Malaka, Prayagraj or call +91 70074 76918. Open Monday–Saturday 10:00–19:00 for car service, wash, PPF & detailing.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const c = siteConfig.contact;
  const addr = `${c.address.line1}, ${c.address.line2}, ${c.address.city}, ${c.address.state} ${c.address.pincode}`;
  const hasSocial = Boolean(siteConfig.social.instagram || siteConfig.social.facebook || siteConfig.social.youtube);
  return (
    <>
      <section className="page-hero grain">
        <Image src="/images/hero/hero.webp" alt="" fill priority sizes="100vw" aria-hidden="true" data-parallax="42" />
        <div className="page-hero-shade" />
        <div className="container page-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} /><span aria-current="page">Contact</span></nav>
          <h1 data-split>LET&apos;S TALK <span className="t-accent">ABOUT YOUR CAR.</span></h1>
          <p>Call, message or visit the studio. Tell us your vehicle and what it needs — we reply with honest guidance and a clear quotation.</p>
        </div>
      </section>

      <section className="section section--tight contact-main-sec">
        <div className="container contact-grid">
          <div className="reveal reveal-left">
            <SectionHeading eyebrow="Get In Touch" title={<>WE&apos;RE <span className="t-accent">LISTENING.</span></>} />
            <div className="contact-cards">
              <a className="contact-card" href={`tel:${c.phone.replace(/\s/g, "")}`}><Phone size={22} /><div><strong>Call us</strong><span>{c.phoneDisplay}</span></div></a>
              <a className="contact-card" href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon size={22} /><div><strong>WhatsApp</strong><span>Fastest response</span></div></a>
              <a className="contact-card" href={`mailto:${c.email}`}><Mail size={22} /><div><strong>Email</strong><span>{c.email}</span></div></a>
              <a className="contact-card" href={c.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={22} /><div><strong>Studio</strong><span>{addr}</span></div></a>
              <div className="contact-card contact-card--static"><Clock size={22} /><div><strong>Opening Hours</strong>{siteConfig.hours.map((h) => <span key={h.day}>{h.day}: {h.time}</span>)}</div></div>
            </div>
            {hasSocial && (
              <div className="contact-social">
                {siteConfig.social.instagram && <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon size={18} /></a>}
                {siteConfig.social.facebook && <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon size={18} /></a>}
                {siteConfig.social.youtube && <a href={siteConfig.social.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><YoutubeIcon size={18} /></a>}
              </div>
            )}
          </div>
          <div className="reveal reveal-right">
            <h3 className="contact-form-title">Send an enquiry</h3>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="section section--tight contact-map-sec">
        <div className="container">
          <SectionHeading eyebrow="Find Us" title={<>VISIT THE <span className="t-accent">STUDIO.</span></>} />
          <div className="map-frame reveal">
            {c.mapsEmbed ? (
              <iframe title="DETOX AUTO location map" src={c.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            ) : (
              <div className="map-fallback">
                <MapPin size={36} />
                <p>{addr}</p>
                <a className="btn btn-primary" href={c.mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section section--tight contact-cta-sec">
        <div className="container contact-cta reveal">
          <div>
            <h2>Prefer to book straight away?</h2>
            <p>Pick a package, date and time online — we confirm personally on WhatsApp or phone.</p>
          </div>
          <div className="contact-cta-btns">
            <Link href="/book-appointment" className="btn btn-primary" data-magnetic><CalendarCheck size={16} /> Book Appointment</Link>
            <a href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost" data-magnetic><WhatsAppIcon size={16} /> WhatsApp Us</a>
          </div>
        </div>
      </section>

      <PageInfo page="contact" />

      <section className="section section--tight contact-faq-sec">
        <div className="container contact-faq">
          <SectionHeading eyebrow="FAQ" title={<>QUICK <span className="t-accent">ANSWERS.</span></>} />
          <FAQAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}
