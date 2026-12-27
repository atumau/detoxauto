import Hero from "@/components/home/Hero/Hero";
import BrandIntro from "@/components/home/BrandIntro/BrandIntro";
import BrandMarquee from "@/components/home/BrandMarquee/BrandMarquee";
import OurApproach from "@/components/home/OurApproach/OurApproach";
import Statement from "@/components/home/Statement/Statement";
import ServicesShowcase from "@/components/home/ServicesShowcase/ServicesShowcase";
import FeaturedService from "@/components/home/FeaturedService/FeaturedService";
import BeforeAfter from "@/components/home/BeforeAfter/BeforeAfter";
import Portfolio from "@/components/home/Portfolio/Portfolio";
import Process from "@/components/home/Process/Process";
import WhyChooseUs from "@/components/home/WhyChooseUs/WhyChooseUs";
import Gallery from "@/components/home/Gallery/Gallery";
import ImageBreak from "@/components/home/ImageBreak/ImageBreak";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import FAQSection from "@/components/home/FAQ/FAQ";
import FinalCTA from "@/components/home/FinalCTA/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <BrandMarquee />
      <OurApproach />
      <Statement />
      <ServicesShowcase />
      <FeaturedService />
      <BeforeAfter />
      <Portfolio limit={6} />
      <Process />
      <WhyChooseUs />
      <Gallery />
      <ImageBreak />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
