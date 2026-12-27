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
    "DETOX AUTO is a premium automotive detailing studio specialising in paint protection film, ceramic and graphene coatings, paint correction and luxury vehicle care.",
  url: "https://detoxauto.example.com", // replace with production domain
  locale: "en_IN",

  // ---- Contact (edit freely) ----
  contact: {
    phone: "+91 98765 43210",
    phoneDisplay: "+91 98765 43210",
    whatsapp: "919876543210", // digits only, country code first
    email: "hello@detoxauto.example.com",
    address: {
      line1: "Plot 24, Sector 12, Industrial Area",
      line2: "Gomti Nagar Extension",
      city: "Lucknow",
      state: "Uttar Pradesh",
      pincode: "226010",
      country: "India",
    },
    // Google Maps link (replace with your real embed/share URL)
    mapsUrl: "https://maps.google.com/?q=DETOX+AUTO+Lucknow",
    mapsEmbed: "", // optional iframe src for contact page
  },

  // ---- Business hours (edit freely) ----
  hours: [
    { day: "Monday – Saturday", time: "09:00 – 19:00" },
    { day: "Sunday", time: "10:00 – 16:00" },
  ],

  // ---- Social (edit freely) ----
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    whatsapp: "https://wa.me/919876543210",
    whatsappDigits: "919876543210",
    linkedin: "",
  },

  // ---- Brand statistics (edit freely, do not inflate) ----
  stats: [
    { value: 12, suffix: "+", label: "Years of detailing craft" },
    { value: 3500, suffix: "+", label: "Vehicles perfected" },
    { value: 9, suffix: "", label: "Premium brand specialists" },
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
    // Default weekly availability (0 = Sunday ... 6 = Saturday)
    workingDays: [1, 2, 3, 4, 5, 6],
    slots: ["09:00", "11:00", "13:00", "15:00", "17:00"],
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
