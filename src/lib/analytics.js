/**
 * Consent-gated client-side analytics.
 * No tracking script loads and no events fire until the visitor
 * explicitly accepts cookies via the CookieConsent banner.
 */

const CONSENT_KEY = "detox_cookie_consent";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export function getCookieConsent() {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(CONSENT_KEY); // "granted" | "denied" | null
  } catch {
    return null;
  }
}

export function setCookieConsent(value) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* private mode */
  }
  if (value === "granted") {
    initAnalytics();
  }
}

let initialized = false;

export function initAnalytics() {
  if (typeof window === "undefined" || initialized) return;
  if (getCookieConsent() !== "granted") return;
  initialized = true;

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }

  if (GA_ID && !document.getElementById("detox-ga-script")) {
    const script = document.createElement("script");
    script.id = "detox-ga-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(script);
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  if (getCookieConsent() !== "granted") return;
  initAnalytics();
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
