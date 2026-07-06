import { business } from "@/config/business";

/**
 * Reusable Schema.org (JSON-LD) builders.
 * All values come from `business.ts` so NAP stays consistent everywhere.
 * Empty NAP fields (street/postal) are omitted instead of emitted blank.
 */

// TODO: add Google Business Profile, Yelp, Facebook URLs once profiles exist.
const SAME_AS: string[] = [];

const BUSINESS_ID = `${business.domain}/#business`;

function postalAddress() {
  const a = business.address;
  return {
    "@type": "PostalAddress",
    ...(a.streetAddress ? { streetAddress: a.streetAddress } : {}),
    addressLocality: a.addressLocality,
    addressRegion: a.addressRegion,
    ...(a.postalCode ? { postalCode: a.postalCode } : {}),
    addressCountry: a.addressCountry,
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Locksmith",
    "@id": BUSINESS_ID,
    name: business.name,
    url: business.domain,
    telephone: business.phone,
    email: business.email,
    image: `${business.domain}/opengraph-image`,
    priceRange: business.priceRange,
    description:
      "Licensed 24/7 mobile locksmith serving Newmarket and York Region. Emergency lockouts, residential, commercial and automotive locksmith services, lock installation, rekeying and access control.",
    address: postalAddress(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    areaServed: business.areaServed.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  };
}

export function serviceSchema(params: {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    url: `${business.domain}${params.url}`,
    serviceType: params.serviceType ?? params.name,
    provider: { "@id": BUSINESS_ID, "@type": "Locksmith", name: business.name },
    areaServed: business.areaServed.map((name) => ({ "@type": "City", name })),
  };
}

export function faqPageSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: { "@type": "Answer", text: it.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${business.domain}${it.path}`,
    })),
  };
}

export function howToSchema(params: {
  name: string;
  steps: { name: string; text: string }[];
  totalTime?: string; // ISO 8601 duration, e.g. "PT40M"
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: params.name,
    ...(params.totalTime ? { totalTime: params.totalTime } : {}),
    step: params.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}
