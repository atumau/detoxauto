"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { primaryNav } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { services } from "@/data/services";
import "./Navigation.css";

export default function Navigation({ open, onClose }) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(null);
  const preview = hovered === "/services" ? services[0].image : hovered === "/#before-after" ? services[1].image : hovered === "/our-work" ? "/images/portfolio/p2.jpg" : hovered === "/about" ? "/images/about/hero.jpg" : "/images/hero/hero.jpg";
  return (
    <AnimatePresence>
      {open && (
        <motion.nav className="nav-overlay" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }} aria-label="Primary">
          <div className="nav-preview" aria-hidden="true">
            <motion.div key={preview} className="nav-preview-img" initial={{ opacity: 0.3, scale: 1.14 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}><Image src={preview} alt="" fill sizes="40vw" /></motion.div>
          </div>
          <span className="nav-ghost" aria-hidden="true">DETOX</span>
          <div className="nav-panel container">
            <ul className="nav-list">
              {primaryNav.map((item, i) => (
                <motion.li key={item.id} initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                  <Link href={item.href} className={`nav-link ${item.href === pathname ? "is-active" : ""}`} onClick={onClose} onMouseEnter={() => setHovered(item.href)}>
                    <span className="nav-index">{item.index}</span>
                    <span className="nav-label">{item.label}</span>
                    <ArrowUpRight className="nav-arrow" size={26} aria-hidden="true" />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="nav-foot">
              <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="nav-phone"><Phone size={16} /> {siteConfig.contact.phone}</a>
              <Link href="/book-appointment" className="btn btn-primary" data-magnetic onClick={onClose}>Book Appointment</Link>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
