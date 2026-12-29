import { notFound } from "next/navigation";
import Link from "next/link";
import { CalendarCheck, Phone, ShieldCheck, ArrowRight } from "lucide-react";
import ServiceHero from "@/components/services/ServiceHero/ServiceHero";
import ServiceOverview from "@/components/services/ServiceOverview/ServiceOverview";
import ServiceConfigurator from "@/components/services/ServiceConfigurator/ServiceConfigurator";
import ServiceBenefits from "@/components/services/ServiceBenefits/ServiceBenefits";
import ServiceProcess from "@/components/services/ServiceProcess/ServiceProcess";
import ServiceGallery from "@/components/services/ServiceGallery/ServiceGallery";
import RelatedServices from "@/components/services/RelatedServices/RelatedServices";
import StickyServiceBar from "@/components/services/StickyServiceBar/StickyServiceBar";
import FAQAccordion from "@/components/common/FAQAccordion/FAQAccordion";
import EnquiryForm from "@/components/common/EnquiryForm/EnquiryForm";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import PageInfo from "@/components/common/PageInfo/PageInfo";
import { services, getServiceBySlug } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import "./service-detail.css";

export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) return {};
  const city = siteConfig.contact.address.city;
  const title = `${s.title} in ${city}`;
  const description = `${s.short} Studio-grade ${s.title.toLowerCase()} at ${siteConfig.name}, ${siteConfig.contact.address.line2}, ${city}.`;
  return {
    title,
    description,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}/services/${s.slug}`,
      images: [{ url: s.image, alt: s.title }],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const city = siteConfig.contact.address.city;
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: `${siteConfig.url}/services/${service.slug}` },
    ],
  };

  const svcSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.category,
    description: service.overview,
    provider: {
      "@type": "AutoRepair",
      name: siteConfig.legalName,
      telephone: siteConfig.contact.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}`,
        addressLocality: city,
        addressRegion: siteConfig.contact.address.state,
        postalCode: siteConfig.contact.address.pincode,
        addressCountry: siteConfig.contact.address.country,
      },
    },
    areaServed: city,
    url: `${siteConfig.url}/services/${service.slug}`,
  };

  const faqSchema = service.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const schemas = [crumbs, svcSchema, ...(faqSchema ? [faqSchema] : [])];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
      <ServiceHero service={service} />
      <ServiceOverview service={service} />
      <ServiceConfigurator service={service} />
      <ServiceBenefits service={service} />
      <ServiceProcess service={service} />
      <ServiceGallery service={service} />
      <section className="section section--tight svc-faq-sec">
        <div className="container svc-faq-grid">
          <div className="reveal reveal-left svc-faq-left">
            <SectionHeading eyebrow="FAQs" title={<>{service.title.toUpperCase()} <span className="t-accent">QUESTIONS.</span></>} />
            <FAQAccordion items={service.faqs} />
            <div className="svc-faq-card">
              <div className="svc-faq-card-head">
                <ShieldCheck size={18} aria-hidden="true" />
                <strong>Prefer a direct studio consultation?</strong>
              </div>
              <p>Every {service.title.toLowerCase()} booking starts with a panel-by-panel inspection and a clear written estimate — no advance payment required.</p>
              <div className="svc-faq-card-actions">
                <Link href={`/book-appointment?service=${service.slug}`} className="btn btn-primary btn-sm">
                  Book {service.title} <ArrowRight size={15} />
                </Link>
                <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="btn btn-ghost btn-sm">
                  <Phone size={15} /> {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
          <div className="reveal reveal-right" id="enquire">
            <h3 className="svc-enquiry-title">Request a quote</h3>
            <EnquiryForm defaultService={service.title} />
          </div>
        </div>
      </section>
      <PageInfo page="service" />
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
