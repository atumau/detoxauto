"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, CalendarCheck, Images, PhoneCall } from "lucide-react";
import "./MobileDock.css";

const ITEMS = [
  { href: "/", label: "Home", icon: Home, match: (p) => p === "/" },
  { href: "/services", label: "Services", icon: LayoutGrid, match: (p) => p.startsWith("/services") },
  { href: "/book-appointment", label: "Book", icon: CalendarCheck, match: (p) => p.startsWith("/book-appointment"), center: true },
  { href: "/our-work", label: "Our Work", icon: Images, match: (p) => p.startsWith("/our-work") },
  { href: "/contact", label: "Contact", icon: PhoneCall, match: (p) => p.startsWith("/contact") },
];

/**
 * Native-app style bottom dock (mobile/tablet). Hidden on the booking
 * wizard and service detail pages (those have their own action bars).
 */
export default function MobileDock() {
  const pathname = usePathname() || "/";
  if (pathname.startsWith("/book-appointment") || /^\/services\/[^/]+$/.test(pathname)) return null;
  return (
    <nav className="mobile-dock" aria-label="Quick actions">
      {ITEMS.map((item) => {
        const Icon = item.icon;
        const active = item.match(pathname);
        if (item.center) {
          return (
            <Link key={item.href} href={item.href} className={`dock-item dock-center ${active ? "is-active" : ""}`} aria-label="Book an appointment">
              <span className="dock-fab"><Icon size={22} /></span>
              <span className="dock-label">{item.label}</span>
            </Link>
          );
        }
        return (
          <Link key={item.href} href={item.href} className={`dock-item ${active ? "is-active" : ""}`} aria-current={active ? "page" : undefined}>
            <Icon size={21} />
            <span className="dock-label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
