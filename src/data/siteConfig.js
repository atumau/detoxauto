// ============================================================
// DETOX AUTO — Central Site Configuration
// Edit business data here. No secrets should live in this file.
// Secrets (email/DB credentials) belong in .env (see .env.example).
// ============================================================

export const siteConfig = {
  name: "DETOX AUTO",
  legalName: "Detox Auto Detailing Studio",
  tagline: "Beyond Clean. Beyond Ordinary.",
  description:
    "DETOX AUTO at Shree Ram Chauraha, Raj Marg 330, Bhadri Near Malaka, Prayagraj offers periodic car service, foam car wash, paint protection film (PPF), ceramic & graphene coatings, denting-painting, and full detailing for Indian and luxury vehicles.",
  url: "https://www.detoxauto.in",
  locale: "en_IN",
  serviceAreas: [
    "Prayagraj",
    "Allahabad",
    "Bhadri",
    "Malaka",
    "Phaphamau",
    "Civil Lines",
    "Naini",
    "Jhunsi",
    "Dhoomanganj",
    "George Town",
    "Kareli",
  ],

  // ---- Contact ----
  contact: {
    phone: "+91 70074 76918",
    phoneDisplay: "+91 70074 76918",
    whatsapp: "917007476918", // digits only, country code first
    email: "hello@detoxauto.in",
    address: {
      line1: "Shree Ram Chauraha, Raj Marg 330",
      line2: "Bhadri Near Malaka",
      city: "Prayagraj",
      state: "Uttar Pradesh",
      pincode: "",
      country: "India",
    },
    // Google Maps link & embed
    mapsUrl: "https://maps.google.com/?q=Shree+Ram+Chauraha+Raj+Marg+330+Bhadri+Near+Malaka+Prayagraj",
    mapsEmbed: "https://www.google.com/maps?q=Shree+Ram+Chauraha+Raj+Marg+330+Bhadri+Near+Malaka+Prayagraj&output=embed",
    googleReviewsUrl: "",
  },

  // ---- Business hours ----
  hours: [
    { day: "Monday – Saturday", time: "10:00 – 19:00" },
    { day: "Sunday", time: "Closed" },
  ],

  // ---- Social (leave empty to hide icons) ----
  social: {
    instagram: "https://instagram.com/detoxauto.in",
    facebook: "https://facebook.com/detoxauto.in",
    youtube: "https://youtube.com/@detoxauto",
    whatsapp: "https://wa.me/917007476918",
    whatsappDigits: "917007476918",
    linkedin: "",
  },

  // ---- Brand statistics ----
  stats: [
    { value: 5, suffix: "+", label: "Years of detailing craft" },
    { value: 500, suffix: "+", label: "Vehicles detailed" },
    { value: 10, suffix: "", label: "Specialist car services" },
    { value: 100, suffix: "%", label: "Hand-finished obsession" },
  ],

  // ---- Pricing configuration ----
  // Set to true if you have real prices; keep false to show "Request a Quote".
  pricingEnabled: false,
  currency: "INR",
  currencySymbol: "₹",

  // ---- Booking configuration ----
  booking: {
    minLeadDays: 1, // earliest bookable day from today
    maxLeadDays: 60, // latest bookable day
    slotDurationMins: 60,
    // Default weekly availability (0 = Sunday ... 6 = Saturday; Sunday closed)
    workingDays: [1, 2, 3, 4, 5, 6],
    slots: ["10:00", "12:00", "14:00", "16:00", "18:00"],
  },

  // ---- Brand colour swatches (mirrors CSS tokens for JS use) ----
  colors: {
    royalBlue: "#0878C9",
    deepNavy: "#0B1F33",
    electricBlue: "#168FE5",
    metallicSilver: "#C9D0D8",
    white: "#FFFFFF",
    charcoal: "#292D33",
  },
};

export default siteConfig;
