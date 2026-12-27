import { notFound } from "next/navigation";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import ServiceHero from "@/components/services/ServiceHero/ServiceHero";
import ServiceOverview from "@/components/services/ServiceOverview/ServiceOverview";
import ServiceBenefits from "@/components/services/ServiceBenefits/ServiceBenefits";
import ServiceProcess from "@/components/services/ServiceProcess/ServiceProcess";
import ServiceGallery from "@/components/services/ServiceGallery/ServiceGallery";
import RelatedServices from "@/components/services/RelatedServices/RelatedServices";
import StickyServiceBar from "@/components/services/StickyServiceBar/StickyServiceBar";
import FAQAccordion from "@/components/common/FAQAccordion/FAQAccordion";
import EnquiryForm from "@/components/common/EnquiryForm/EnquiryForm";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import { services, getServiceBySlug } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import "./service-detail.css";

export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) return {};
  return {
    title: `${s.title} — DETOX AUTO`,
    description: s.short,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.title} | DETOX AUTO`, description: s.short, url: `${siteConfig.url}/services/${s.slug}`, images: [{ url: s.image, alt: s.title }] },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
    { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
    { "@type": "ListItem", position: 3, name: service.title, item: `${siteConfig.url}/services/${service.slug}` },
  ]};
  const svcSchema = { "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.short, provider: { "@type": "AutoRepair", name: siteConfig.legalName }, areaServed: siteConfig.contact.address.city, url: `${siteConfig.url}/services/${service.slug}` };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([crumbs, svcSchema]) }} />
      <ServiceHero service={service} />
      <ServiceOverview service={service} />
      <ServiceBenefits service={service} />
      <ServiceProcess service={service} />
      <ServiceGallery service={service} />
      <section className="section section--tight svc-faq-sec">
        <div className="container svc-faq-grid">
          <div className="reveal reveal-left">
            <SectionHeading eyebrow="FAQs" title={<>{service.title.toUpperCase()} <span className="t-accent">QUESTIONS.</span></>} />
            <FAQAccordion items={service.faqs} />
          </div>
          <div className="reveal reveal-right" id="enquire">
            <h3 className="svc-enquiry-title">Request a quote</h3>
            <EnquiryForm defaultService={service.title} />
          </div>
        </div>
      </section>
      <RelatedServices slugs={service.related} />
      <StickyServiceBar service={service} />
      <section className="svc-book-strip">
        <div className="container svc-book-inner">
          <div><h2>Ready when your car is.</h2><p>Book {service.title} online — pick a package, date and time in minutes.</p></div>
          <Link href={`/book-appointment?service=${service.slug}`} className="btn btn-primary"><CalendarCheck size={16} /> Book Appointment</Link>
        </div>
      </section>
    </>
  );
}
