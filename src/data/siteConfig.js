// ============================================================
// DETOX AUTO — Central Site Configuration
// Edit business data here. No secrets should live in this file.
// Secrets (email/DB credentials) belong in .env (see .env.example).
// ============================================================

export const siteConfig = {
  isDemo: true, // DUMMY - set to false before launch to allow search indexing
  name: "DETOX AUTO",
  legalName: "Detox Auto Detailing Studio",
  tagline: "Beyond Clean. Beyond Ordinary.",
  description:
    "DETOX AUTO is a premium automotive detailing studio in Prayagraj specialising in paint protection film, ceramic and graphene coatings, paint correction and luxury vehicle care.",
  url: "https://detoxauto.in",
  locale: "en_IN",

  // ---- Contact (DUMMY - replace before launch) ----
  contact: {
    phone: "+91 70074 76918",
    phoneDisplay: "+91 70074 76918",
    whatsapp: "917007476918", // digits only, country code first
    email: "hello@detoxauto.example.com", // DUMMY - replace before launch
    address: {
      line1: "Shop 12, Demo Complex", // DUMMY - replace before launch
      line2: "Civil Lines", // DUMMY - replace before launch
      city: "Prayagraj",
      state: "Uttar Pradesh",
      pincode: "211001", // DUMMY - replace before launch
      country: "India",
    },
    // Google Maps link & embed (DUMMY - replace before launch)
    mapsUrl: "https://maps.google.com/?q=Civil+Lines+Prayagraj", // DUMMY - replace before launch
    mapsEmbed: "https://www.google.com/maps?q=Civil+Lines+Prayagraj&output=embed", // DUMMY - replace before launch
    googleReviewsUrl: "", // DUMMY - replace before launch when real Google reviews link is ready
  },

  // ---- Business hours ----
  hours: [
    { day: "Monday – Saturday", time: "10:00 – 19:00" },
    { day: "Sunday", time: "Closed" },
  ],

  // ---- Social (DUMMY - replace before launch; leave empty to hide icons) ----
  social: {
    instagram: "https://instagram.com/detoxauto.in", // DUMMY - replace before launch
    facebook: "https://facebook.com/detoxauto.in", // DUMMY - replace before launch
    youtube: "https://youtube.com/@detoxauto", // DUMMY - replace before launch
    whatsapp: "https://wa.me/917007476918",
    whatsappDigits: "917007476918",
    linkedin: "",
  },

  // ---- Brand statistics (DUMMY sample only - replace before launch) ----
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
