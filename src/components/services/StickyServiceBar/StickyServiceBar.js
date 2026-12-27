"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import "./StickyServiceBar.css";

/**
 * Mobile sticky conversion bar for service detail pages. Slides in
 * after the hero; hidden on desktop and until then (visibility keeps
 * its controls out of the tab order while hidden).
 */
export default function StickyServiceBar({ service }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`sticky-svc ${show ? "is-show" : ""}`}>
      <div className="sticky-svc-info">
        <strong>{service.title}</strong>
        <span>Request a Quote · No advance payment</span>
      </div>
      <div className="sticky-svc-actions">
        <a
          href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
          className="sticky-svc-call"
          aria-label={`Call DETOX AUTO at ${siteConfig.contact.phoneDisplay}`}
        >
          <Phone size={18} />
        </a>
        <Link href={`/book-appointment?service=${service.slug}`} className="btn btn-primary btn-sm">
          <CalendarCheck size={15} /> Book
        </Link>
      </div>
    </div>
  );
}
