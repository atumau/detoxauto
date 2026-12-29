import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import ServicesShowcase from "@/components/home/ServicesShowcase/ServicesShowcase";
import EnquiryForm from "@/components/common/EnquiryForm/EnquiryForm";
import PageInfo from "@/components/common/PageInfo/PageInfo";
import FinalCTA from "@/components/home/FinalCTA/FinalCTA";
import "./services.css";

export const metadata = { title: "Our Services — PPF, Ceramic, Graphene & More", description: "Explore all ten DETOX AUTO services: paint protection film, ceramic & graphene coatings, sound damping, servicing, detailing, body shop, upgrades and accessories.", alternates: { canonical: "/services" } };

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
      <section className="section section--tight services-enquiry">
        <div className="container services-enquiry-grid">
          <div className="reveal reveal-left">
            <SectionHeading eyebrow="Not sure what you need?" title={<>ASK. WE&apos;LL <span className="t-accent">GUIDE YOU.</span></>} desc="Tell us your vehicle and goals — we will recommend the right level of protection or care, with a clear quotation." />
          </div>
          <div className="reveal reveal-right"><EnquiryForm /></div>
        </div>
      </section>
      <PageInfo page="services" />
      <FinalCTA />
    </>
  );
}
