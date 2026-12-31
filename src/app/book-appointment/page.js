import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Clock3, MessageCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/SocialIcons";
import BookingWizard from "@/components/booking/BookingWizard";
import PageInfo from "@/components/common/PageInfo/PageInfo";
import { siteConfig } from "@/data/siteConfig";
import "./booking.css";

export const metadata = {
  title: "Book Car Service or Detailing in Prayagraj",
  description:
    "Book periodic car service, car wash, PPF, ceramic coating or detailing at DETOX AUTO Prayagraj (Bhadri Near Malaka, Raj Marg 330). Pick your vehicle, package, date & time in 6 quick steps.",
  alternates: { canonical: "/book-appointment" },
};

export default async function BookAppointmentPage({ searchParams }) {
  const params = await searchParams;
  const preselect = params?.service || "";
  const rawType = params?.vehicleType || "";
  const preselectVehicleType = rawType === "Luxury" ? "Luxury Car" : rawType;
  const preselectTier = params?.tier || "";
  return (
    <>
      <section className="page-hero grain bk-hero">
        <Image src="/images/hero/hero.webp" alt="" fill priority sizes="100vw" aria-hidden="true" data-parallax="42" />
        <div className="page-hero-shade" />
        <div className="container page-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} /><span aria-current="page">Book Appointment</span></nav>
          <h1 data-split>BOOK YOUR <span className="t-accent">APPOINTMENT.</span></h1>
          <p>Six short steps. We confirm every booking personally before your visit — no payment taken on this site.</p>
          <div className="bk-hero-points">
            <span><ShieldCheck size={16} /> No advance payment</span>
            <span><Clock3 size={16} /> Under 2 minutes</span>
            <span><WhatsAppIcon size={16} /> Confirmed on WhatsApp</span>
          </div>
          <p className="bk-hero-phone">Prefer to book by phone? <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}>{siteConfig.contact.phoneDisplay}</a></p>
        </div>
      </section>
      <section className="section bk-section">
        <div className="container">
          <BookingWizard preselect={preselect} preselectVehicleType={preselectVehicleType} preselectTier={preselectTier} />
          <div className="bk-assurances reveal">
            <span><ShieldCheck size={16} /> No advance payment</span>
            <span><Clock3 size={16} /> Confirmed personally before your visit</span>
            <span><MessageCircle size={16} /> Free reschedule up to 12 hours before</span>
          </div>
        </div>
      </section>
      <PageInfo page="book-appointment" />
    </>
  );
}
