// ============================================================
// DETOX AUTO — Services Data
// Single source of truth for service cards, detail pages & booking.
// ============================================================

export const services = [
  {
    slug: "paint-protection-film",
    title: "Paint Protection Film (PPF)",
    short: "Shield your paint from scratches, stone chips and daily wear with self-healing film.",
    featured: true,
    category: "Protection",
    icon: "Shield",
    image: "/images/services/ppf.webp",
    overview:
      "Our paint protection film is a virtually invisible, self-healing urethane layer applied to your vehicle's most vulnerable panels. It absorbs the impact of stone chips, road debris and swirl marks so your factory finish stays flawless for years.",
    includes: [
      "Computer-cut patterns tailored to your exact model",
      "Self-healing top coat that repairs light scratches with heat",
      "High-gloss or satin matte finish options",
      "Edge-wrapped installation with no lifted corners",
      "Coverage from partial front to full-vehicle",
    ],
    benefits: [
      { title: "Stone-chip defence", desc: "Absorbs impacts that would otherwise scar your paint." },
      { title: "Self-healing", desc: "Light swirls vanish with warmth from the sun or engine." },
      { title: "Resale value", desc: "Keeps factory paint pristine for a stronger resale." },
      { title: "Invisible", desc: "Optical clarity that disappears on the bodywork." },
    ],
    process: [
      { step: "01", title: "Decontamination", desc: "Paint is washed, clayed and polished to a perfect base." },
      { step: "02", title: "Pattern cutting", desc: "Software plots model-specific panels with wrapped edges." },
      { step: "03", title: "Film application", desc: "Installed in a dust-controlled bay using slip solution." },
      { step: "04", title: "Cure & inspect", desc: "Film is baked, edges sealed and quality checked." },
    ],
    faqs: [
      { q: "How long does PPF last?", a: "With proper care, premium film typically lasts 5–10 years depending on coverage and climate." },
      { q: "Can PPF be removed?", a: "Yes. It peels away cleanly without damaging factory paint when removed by a professional." },
      { q: "Does it work with ceramic coating?", a: "Absolutely — we recommend coating over PPF for even easier maintenance." },
    ],
    related: ["ceramic-coating", "graphene-coating", "paint-correction"],
  },
  {
    slug: "ceramic-coating",
    title: "Ceramic Coating",
    short: "A liquid-glass layer that locks in gloss and makes washing effortless.",
    featured: true,
    category: "Coating",
    icon: "Droplets",
    image: "/images/services/ceramic.webp",
    overview:
      "Ceramic coating bonds to your paint at a molecular level, forming a permanent hydrophobic shield. Water beads off instantly, contaminants struggle to stick, and your vehicle keeps a deep, showroom gloss between washes.",
    includes: [
      "Multi-stage paint decontamination",
      "Machine polish to remove existing defects",
      "Layered 9H ceramic application",
      "Hydrophobic top coat for water repellency",
      "Curing under controlled temperature",
    ],
    benefits: [
      { title: "Effortless cleaning", desc: "Dirt and grime release with a simple rinse." },
      { title: "Deep gloss", desc: "A wet-look shine that intensifies paint colour." },
      { title: "UV protection", desc: "Guards against oxidation and fading." },
      { title: "Chemical resistance", desc: "Resists bird droppings, tar and tree sap." },
    ],
    process: [
      { step: "01", title: "Assessment", desc: "We measure paint depth and document current condition." },
      { step: "02", title: "Correction", desc: "Machine polishing removes swirls before coating." },
      { step: "03", title: "Application", desc: "Coating is levelled panel by panel in a clean bay." },
      { step: "04", title: "Cure", desc: "Left to bond for 24 hours away from moisture." },
    ],
    faqs: [
      { q: "How long does ceramic coating last?", a: "Consumer-grade coatings last 1–2 years; our professional coatings are rated up to 5+ years with maintenance." },
      { q: "Will it stop scratches?", a: "It resists micro-marring and wash marks but is not a substitute for PPF against stone chips." },
      { q: "Can I wash the car normally?", a: "Yes — use a pH-neutral shampoo. Avoid automatic brushes." },
    ],
    related: ["graphene-coating", "paint-protection-film", "premium-car-wash"],
  },
  {
    slug: "graphene-coating",
    title: "Graphene Coating",
    short: "Next-generation coating with a harder, slicker, heat-resistant finish.",
    featured: false,
    category: "Coating",
    icon: "Sparkles",
    image: "/images/services/graphene.webp",
    overview:
      "Graphene coating takes surface protection further. Its carbon-matrix structure disperses heat, resists water-spotting and delivers an ultra-slick surface that stays cleaner for longer than traditional ceramics.",
    includes: [
      "Paint correction foundation",
      "Graphene-infused ceramic base layer",
      "Anti-static, slick top coat",
      "Reduced heat retention on dark panels",
      "Aftercare and maintenance guidance",
    ],
    benefits: [
      { title: "Less water spotting", desc: "Superior heat dispersion reduces etched water marks." },
      { title: "Slicker surface", desc: "Dust and dirt struggle to bond." },
      { title: "Stronger bond", desc: "Graphene matrix clings harder to clearcoat." },
      { title: "Cooler panels", desc: "Lower surface temps on black and dark paint." },
    ],
    process: [
      { step: "01", title: "Prep", desc: "Thorough decontamination and correction." },
      { step: "02", title: "Base layer", desc: "Graphene primer enhances bonding." },
      { step: "03", title: "Coat", desc: "Even application with cross-hatch technique." },
      { step: "04", title: "Stabilise", desc: "Cured in a climate-stable environment." },
    ],
    faqs: [
      { q: "Graphene vs ceramic — which is better?", a: "Graphene resists heat and water spots better; ceramic is often slightly glossier. We help you choose based on your vehicle and climate." },
      { q: "Can it go over PPF?", a: "Yes, graphene is excellent as a top coat over film." },
    ],
    related: ["ceramic-coating", "paint-protection-film", "interior-exterior-detailing"],
  },
  {
    slug: "sound-damping",
    title: "Sound Damping",
    short: "Cut road, tyre and engine noise for a quieter, more refined cabin.",
    featured: false,
    category: "Comfort",
    icon: "Volume2",
    image: "/images/services/sound.webp",
    overview:
      "Our sound damping treatment applies butyl-based mats and acoustic foam to doors, floors and panels, dramatically reducing road and wind noise and tightening audio performance for a more luxury-car feel.",
    includes: [
      "Door, floor and boot treatment",
      "Butyl damping mats with aluminium skin",
      "Acoustic foam for echo control",
      "Speaker-ring reinforcement",
      "Vibration and rattle elimination",
    ],
    benefits: [
      { title: "Quieter ride", desc: "Noticeably lower cabin noise at speed." },
      { title: "Better audio", desc: "Doors act as sealed enclosures for clearer sound." },
      { title: "Less fatigue", desc: "Reduced drone on long drives." },
      { title: "Thermal benefit", desc: "Mats add a layer of heat insulation." },
    ],
    process: [
      { step: "01", title: "Strip", desc: "Panels removed and surfaces cleaned." },
      { step: "02", title: "Apply mat", desc: "Damping sheets pressed to bare metal." },
      { step: "03", title: "Foam", desc: "Acoustic layer added where needed." },
      { step: "04", title: "Reassemble", desc: "Panels refitted and tested." },
    ],
    faqs: [
      { q: "Will it add weight?", a: "Only marginally — a few kilograms, far outweighed by the comfort gain." },
      { q: "Can it be done on any car?", a: "Yes, from hatchbacks to luxury SUVs." },
    ],
    related: ["interior-exterior-detailing", "car-upgrading-kits", "car-accessories"],
  },
  {
    slug: "multi-brand-car-service",
    title: "Genuine Multi-Brand Car Service",
    short: "Professional maintenance and servicing for every major brand.",
    featured: false,
    category: "Service",
    icon: "Wrench",
    image: "/images/services/service.webp",
    overview:
      "From scheduled maintenance to diagnostics, our technicians service all major brands using genuine-grade parts and transparent reporting — without the dealership price tag.",
    includes: [
      "Periodic servicing as per OEM schedule",
      "Computer diagnostics and fault scanning",
      "Brake, suspension and fluid checks",
      "Genuine-grade filters and lubricants",
      "Digital inspection report with photos",
    ],
    benefits: [
      { title: "Brand-agnostic", desc: "One trusted studio for your whole garage." },
      { title: "Transparent", desc: "Clear quotes and photo evidence." },
      { title: "Convenient", desc: "Service paired with detailing in one visit." },
      { title: "Warranty-safe", desc: "Maintains records without voiding cover." },
    ],
    process: [
      { step: "01", title: "Consult", desc: "We log your service history and needs." },
      { step: "02", title: "Inspect", desc: "Full health and diagnostics check." },
      { step: "03", title: "Service", desc: "Work carried out by certified techs." },
      { step: "04", title: "Report", desc: "Digital report and recommendations." },
    ],
    faqs: [
      { q: "Do you service luxury brands?", a: "Yes — Mercedes, BMW, Audi, Porsche, Jaguar, Land Rover and more." },
      { q: "Will it affect my warranty?", a: "No. We follow OEM schedules and keep full records." },
    ],
    related: ["premium-car-wash", "interior-exterior-detailing", "body-shop-workshop"],
  },
  {
    slug: "premium-car-wash",
    title: "Car Wash / Premium Car Wash",
    short: "A meticulous hand wash that treats your paint, not your patience.",
    featured: false,
    category: "Maintenance",
    icon: "Droplet",
    image: "/images/services/wash.webp",
    overview:
      "Our premium wash goes far beyond the drive-through. Using the two-bucket method, pH-balanced shampoos and soft microfibre, we lift dirt safely while protecting your coating or wax.",
    includes: [
      "Foam pre-soak and snow foam treatment",
      "Two-bucket hand wash with grit guards",
      "Wheel, arch and tyre dressing",
      "Interior vacuum and quick wipe-down",
      "Tyre and trim dressing",
    ],
    benefits: [
      { title: "Swirl-free", desc: "Safe method protects your finish." },
      { title: "Fast", desc: "Express options for regular upkeep." },
      { title: "Complete", desc: "Inside and out, every time." },
      { title: "Coating-safe", desc: "Maintains hydrophobic layers." },
    ],
    process: [
      { step: "01", title: "Pre-rinse", desc: "Loose dirt removed with low-pressure water." },
      { step: "02", title: "Foam", desc: "Snow foam breaks down grime safely." },
      { step: "03", title: "Hand wash", desc: "Two-bucket method, panel by panel." },
      { step: "04", title: "Finish", desc: "Dry, dress and detail edges." },
    ],
    faqs: [
      { q: "How often should I wash?", a: "Every 1–2 weeks to protect coatings and paint." },
      { q: "Do you offer a maintenance plan?", a: "Yes — ask about our recurring membership." },
    ],
    related: ["interior-exterior-detailing", "ceramic-coating", "multi-brand-car-service"],
  },
  {
    slug: "interior-exterior-detailing",
    title: "Interior & Exterior Detailing",
    short: "A complete refresh of every surface inside and out.",
    featured: false,
    category: "Detailing",
    icon: "Sparkle",
    image: "/images/about/team.webp",
    overview:
      "Our signature detailing package restores your vehicle to better-than-new. From steam-cleaned upholstery to machine-polished paint, every surface is treated with craft and care.",
    includes: [
      "Full exterior decontamination and polish",
      "Interior steam clean and leather conditioning",
      "Dashboard, vents and trim restoration",
      "Glass, mirrors and badge detailing",
      "Engine bay dressing (optional)",
    ],
    benefits: [
      { title: "Like-new feel", desc: "Cabin smells and looks refreshed." },
      { title: "Protected surfaces", desc: "UV and wear protection applied." },
      { title: "Healthier cabin", desc: "Steam removes allergens and bacteria." },
      { title: "Value", desc: "Protects your investment inside and out." },
    ],
    process: [
      { step: "01", title: "Deep clean", desc: "Interior extraction and exterior wash." },
      { step: "02", title: "Correct", desc: "Polish paint, condition leather." },
      { step: "03", title: "Protect", desc: "Coatings on surfaces and trim." },
      { step: "04", title: "Finalise", desc: "Detailing of edges, glass and badges." },
    ],
    faqs: [
      { q: "How long does full detailing take?", a: "Typically 1–2 days depending on vehicle size and condition." },
      { q: "Do you remove stains and odours?", a: "Yes — steam and enzymatic treatments target both." },
    ],
    related: ["ceramic-coating", "sound-damping", "premium-car-wash"],
  },
  {
    slug: "body-shop-workshop",
    title: "Body Shop / Workshop",
    short: "Professional body repair and workshop services under one roof.",
    featured: false,
    category: "Repair",
    icon: "Hammer",
    image: "/images/services/body.webp",
    overview:
      "Dents, scratches and paint damage are handled in our fully equipped workshop. We blend factory-matched paint and finish every panel to a seamless, factory-grade standard.",
    includes: [
      "Denting and panel beating",
      "Computer-matched paint mixing",
      "Spray booth finishing",
      "Scratch and scuff repair",
      "Rust treatment and prevention",
    ],
    benefits: [
      { title: "Factory finish", desc: "Colour-matched and baked for durability." },
      { title: "One stop", desc: "Repair and detail combined." },
      { title: "Insurance ready", desc: "Documentation for claims." },
      { title: "Protected", desc: "Repaired areas can be coated after." },
    ],
    process: [
      { step: "01", title: "Assess", desc: "Damage documented with estimate." },
      { step: "02", title: "Repair", desc: "Panel work and surface prep." },
      { step: "03", title: "Paint", desc: "Booth-applied, colour-matched finish." },
      { step: "04", title: "Refine", desc: "Polish and quality inspection." },
    ],
    faqs: [
      { q: "Can you match my exact colour?", a: "Yes — we use manufacturer codes and spectrophotometer matching." },
      { q: "Should I coat after repair?", a: "We recommend ceramic or graphene on the repaired panel." },
    ],
    related: ["paint-protection-film", "ceramic-coating", "multi-brand-car-service"],
  },
  {
    slug: "car-upgrading-kits",
    title: "Car Upgrading Kits",
    short: "Thoughtful upgrades that elevate performance, comfort and style.",
    featured: false,
    category: "Upgrade",
    icon: "Zap",
    image: "/images/services/upgrade.webp",
    overview:
      "From lighting and infotainment to lighting and performance accessories, our upgrade kits are chosen and fitted by professionals so every addition feels factory-intended.",
    includes: [
      "LED and ambient lighting kits",
      "Infotainment and audio upgrades",
      "Performance and handling parts",
      "Exterior styling packages",
      "Professional fitting and calibration",
    ],
    benefits: [
      { title: "Curated", desc: "Only vetted, compatible parts." },
      { title: "Fitted right", desc: "No DIY guesswork." },
      { title: "Reversible", desc: "Tasteful upgrades that respect the car." },
      { title: "Supported", desc: "Calibration and aftercare included." },
    ],
    process: [
      { step: "01", title: "Consult", desc: "We understand your goals." },
      { step: "02", title: "Spec", desc: "Parts selected for your model." },
      { step: "03", title: "Fit", desc: "Installed by specialists." },
      { step: "04", title: "Verify", desc: "Tested and calibrated." },
    ],
    faqs: [
      { q: "Will upgrades affect warranty?", a: "We only fit compatible, warranty-conscious parts and advise per case." },
      { q: "Can I finance upgrades?", a: "Ask in store about package options." },
    ],
    related: ["car-accessories", "sound-damping", "body-shop-workshop"],
  },
  {
    slug: "car-accessories",
    title: "Car Accessories",
    short: "Premium accessories and add-ons chosen for lasting quality.",
    featured: false,
    category: "Accessories",
    icon: "Package",
    image: "/images/services/accessories.webp",
    overview:
      "We stock and fit a curated range of premium accessories — floor mats, seat covers, sun films, organizers and protection gear — selected for fit, durability and finish.",
    includes: [
      "Custom-fit floor and boot mats",
      "Premium seat covers and cushions",
      "Sun-control and privacy films",
      "Organisers and storage solutions",
      "Exterior protection accessories",
    ],
    benefits: [
      { title: "Perfect fit", desc: "Model-specific accessories." },
      { title: "Premium feel", desc: "Materials that match the interior." },
      { title: "Protection", desc: "Guards resale and daily wear." },
      { title: "Fitted", desc: "Professional installation available." },
    ],
    process: [
      { step: "01", title: "Browse", desc: "Curated range shown for your model." },
      { step: "02", title: "Choose", desc: "We recommend the best fit." },
      { step: "03", title: "Fit", desc: "Installed cleanly and securely." },
      { step: "04", title: "Care", desc: "Maintenance advice provided." },
    ],
    faqs: [
      { q: "Do you fit what I buy?", a: "Yes — most accessories include fitting." },
      { q: "Are sun films legal?", a: "We fit films within local regulations; ask for guidance." },
    ],
    related: ["car-upgrading-kits", "sound-damping", "interior-exterior-detailing"],
  },
];

// Helper lookups
export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);
export const featuredServices = services.filter((s) => s.featured);

export default services;
