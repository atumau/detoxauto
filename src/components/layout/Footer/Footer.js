import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUp, ChevronRight } from "lucide-react";
import { InstagramIcon, FacebookIcon, YoutubeIcon, WhatsAppIcon } from "@/components/common/SocialIcons";
import Logo from "@/components/common/Logo/Logo";
import CopyrightYear from "./CopyrightYear";
import { siteConfig } from "@/data/siteConfig";
import { footerServices, footerNav } from "@/data/navigation";
import "./Footer.css";

export default function Footer() {
  const c = siteConfig.contact;
  const addr = `${c.address.line1}, ${c.address.line2}, ${c.address.city}, ${c.address.state} ${c.address.pincode}`;
  const marqueeText = `DETOX AUTO — BEYOND ORDINARY — ${addr} — ${c.phoneDisplay} — `;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>{siteConfig.description}</p>
            <div className="footer-social">
              {siteConfig.social.instagram && <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon size={18} /></a>}
              {siteConfig.social.facebook && <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon size={18} /></a>}
              {siteConfig.social.youtube && <a href={siteConfig.social.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><YoutubeIcon size={18} /></a>}
              {siteConfig.social.whatsapp && <a href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={18} /></a>}
            </div>
          </div>
          <nav className="footer-col" aria-label="Explore">
            <h3>Explore</h3>
            <ul>{footerNav.map((l) => <li key={l.href}><Link href={l.href}><ChevronRight size={14} /> {l.label}</Link></li>)}
            <li><Link href="/book-appointment"><ChevronRight size={14} /> Book Appointment</Link></li></ul>
          </nav>
          <nav className="footer-col" aria-label="Services">
            <h3>Our Services</h3>
            <ul>{footerServices.map((l) => <li key={l.href}><Link href={l.href}><ChevronRight size={14} /> {l.label}</Link></li>)}</ul>
          </nav>
          <div className="footer-col footer-contact">
            <h3>Visit the Studio</h3>
            <p><MapPin size={16} /> {addr}</p>
            <p><Phone size={16} /> <a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phoneDisplay}</a></p>
            <p><Mail size={16} /> <a href={`mailto:${c.email}`}>{c.email}</a></p>
            {siteConfig.hours.map((h) => <p key={h.day}><Clock size={16} /> {h.day}: {h.time}</p>)}
            <a className="t-link" href={c.mapsUrl} target="_blank" rel="noreferrer">Get directions →</a>
          </div>
        </div>
        <div className="footer-giant-wrap" aria-hidden="true">
          <div className="footer-giant-track">
            <span className="footer-giant">{marqueeText}</span>
            <span className="footer-giant">{marqueeText}</span>
          </div>
        </div>
        <p className="footer-micro">Bookings confirmed personally · Pricing agreed on quotation · No advance payment online</p>
        <div className="footer-bottom">
          <p className="footer-copy">
            © <CopyrightYear /> {siteConfig.legalName}. All rights reserved.{" "}
            <span className="footer-copy-sep" aria-hidden="true">·</span>{" "}
            Developed by{" "}
            <a href="https://mirvex.in" target="_blank" rel="noopener noreferrer" className="footer-credit-link">
              Mirvex
            </a>
          </p>
          <p className="footer-legal"><Link href="/privacy-policy">Privacy Policy</Link><span aria-hidden="true">·</span><Link href="/terms">Terms &amp; Conditions</Link><span aria-hidden="true">·</span><Link href="/refund-policy">Refund Policy</Link></p>
          <a href="#top" className="to-top" aria-label="Back to top"><ArrowUp size={16} /> Top</a>
        </div>
      </div>
    </footer>
  );
}
