import { Space_Grotesk, Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import Preloader from "@/components/layout/Preloader/Preloader";
import SmoothScroll from "@/components/common/SmoothScroll/SmoothScroll";
import FloatingButtons from "@/components/common/FloatingButtons/FloatingButtons";
import CinematicScroll from "@/components/common/CinematicScroll/CinematicScroll";
import CursorGlow from "@/components/common/CursorGlow/CursorGlow";
import BackToTop from "@/components/common/BackToTop/BackToTop";
import RouteTransition from "@/components/common/RouteTransition/RouteTransition";
import MobileDock from "@/components/common/MobileDock/MobileDock";
import CookieConsent from "@/components/common/CookieConsent/CookieConsent";
import { siteConfig } from "@/data/siteConfig";
import { services } from "@/data/services";

const headingFont = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-heading", display: "swap" });
const bodyFont = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const serifFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["italic", "normal"], variable: "--font-serif", display: "swap" });

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "DETOX AUTO Prayagraj — Car Service, Detailing, PPF & Ceramic Coating",
    template: "%s | DETOX AUTO Prayagraj",
  },
  description: siteConfig.description,
  keywords: [
    "DETOX AUTO",
    "DETOX AUTO Prayagraj",
    "car service in Prayagraj",
    "periodic car service Prayagraj",
    "car detailing Prayagraj",
    "car wash Bhadri Malaka Prayagraj",
    "Raj Marg 330 car service",
    "Shree Ram Chauraha car detailing",
    "paint protection film Prayagraj",
    "PPF in Prayagraj",
    "ceramic coating Prayagraj",
    "graphene coating Prayagraj",
    "multi-brand car workshop Allahabad",
    "car body shop Prayagraj",
    "interior car cleaning Prayagraj",
  ],
  openGraph: {
    title: "DETOX AUTO Prayagraj — Car Service, Detailing, PPF & Ceramic Coating",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [{ url: "/images/hero/hero.webp", width: 1200, height: 630, alt: "DETOX AUTO detailing and car service studio in Prayagraj" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DETOX AUTO Prayagraj — Car Service, Detailing & PPF Studio",
    description: siteConfig.description,
    images: ["/images/hero/hero.webp"],
  },
  alternates: { canonical: "/" },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Prayagraj, Uttar Pradesh",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const sameAs = [siteConfig.social.instagram, siteConfig.social.facebook, siteConfig.social.youtube].filter(Boolean);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["AutoRepair", "AutomotiveBusiness"],
  "@id": `${siteConfig.url}/#localbusiness`,
  name: siteConfig.legalName,
  alternateName: "DETOX AUTO Prayagraj",
  description: siteConfig.description,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/logo.webp`,
  image: `${siteConfig.url}/images/hero/hero.webp`,
  telephone: siteConfig.contact.phone,
  email: siteConfig.contact.email,
  priceRange: "₹₹",
  hasMap: siteConfig.contact.mapsUrl,
  sameAs,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}`,
    addressLocality: siteConfig.contact.address.city,
    addressRegion: siteConfig.contact.address.state,
    ...(siteConfig.contact.address.pincode ? { postalCode: siteConfig.contact.address.pincode } : {}),
    addressCountry: siteConfig.contact.address.country,
  },
  areaServed: siteConfig.serviceAreas.map((area) => ({ "@type": "Place", name: `${area}, Uttar Pradesh` })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Car Service, Wash & Detailing Services in Prayagraj",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.short,
        url: `${siteConfig.url}/services/${s.slug}`,
      },
    })),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${headingFont.variable} ${bodyFont.variable} ${serifFont.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="skip-link">Skip to content</a>
        <Preloader />
        <SmoothScroll>
          <Header />
          <main id="main" className="page-shell">{children}</main>
          <Footer />
        </SmoothScroll>
        <FloatingButtons />
        <MobileDock />
        <CinematicScroll />
        <CursorGlow />
        <BackToTop />
        <RouteTransition />
        <CookieConsent />
      </body>
    </html>
  );
}
