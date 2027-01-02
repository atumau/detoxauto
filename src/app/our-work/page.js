import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight, Sparkles, ShieldCheck, Layers, Droplets } from "lucide-react";
import Portfolio from "@/components/home/Portfolio/Portfolio";
import BeforeAfter from "@/components/home/BeforeAfter/BeforeAfter";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import PageInfo from "@/components/common/PageInfo/PageInfo";
import FAQ from "@/components/home/FAQ/FAQ";
import FinalCTA from "@/components/home/FinalCTA/FinalCTA";
import "./our-work.css";

export const metadata = {
  title: "Our Work & Before/After — Indian Cars Detailed & Protected in Prayagraj",
  description:
    "Browse DETOX AUTO Prayagraj transformations and interactive before & after comparisons on Mahindra Scorpio-N, Thar, XUV700, Toyota Fortuner, Hyundai Creta & Tata Safari.",
  alternates: { canonical: "/our-work" },
};

const breakdowns = [
  {
    icon: Sparkles,
    title: "Multi-Stage Paint Correction",
    before: "Wash swirls, oxidation haze, and micro-marring under direct light.",
    after: "Optically flat clearcoat with crisp reflection and deep colour clarity.",
    href: "/services/paint-protection-film",
  },
  {
    icon: Droplets,
    title: "Ceramic & Graphene Coating",
    before: "Unprotected paint that traps water spots, road grime, and UV fade.",
    after: "Hydrophobic glass-like gloss that sheds water and eases maintenance.",
    href: "/services/ceramic-coating",
  },
  {
    icon: Layers,
    title: "Interior Deep Restoration",
    before: "Shiny, oil-saturated leather, embedded dust in vents, and stale trim.",
    after: "Matte, factory-fresh leather and sanitised surfaces throughout the cabin.",
    href: "/services/interior-exterior-detailing",
  },
  {
    icon: ShieldCheck,
    title: "Full Exterior Refresh",
    before: "Bonded iron fallout, tar specks, and dull trim from daily driving.",
    after: "Decontaminated, dressed, and sealed panels ready for handover.",
    href: "/services/premium-car-wash",
  },
];

export default function OurWorkPage() {
  return (
    <>
      <section className="page-hero grain">
        <Image src="/images/portfolio/indian-fortuner-ceramic.webp" alt="" fill priority sizes="100vw" aria-hidden="true" data-parallax="42" />
        <div className="page-hero-shade" />
        <div className="container page-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} /><span aria-current="page">Our Work</span></nav>
          <h1 data-split>THE FINISH <span className="t-accent">SPEAKS FOR ITSELF.</span></h1>
          <p>Finished vehicles, honest craft. Filter by service, tap any project to view it full-screen, and drag the studio slider to compare before &amp; after.</p>
        </div>
      </section>
      <Portfolio limit={null} showHeading={false} />
      <BeforeAfter />

      <section className="section section--tight ba-breakdown-sec">
        <div className="container">
          <SectionHeading
            eyebrow="Discipline Breakdown"
            title={<>WHAT ACTUALLY <span className="t-accent">CHANGES.</span></>}
            desc="Every transformation starts with paint-depth measurement and lighting inspection before choosing pads, coatings, or film."
          />
          <div className="ba-breakdown-grid">
            {breakdowns.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="ba-breakdown-card">
                  <span className="ba-breakdown-icon"><Icon size={20} /></span>
                  <h3>{item.title}</h3>
                  <dl className="ba-breakdown-dl">
                    <div>
                      <dt>Before</dt>
                      <dd>{item.before}</dd>
                    </div>
                    <div>
                      <dt>After</dt>
                      <dd>{item.after}</dd>
                    </div>
                  </dl>
                  <Link href={item.href} className="ba-breakdown-link">
                    Explore Service <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <PageInfo page="our-work" />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
