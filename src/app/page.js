import Hero from "@/components/home/Hero/Hero";
import ServicesMarquee from "@/components/home/ServicesMarquee/ServicesMarquee";
import BrandIntro from "@/components/home/BrandIntro/BrandIntro";
import OurApproach from "@/components/home/OurApproach/OurApproach";
import Statement from "@/components/home/Statement/Statement";
import ServicesShowcase from "@/components/home/ServicesShowcase/ServicesShowcase";
import DetailShowcase from "@/components/home/DetailShowcase/DetailShowcase";
import DullEnd from "@/components/home/DullEnd/DullEnd";
import BeforeAfter from "@/components/home/BeforeAfter/BeforeAfter";
import Portfolio from "@/components/home/Portfolio/Portfolio";
import Gallery from "@/components/home/Gallery/Gallery";
import WhyChooseUs from "@/components/home/WhyChooseUs/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import FAQSection from "@/components/home/FAQ/FAQ";
import FinalCTA from "@/components/home/FinalCTA/FinalCTA";
import { faqs } from "@/data/faqs";
import { siteConfig } from "@/data/siteConfig";

const homeSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchemas) }} />
      <div className="home-lead-band">
        <Hero />
        <ServicesMarquee />
        <BrandIntro />
      </div>
      <OurApproach />
      <Statement />
      <ServicesShowcase />
      <DullEnd />
      <DetailShowcase />
      <BeforeAfter />
      <Portfolio limit={6} />
      <Gallery />
      <WhyChooseUs />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
