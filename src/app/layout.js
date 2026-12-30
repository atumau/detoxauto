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

const headingFont = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-heading", display: "swap" });
const bodyFont = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const serifFont = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["italic", "normal"], variable: "--font-serif", display: "swap" });

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "DETOX AUTO — Premium Detailing, PPF & Ceramic Coating Studio", template: "%s | DETOX AUTO" },
  description: siteConfig.description,
  keywords: ["DETOX AUTO", "car detailing", "paint protection film", "PPF", "ceramic coating", "graphene coating", "paint correction", "Prayagraj"],
  openGraph: { title: "DETOX AUTO — Beyond Clean. Beyond Ordinary.", description: siteConfig.description, url: siteConfig.url, siteName: siteConfig.name, locale: siteConfig.locale, type: "website", images: [{ url: "/images/hero/hero.webp", width: 1200, height: 630, alt: "Luxury car in DETOX AUTO studio" }] },
  twitter: { card: "summary_large_image", title: "DETOX AUTO — Premium Detailing Studio", description: siteConfig.description, images: ["/images/hero/hero.webp"] },
  alternates: { canonical: "/" },
  robots: siteConfig.isDemo ? { index: false, follow: false } : { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: siteConfig.legalName,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.contact.phone,
  email: siteConfig.contact.email,
  address: { "@type": "PostalAddress", streetAddress: `${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}`, addressLocality: siteConfig.contact.address.city, addressRegion: siteConfig.contact.address.state, postalCode: siteConfig.contact.address.pincode, addressCountry: siteConfig.contact.address.country },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "19:00" }],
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
