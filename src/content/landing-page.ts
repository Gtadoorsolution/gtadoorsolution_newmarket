import type { Faq } from "@/content/faqs";
import type { ServiceSection } from "@/content/service-page";

/** Shared shape for geo landing pages: location pages and service+location combos. */
export interface LandingPageContent {
  slug: string;
  kind: "location" | "combo";

  metaTitle: string;
  metaDescription: string;

  /** Breadcrumb / page label, e.g. "Newmarket Locksmith". */
  crumb: string;

  h1: string;
  /** First paragraph — primary keyword in the first 100 words. */
  intro: string;

  /** Optional real photo. Put the file in `public/services/` and set the path
   *  here (e.g. "/services/newmarket.jpg"). Empty → generated banner. */
  image?: string;

  highlights: string[];
  sections: ServiceSection[];

  /** Show the 8-service grid (used on location pages). */
  showServices?: boolean;
  servicesHeading?: string;

  faqs: Faq[];

  /** Internal links to nearby areas or related services. */
  nearby?: { label: string; href: string }[];
  nearbyHeading?: string;

  /** For combos: the service type for Service schema. */
  serviceType?: string;
}
