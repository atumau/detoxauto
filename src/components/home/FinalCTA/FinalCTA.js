"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/SocialIcons";
import { siteConfig } from "@/data/siteConfig";
import "./FinalCTA.css";

const FinalCTAShader = dynamic(() => import("./FinalCTAShader"), { ssr: false });

export default function FinalCTA() {
  return (
    <section className="final-cta grain" aria-label="Book your appointment">
      <Image src="/images/hero/hero.webp" alt="" fill sizes="100vw" className="cta-bg" aria-hidden="true" data-parallax="36" />
      <FinalCTAShader />
      <div className="cta-shade" />
      <span className="cta-giant" data-marquee-x aria-hidden="true">BEYOND ORDINARY&nbsp;&mdash;&nbsp;</span>
      <div className="container cta-inner reveal">
        <span className="eyebrow eyebrow--silver justify-center" data-scramble>Your vehicle, perfected</span>
        <h2 data-split>YOUR CAR DESERVES THE <span className="t-accent">EXTRAORDINARY.</span></h2>
        <p className="t-serif-sm cta-sub">Give your vehicle the care, protection and attention it deserves.</p>
        <div className="cta-btns">
          <Link href="/book-appointment" className="btn btn-primary" data-magnetic><CalendarCheck size={17} /> Book Your Detailing Experience</Link>
          <a href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost" data-magnetic><WhatsAppIcon size={16} /> Chat on WhatsApp</a>
          <Link href="/contact" className="btn btn-ghost" data-magnetic><Phone size={16} /> Contact Studio</Link>
        </div>
        <p className="cta-phone">Prefer to talk? <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}>{siteConfig.contact.phoneDisplay}</a></p>
      </div>
    </section>
  );
}
