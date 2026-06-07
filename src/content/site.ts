// ============================================================
// EDIT THIS FILE TO UPDATE WEBSITE CONTENT
// All text shown across the site is sourced from here.
// No code knowledge required — just change the strings.
//
// NOTE: All product / category images live in src/assets/products/
// and are mapped in src/content/collections.ts. Replace any file
// in that folder (keep the same filename) to swap a photo —
// no code change required.
// ============================================================

export const site = {
  name: "Om Shanti Jewellers",
  tagline: "Timeless jewellery, sacred craftsmanship.",
  shortDescription:
    "A trusted family jeweller offering fine gold and silver jewellery, silver articles, crystals, gemstones, and authentic astrology services.",

  // Contact details — edit these to your real numbers/address
  phone: "+91 97527 21761",
  whatsapp: "919752721761", // digits only, with country code, no '+'
  email: "contact@omshantijewellers.in",
  address: {
    line1: "Om Shanti Jewellers",
    line2: "Sadar",
    city: "Jabalpur",
    state: "Madhya Pradesh (M.P.)",
    pincode: "",
    country: "India",
  },

  hours: [
    { day: "Monday – Saturday", time: "10:30 AM – 8:30 PM" },
    { day: "Sunday", time: "11:00 AM – 6:00 PM" },
  ],

  // Google Maps — resolved from https://share.google/5GVIUPOl5MkeqGvgt
  // (Om Shanti Jewellers, Sadar, Jabalpur). The query-based embed URL works
  // without an API key; Google Maps resolves it to the exact business listing.
  googleMapsEmbedSrc:
    "https://www.google.com/maps?q=Om+Shanti+Jewellers+Sadar+Jabalpur&output=embed",
  googleMapsLink:
    "https://www.google.com/maps/search/?api=1&query=Om+Shanti+Jewellers+Sadar+Jabalpur",
  googleMapsDirectionsLink:
    "https://www.google.com/maps/dir/?api=1&destination=Om+Shanti+Jewellers+Sadar+Jabalpur",

  social: {
    instagram: "https://instagram.com/om_shanti_jewellers214",
    facebook: "https://facebook.com/",
    googleReviews: "https://www.google.com/search?q=Om+Shanti+Jewellers+Sadar+Jabalpur",
  },

  // SEO keywords used across pages
  seoKeywords: [
    "Jewellery Shop in Jabalpur",
    "Gold Jewellery in Jabalpur",
    "Silver Articles in Jabalpur",
    "Crystal Store in Jabalpur",
    "Kundali Analysis in Jabalpur",
    "Vedic Numerology in Jabalpur",
    "Astrologer in Jabalpur",
    "Gemstone Recommendation Jabalpur",
  ],

  // ============================================================
  // ANALYTICS PLACEHOLDERS — leave empty until ready.
  // Fill these in later (no code change needed elsewhere).
  // The site reads these in src/routes/__root.tsx.
  // ============================================================
  analytics: {
    googleAnalyticsId: "",          // e.g. "G-XXXXXXXXXX"
    googleSearchConsoleToken: "",   // e.g. content of <meta name="google-site-verification">
  },
};

export const whatsappLink = (
  message = "Hello OM Shanti Jewellers, I would like more information."
) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
