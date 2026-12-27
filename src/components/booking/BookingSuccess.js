import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Mail, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/SocialIcons";
import { siteConfig } from "@/data/siteConfig";

export default function BookingSuccess({ reference, summary, whatsappUrl, mailtoUrl, emailSent }) {
  const wa = whatsappUrl || `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(`Hi DETOX AUTO, I just booked an appointment (Ref: ${reference}). Please confirm.`)}`;
  return (
    <motion.div className="bk-success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
      <span className="bk-success-icon" aria-hidden="true">
        <svg viewBox="0 0 72 72" className="bk-draw-svg">
          <circle className="bk-draw-circle" cx="36" cy="36" r="32" />
          <path className="bk-draw-check" d="M22 37.5 32 47 51 26" />
        </svg>
      </span>
      <h2 className="bk-step-title">{emailSent ? "Booking Request Sent" : "One Step Left — Press Send in WhatsApp"}</h2>
      <p className="bk-ref">Reference: <strong>{reference}</strong></p>
      {emailSent && <p className="bk-email-note"><ShieldCheck size={15} /> A copy has been emailed to the studio.</p>}
      <p className="bk-step-desc">
        {emailSent
          ? `Thank you, ${summary?.fullName?.split(" ")[0]}. Your request for ${summary?.date} at ${summary?.time} has been emailed to the studio. Please also press Send in WhatsApp if you opened it (and attach 2–3 car photos if helpful), and we will confirm via ${summary?.contactMethod === "email" ? "email" : summary?.contactMethod === "call" ? "phone" : "WhatsApp"}.`
          : `Hi ${summary?.fullName?.split(" ")[0]}, your request is not delivered yet — please press Send in the WhatsApp chat that opened (or tap Send Booking on WhatsApp / Send via Email App below) and attach 2–3 car photos if helpful so we can confirm your ${summary?.date} at ${summary?.time} request.`}
      </p>
      <div className="bk-success-summary">
        <p><span>Vehicle</span>{summary?.year} {summary?.brand} {summary?.model}</p>
        <p><span>Package</span>{summary?.packageLabel}</p>
        <p><span>When</span>{summary?.date} · {summary?.time}</p>
      </div>
      <div className="form-actions">
        <a className="btn btn-primary" href={wa} target="_blank" rel="noreferrer"><WhatsAppIcon size={16} /> Send Booking on WhatsApp</a>
        {!emailSent && mailtoUrl && <a className="btn btn-ghost" href={mailtoUrl}><Mail size={16} /> Send via Email App</a>}
        <Link className="btn btn-ghost" href="/"><Home size={16} /> Return to Homepage</Link>
      </div>
    </motion.div>
  );
}
