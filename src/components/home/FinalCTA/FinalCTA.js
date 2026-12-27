import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import "./FinalCTA.css";

export default function FinalCTA() {
  return (
    <section className="final-cta grain" aria-label="Book your appointment">
      <Image src="/images/hero/hero.jpg" alt="" fill sizes="100vw" className="cta-bg" aria-hidden="true" data-parallax="42" />
      <div className="cta-shade" />
      <span className="cta-giant" data-marquee-x aria-hidden="true">BEYOND ORDINARY&nbsp;&mdash;&nbsp;</span>
      <div className="container cta-inner reveal">
        <span className="eyebrow eyebrow--silver justify-center">Your vehicle, perfected</span>
        <h2 data-split>YOUR NEXT DRIVE DESERVES A <span className="t-accent">BETTER FINISH.</span></h2>
        <p>Give your vehicle the care, protection and attention it deserves.</p>
        <div className="cta-btns">
          <Link href="/book-appointment" className="btn btn-primary" data-magnetic><CalendarCheck size={17} /> Book Your Appointment</Link>
          <a href="/contact" className="btn btn-ghost" data-magnetic><Phone size={16} /> Contact Detox Auto</a>
        </div>
        <p className="cta-phone">Prefer to talk? <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}>{siteConfig.contact.phoneDisplay}</a></p>
      </div>
    </section>
  );
}
