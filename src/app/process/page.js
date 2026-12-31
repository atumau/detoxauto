import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import OurApproach from "@/components/home/OurApproach/OurApproach";
import Process from "@/components/home/Process/Process";
import PageInfo from "@/components/common/PageInfo/PageInfo";
import FAQ from "@/components/home/FAQ/FAQ";
import FinalCTA from "@/components/home/FinalCTA/FinalCTA";
import "../services/services.css";

export const metadata = {
  title: "Our Car Service & Detailing Process in Prayagraj",
  description:
    "See how DETOX AUTO at Raj Marg 330, Bhadri Near Malaka, Prayagraj inspects, services, corrects, and protects every vehicle through a disciplined four-step studio workflow.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <section className="page-hero grain">
        <Image src="/images/services/service.webp" alt="" fill priority sizes="100vw" aria-hidden="true" data-parallax="42" />
        <div className="page-hero-shade" />
        <div className="container page-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <span aria-current="page">Our Process</span>
          </nav>
          <h1 data-split>INSPECT. CORRECT. <span className="t-accent">PROTECT.</span></h1>
          <p>Every vehicle follows the same measured sequence under studio lighting — never rushed, never improvised.</p>
        </div>
      </section>
      <OurApproach />
      <Process />
      <PageInfo page="process" />
      <FAQ />
      <FinalCTA />
    </>
  );
}
