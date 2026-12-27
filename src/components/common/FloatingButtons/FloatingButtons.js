"use client";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/SocialIcons";
import { siteConfig } from "@/data/siteConfig";
import "./FloatingButtons.css";

export default function FloatingButtons() {
  const pathname = usePathname();
  // Service detail pages carry their own sticky bar; booking page has bottom wizard actions.
  if (/^\/services\/[^/]+$/.test(pathname || "") || pathname === "/book-appointment") return null;
  return (
    <div className="float-actions">
      <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="float-btn float-call" aria-label={`Call DETOX AUTO at ${siteConfig.contact.phoneDisplay}`}><Phone size={20} /></a>
      <a href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer" className="float-btn float-wa" aria-label="Chat on WhatsApp"><WhatsAppIcon size={25} /></a>
    </div>
  );
}
