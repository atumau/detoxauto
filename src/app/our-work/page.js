import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Portfolio from "@/components/home/Portfolio/Portfolio";
import BeforeAfter from "@/components/home/BeforeAfter/BeforeAfter";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import PageInfo from "@/components/common/PageInfo/PageInfo";
import FinalCTA from "@/components/home/FinalCTA/FinalCTA";
import "./our-work.css";

export const metadata = {
  title: "Our Work — Indian Cars Detailed & Protected in Prayagraj",
  description:
    "Browse DETOX AUTO Prayagraj transformations on Mahindra Scorpio-N, Thar, XUV700, Toyota Fortuner, Hyundai Creta & Tata Safari: PPF, ceramic & graphene coatings, correction & detailing.",
  alternates: { canonical: "/our-work" },
};

export default function OurWorkPage() {
  return (
    <>
      <section className="page-hero grain">
        <Image src="/images/portfolio/indian-fortuner-ceramic.webp" alt="" fill priority sizes="100vw" aria-hidden="true" data-parallax="42" />
        <div className="page-hero-shade" />
        <div className="container page-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} /><span aria-current="page">Our Work</span></nav>
          <h1 data-split>THE FINISH <span className="t-accent">SPEAKS FOR ITSELF.</span></h1>
          <p>Finished vehicles, honest craft. Filter by service, tap any project to view it full-screen, then compare before &amp; after.</p>
        </div>
      </section>
      <Portfolio limit={null} showHeading={false} />
      <BeforeAfter />
      <PageInfo page="our-work" />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
