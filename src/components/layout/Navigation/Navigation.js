"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { primaryNav } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./Navigation.css";

const ROUTE_IMAGES = {
  "/": "/images/hero/frames/frame-001.webp",
  "/about": "/images/about/team.webp",
  "/services": "/images/detail-showcase/polishing-work.webp",
  "/our-work": "/images/detail-showcase/main-lineup.webp",
  "/before-after": "/images/before-after/pair-after.webp",
  "/process": "/images/services/ceramic.webp",
  "/gallery": "/images/portfolio/indian-safari-correction.webp",
  "/contact": "/images/detail-showcase/studio-bay.webp",
};

export default function Navigation({ open, onClose }) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(null);
  const reduced = useReducedMotion();

  const currentHref =
    hovered ||
    primaryNav.find((item) =>
      item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href)
    )?.href ||
    "/";

  const activeItem =
    primaryNav.find((item) => item.href === currentHref) || primaryNav[0];
  const preview = ROUTE_IMAGES[currentHref] || ROUTE_IMAGES["/"];

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="detox-nav-drawer"
          className="nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Primary"
          initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={
            reduced ? { duration: 0.05 } : { duration: 0.5, ease: [0.65, 0, 0.35, 1] }
          }
        >
          <span className="nav-ghost" aria-hidden="true">
            DETOX
          </span>

          <div className="nav-panel container">
            <div className="nav-left">
              <ul className="nav-list" onMouseLeave={() => setHovered(null)}>
                {primaryNav.map((item, i) => {
                  const isActive =
                    item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
                  return (
                    <motion.li
                      key={item.id}
                      initial={reduced ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { delay: 0.06 + i * 0.04, duration: 0.42, ease: [0.22, 1, 0.36, 1] }
                      }
                    >
                      <Link
                        href={item.href}
                        className={`nav-link ${isActive ? "is-active" : ""}`}
                        onClick={onClose}
                        onMouseEnter={() => setHovered(item.href)}
                        onFocus={() => setHovered(item.href)}
                      >
                        <span className="nav-index">{item.index}</span>
                        <span className="nav-label">{item.label}</span>
                        <ArrowUpRight className="nav-arrow" size={22} aria-hidden="true" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="nav-foot">
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="nav-phone"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <Link
                  href="/book-appointment"
                  className="btn btn-primary btn-sm nav-book-btn"
                  data-magnetic
                  onClick={onClose}
                >
                  Book Appointment
                </Link>
              </div>
            </div>

            <div className="nav-preview" aria-hidden="true">
              <div className="nav-preview-frame">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={preview}
                    className="nav-preview-img"
                    initial={reduced ? false : { opacity: 0.25, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0.15 }}
                    transition={
                      reduced ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                    }
                  >
                    <Image src={preview} alt="" fill sizes="42vw" priority />
                  </motion.div>
                </AnimatePresence>
                <div className="nav-preview-caption">
                  <span className="nav-preview-index">{activeItem.index}</span>
                  <span className="nav-preview-title">{activeItem.label}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
