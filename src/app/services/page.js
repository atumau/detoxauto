import Image from "next/image";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Phone, Clock } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import ServicesShowcase from "@/components/home/ServicesShowcase/ServicesShowcase";
import ServiceLayerBreakdown from "@/components/services/ServiceLayerBreakdown/ServiceLayerBreakdown";
import EnquiryForm from "@/components/common/EnquiryForm/EnquiryForm";
import PageInfo from "@/components/common/PageInfo/PageInfo";
import FinalCTA from "@/components/home/FinalCTA/FinalCTA";
import { WhatsAppIcon } from "@/components/common/SocialIcons";
import { siteConfig } from "@/data/siteConfig";
import "./services.css";

export const metadata = {
  title: "Car Service, Wash, PPF & Ceramic Coating in Prayagraj",
  description:
    "Explore all ten DETOX AUTO services in Prayagraj (Raj Marg 330, Bhadri Near Malaka): periodic car service, car wash, PPF, ceramic & graphene coatings, detailing, body shop, sound damping, upgrades and accessories.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero grain">
        <Image src="/images/hero/lineup.webp" alt="" fill priority sizes="100vw" aria-hidden="true" data-parallax="42" />
        <div className="page-hero-shade" />
        <div className="container page-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} /><span aria-current="page">Services</span></nav>
          <h1 data-split>PRECISION CARE FOR <span className="t-accent">EVERY DETAIL.</span></h1>
          <p>Ten specialist services under one roof — protection, correction, detailing, repair and upgrades, finished to studio standard. Select any service below to explore coverage, process and booking.</p>
        </div>
      </section>
      <ServicesShowcase hideHeading />
      <ServiceLayerBreakdown />
      <section className="section section--tight services-enquiry">
        <div className="container services-enquiry-grid">
          <div className="reveal reveal-left services-enquiry-copy">
            <SectionHeading eyebrow="Not sure what you need?" title={<>ASK. WE&apos;LL <span className="t-accent">GUIDE YOU.</span></>} desc="Tell us your vehicle and goals — we will recommend the right level of protection or care, with a clear quotation." />
            <ul className="services-enquiry-points">
              <li><CheckCircle2 size={17} aria-hidden="true" /> <span>Honest assessment based on how you drive and park</span></li>
              <li><CheckCircle2 size={17} aria-hidden="true" /> <span>Clear comparison of PPF, ceramic and graphene options</span></li>
              <li><CheckCircle2 size={17} aria-hidden="true" /> <span>Written package recommendation with no guesswork</span></li>
            </ul>
            <div className="services-enquiry-direct">
              <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="services-direct-item">
                <Phone size={18} aria-hidden="true" />
                <div><strong>Call the Studio</strong><span>{siteConfig.contact.phoneDisplay}</span></div>
              </a>
              <a href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer" className="services-direct-item">
                <WhatsAppIcon size={18} aria-hidden="true" />
                <div><strong>WhatsApp</strong><span>Share car photos for a quick estimate</span></div>
              </a>
              <div className="services-direct-item services-direct-item--static">
                <Clock size={18} aria-hidden="true" />
                <div><strong>Studio Hours</strong><span>{siteConfig.hours[0].day}: {siteConfig.hours[0].time}</span></div>
              </div>
            </div>
          </div>
          <div className="reveal reveal-right"><EnquiryForm /></div>
        </div>
      </section>
      <PageInfo page="services" />
      <FinalCTA />
    </>
  );
}
