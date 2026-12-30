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
import WhyChooseUs from "@/components/home/WhyChooseUs/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import FAQSection from "@/components/home/FAQ/FAQ";
import FinalCTA from "@/components/home/FinalCTA/FinalCTA";

export default function HomePage() {
  return (
    <>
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
      <WhyChooseUs />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
