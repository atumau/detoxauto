import emailjs from "@emailjs/browser";
import { siteConfig } from "@/data/siteConfig";
import { trackEvent } from "@/lib/analytics";

/**
 * Zero-backend lead delivery.
 * Every enquiry/booking is delivered instantly via:
 *  1. WhatsApp — wa.me deep link with the full enquiry pre-filled
 *     (opened for the visitor, one tap to send).
 *  2. EmailJS  — emails the studio inbox from the browser (no server).
 *     Configure via NEXT_PUBLIC_EMAILJS_PUBLIC_KEY / _SERVICE_ID /
 *     _TEMPLATE_ID (see .env.example). Until configured, a mailto:
 *     fallback link is provided on the confirmation screen.
 */

const WA_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || siteConfig.social.whatsappDigits || siteConfig.contact.whatsapp;
const STUDIO_EMAIL = siteConfig.contact.email;

function makeReference(prefix) {
  const year = new Date().getFullYear();
  let randNum = Math.floor(100000 + Math.random() * 900000);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    randNum = 100000 + (arr[0] % 900000);
  }
  return `${prefix}-${year}-${randNum}`;
}

function waLink(lines) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function mailtoLink(subject, lines) {
  return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

const emailjsConfigured = () =>
  Boolean(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY && process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID && process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID);

async function sendEmail(payload) {
  if (!emailjsConfigured()) return false;
  try {
    await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      payload,
      { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY }
    );
    return true;
  } catch {
    return false;
  }
}

/** Enquiry form submission. Returns {reference, whatsappUrl, mailtoUrl, emailSent}. */
export async function submitEnquiry(data) {
  const reference = makeReference("ENQ");
  const lines = [
    `*New Website Enquiry — DETOX AUTO*`,
    `Reference: ${reference}`,
    `Name: ${data.name}`,
    `Mobile: ${data.mobile}`,
    data.email ? `Email: ${data.email}` : null,
    data.vehicleModel ? `Vehicle: ${data.vehicleModel}` : null,
    data.serviceInterest ? `Interested in: ${data.serviceInterest}` : null,
    data.message ? `Message: ${data.message}` : null,
  ].filter(Boolean);

  const whatsappUrl = waLink(lines);
  trackEvent("enquiry_submit", { service: data.serviceInterest || "general" });
  // Open WhatsApp synchronously inside the submit gesture (popup-safe).
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  const emailSent = await sendEmail({
    reference,
    from_name: data.name,
    reply_to: data.email || "",
    phone: data.mobile,
    email: data.email || "",
    vehicle: data.vehicleModel || "",
    service: data.serviceInterest || "",
    details: lines.join("\n"),
    message: data.message || "",
  });

  return { reference, whatsappUrl, mailtoUrl: mailtoLink(`Enquiry ${reference} — ${data.name}`, lines), emailSent };
}

/** Booking wizard submission. `summary` = pre-built readable lines + fields. */
export async function submitBooking(data, summaryLines) {
  const reference = makeReference("DTA");
  const lines = [
    `*New Booking Request — DETOX AUTO*`,
    `Reference: ${reference}`,
    ...summaryLines,
    `Preferred contact: ${data.contactMethod}`,
  ];

  const whatsappUrl = waLink(lines);
  trackEvent("booking_submit", { vehicle_type: data.vehicleType || "" });
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  const emailSent = await sendEmail({
    reference,
    from_name: data.fullName,
    reply_to: data.email || "",
    phone: data.mobile,
    email: data.email || "",
    vehicle: `${data.year || ""} ${data.brand || ""} ${data.model || ""}`.trim(),
    service: summaryLines.find((l) => l.startsWith("Service"))?.replace("Service(s): ", "") || "",
    details: lines.join("\n"),
    message: data.additional || "",
  });

  return { reference, whatsappUrl, mailtoUrl: mailtoLink(`Booking ${reference} — ${data.fullName}`, lines), emailSent };
}
