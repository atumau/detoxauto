"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import Logo from "@/components/common/Logo/Logo";
import Navigation from "@/components/layout/Navigation/Navigation";
import { siteConfig } from "@/data/siteConfig";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const progressRef = useRef(null);
  const menuBtnRef = useRef(null);
  const lastYRef = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(document.documentElement);
    window.addEventListener("resize", measure, { passive: true });

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        if (progressRef.current) {
          const p = maxScroll > 0 ? Math.min(1, y / maxScroll) : 0;
          progressRef.current.style.transform = `scaleX(${p})`;
        }
        if (y > 350 && y > lastYRef.current + 4) setHidden(true);
        else if (y < lastYRef.current - 4 || y <= 350) setHidden(false);
        lastYRef.current = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (ro) ro.disconnect();
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) setHidden(false);
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <header
        className={`header ${scrolled ? "header-scrolled" : ""} ${open ? "header-open" : ""} ${
          hidden && !open ? "header-hidden" : ""
        }`}
      >
        <div className="container header-inner">
          <Logo />

          <div className="header-actions">
            <a
              className="header-phone hide-md"
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
            >
              <Phone size={15} aria-hidden="true" /> {siteConfig.contact.phoneDisplay}
            </a>

            <Link
              href="/book-appointment"
              className="btn btn-primary btn-sm hide-sm"
              data-magnetic
            >
              Book Appointment
            </Link>

            <button
              ref={menuBtnRef}
              type="button"
              className={`menu-btn ${open ? "is-open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="detox-nav-drawer"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="menu-glyph" aria-hidden="true">
                <span className="menu-bar menu-bar--1" />
                <span className="menu-bar menu-bar--2" />
                <span className="menu-bar menu-bar--3" />
              </span>
            </button>
          </div>
        </div>
      </header>
      <Navigation open={open} onClose={() => setOpen(false)} />
    </>
  );
}
