"use client";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import "./FloatingButtons.css";

export default function FloatingButtons() {
  const pathname = usePathname();
  // Service detail pages carry their own sticky booking bar.
  if (/^\/services\/[^/]+$/.test(pathname || "")) return null;
  return (
    <div className="float-actions">
      <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="float-btn float-call" aria-label={`Call DETOX AUTO at ${siteConfig.contact.phoneDisplay}`}><Phone size={20} /></a>
      <a href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer" className="float-btn float-wa" aria-label="Chat on WhatsApp"><MessageCircle size={22} /></a>
    </div>
  );
}
