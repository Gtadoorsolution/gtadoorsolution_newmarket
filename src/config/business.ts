// src/config/business.ts — single source of truth for NAP & contacts.
// Fill every TODO with REAL data before launch. Do not invent values.

export const business = {
  name: "GTA Door Solutions",            // TODO: confirm exact brand for Newmarket
  legalName: "GTA Door Solutions",

  // --- Contact ---
  phone: "+14375007049",                 // E.164 for tel: links
  phoneDisplay: "(437) 500-7049",        // human-readable
  whatsapp: "14375007049",               // digits only for wa.me link
  email: "info@example.com",             // TODO: branded email (currently gmail — replace)

  // --- Web ---
  domain: "https://www.locksmithgta24.ca",

  // --- Location (service-area business; street added later) ---
  address: {
    streetAddress: "",                   // TODO: add when physical address is ready
    addressLocality: "Newmarket",
    addressRegion: "ON",
    postalCode: "",                      // TODO
    addressCountry: "CA",
  },
  geo: { latitude: 44.0592, longitude: -79.4613 }, // Newmarket centre

  // --- Operations ---
  openingHours: "Mo-Su 00:00-23:59",     // 24/7
  responseTime: "20–40 minutes",
  foundedYear: null as number | null,    // TODO: real year ("Serving since …")

  areaServed: [
    "Newmarket", "Aurora", "Richmond Hill",
    "Bradford", "King City", "Barrie",
  ],

  priceRange: "$$",
} as const;

export type Business = typeof business;
