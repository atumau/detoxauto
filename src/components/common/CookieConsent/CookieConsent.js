"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getCookieConsent, setCookieConsent, initAnalytics, trackEvent } from "@/lib/analytics";
import "./CookieConsent.css";

export default function CookieConsent() {
  const [status, setStatus] = useState("resolved"); // "prompt" | "resolved"

  useEffect(() => {
    const current = getCookieConsent();
    if (!current) {
      setStatus("prompt");
    } else if (current === "granted") {
      initAnalytics();
    }
  }, []);

  // Delegated click listener for call & WhatsApp links (only records if consent === "granted")
  useEffect(() => {
    const onDocClick = (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackEvent("call_click", { target: href });
      } else if (href.includes("wa.me/")) {
        trackEvent("whatsapp_click", { target: href.split("?")[0] });
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const choose = (val) => {
    setCookieConsent(val);
    setStatus("resolved");
  };

  if (status !== "prompt") return null;

  return (
    <aside className="cookie-banner glass" role="dialog" aria-label="Cookie consent">
      <p className="cookie-text">
        We use optional analytics cookies only with your permission to measure call, WhatsApp, booking, and enquiry clicks.{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => choose("denied")}>
          Decline
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => choose("granted")}>
          Accept
        </button>
      </div>
    </aside>
  );
}
