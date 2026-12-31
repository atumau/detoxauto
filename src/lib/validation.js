import { z } from "zod";

// ---- Shared field schemas ----
const phoneRegex = /^[+]?[\d\s()-]{7,16}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const serviceOptionSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
});

// ---- Booking wizard schemas (per step) ----
export const step1Schema = z.object({
  services: z.array(z.string().min(1)).min(1, "Select at least one service"),
});

export const step2Schema = z.object({
  vehicleType: z.string().trim().min(1, "Select vehicle type").max(40),
  brand: z.string().trim().min(1, "Enter vehicle brand").max(60),
  model: z.string().trim().min(1, "Enter vehicle model").max(60),
  year: z
    .string()
    .trim()
    .min(4, "Enter a valid year")
    .max(4)
    .refine((v) => {
      const y = parseInt(v, 10);
      const now = new Date().getFullYear();
      return y >= 1980 && y <= now + 1;
    }, "Enter a valid manufacturing year"),
  fuel: z.string().trim().min(1, "Select fuel type").max(30),
  registration: z.string().trim().max(24).optional().or(z.literal("")),
});

export const step3Schema = z.object({
  packageId: z.string().min(1, "Select a package"),
});

export const step4Schema = z.object({
  date: z.string().min(1, "Select a date"),
  time: z.string().min(1, "Select a time slot"),
});

export const step5Schema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(80),
  mobile: z.string().trim().regex(phoneRegex, "Enter a valid mobile number"),
  email: z.string().trim().max(120).regex(emailRegex, "Enter a valid email address"),
  city: z.string().trim().min(2, "Enter your city").max(60),
  additional: z.string().trim().max(1000).optional().or(z.literal("")),
  contactMethod: z.enum(["whatsapp", "call", "email"]),
});

export const bookingSchema = z.object({
  services: step1Schema.shape.services,
  vehicleType: step2Schema.shape.vehicleType,
  brand: step2Schema.shape.brand,
  model: step2Schema.shape.model,
  year: step2Schema.shape.year,
  fuel: step2Schema.shape.fuel,
  registration: step2Schema.shape.registration,
  packageId: step3Schema.shape.packageId,
  date: step4Schema.shape.date,
  time: step4Schema.shape.time,
  fullName: step5Schema.shape.fullName,
  mobile: step5Schema.shape.mobile,
  email: step5Schema.shape.email,
  city: step5Schema.shape.city,
  additional: step5Schema.shape.additional,
  contactMethod: step5Schema.shape.contactMethod,
  consent: z.literal(true, { message: "Please accept the terms to continue" }),
});

// ---- Enquiry schema ----
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  mobile: z.string().trim().regex(phoneRegex, "Enter a valid mobile number"),
  email: z.string().trim().max(120).regex(emailRegex, "Enter a valid email address"),
  vehicleModel: z.string().trim().max(80).optional().or(z.literal("")),
  service: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Please add a short message").max(1000),
  // lightweight honeypot
  company: z.string().optional().or(z.literal("")),
});

export const bookingPackages = {
  "paint-protection-film": [
    { id: "ppf-partial", name: "Front-End Shield", duration: "1 Day", price: null,
      desc: "Bumper, bonnet, mirrors and front guards wrapped.",
      includes: ["Self-healing film", "Edge-wrapped", "5-yr care guide"] },
    { id: "ppf-full", name: "Full-Body Armour", duration: "3–5 Days", price: null,
      desc: "Complete vehicle coverage for ultimate protection.",
      includes: ["Full coverage", "Satin or gloss", "Aftercare guidance"] },
  ],
  "ceramic-coating": [
    { id: "ceramic-1", name: "Gloss Seal", duration: "1 Day", price: null,
      desc: "Single-layer coating for easy maintenance.",
      includes: ["1-layer 9H", "Hydrophobic top", "6-mo check"] },
    { id: "ceramic-2", name: "Signature Ceramic", duration: "2 Days", price: null,
      desc: "Multi-layer coating with correction prep.",
      includes: ["Paint correction", "2–3 layers", "5-yr durability"] },
  ],
  "graphene-coating": [
    { id: "graphene-1", name: "Graphene Shield", duration: "2 Days", price: null,
      desc: "Heat-dispersing graphene coating with correction.",
      includes: ["Correction", "Anti-spot top", "Extended durability"] },
  ],
  "sound-damping": [
    { id: "sound-1", name: "Cabin Quiet", duration: "1 Day", price: null,
      desc: "Doors and floor treatment for a calmer ride.",
      includes: ["Butyl mats", "Acoustic foam", "Rattle fix"] },
  ],
  "multi-brand-car-service": [
    { id: "svc-1", name: "Essential Service", duration: "Half Day", price: null,
      desc: "Scheduled maintenance as per OEM plan.",
      includes: ["Oil & filter", "Inspection", "Digital report"] },
    { id: "svc-2", name: " Comprehensive Service", duration: "1 Day", price: null,
      desc: "Full service with diagnostics and fluids.",
      includes: ["All-point check", "Diagnostics", "Brake review"] },
  ],
  "premium-car-wash": [
    { id: "wash-1", name: "Express Wash", duration: "1–2 Hours", price: null,
      desc: "Safe exterior hand wash and dressing.",
      includes: ["Foam wash", "Wheels", "Tyre shine"] },
    { id: "wash-2", name: "Signature Wash", duration: "3–4 Hours", price: null,
      desc: "Exterior plus interior refresh.",
      includes: ["Wash", "Vacuum", "Interior wipe"] },
  ],
  "interior-exterior-detailing": [
    { id: "det-1", name: "Refresh Detail", duration: "1 Day", price: null,
      desc: "Interior steam plus exterior polish.",
      includes: ["Steam clean", "Polish", "Protect"] },
    { id: "det-2", name: "Concourse Detail", duration: "2 Days", price: null,
      desc: "Full correction and cabin restoration.",
      includes: ["Correction", "Leather care", "Coating"] },
  ],
  "body-shop-workshop": [
    { id: "body-1", name: "Spot Repair", duration: "1–3 Days", price: null,
      desc: "Localised dent and paint repair.",
      includes: ["Assess", "Repair", "Colour match"] },
  ],
  "car-upgrading-kits": [
    { id: "upg-1", name: "Lighting & Audio", duration: "1 Day", price: null,
      desc: "Curated lighting and audio upgrade fit.",
      includes: ["Consult", "Fit", "Calibrate"] },
  ],
  "car-accessories": [
    { id: "acc-1", name: "Fit & Finish", duration: "Half Day", price: null,
      desc: "Premium accessory selection and fitting.",
      includes: ["Recommend", "Fit", "Advise"] },
  ],
};
