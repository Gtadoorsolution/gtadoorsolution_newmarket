import type { LandingPageContent } from "@/content/landing-page";

// Locations
import newmarket from "@/content/locations/newmarket-locksmith";
import aurora from "@/content/locations/aurora-locksmith";
import richmondHill from "@/content/locations/richmond-hill-locksmith";
import bradford from "@/content/locations/bradford-locksmith";
import barrie from "@/content/locations/barrie-locksmith";
import kingCity from "@/content/locations/king-city-locksmith";

// Service + location combos
import emergencyNewmarket from "@/content/combos/emergency-locksmith-newmarket";
import carNewmarket from "@/content/combos/car-locksmith-newmarket";
import commercialNewmarket from "@/content/combos/commercial-locksmith-newmarket";
import residentialNewmarket from "@/content/combos/residential-locksmith-newmarket";

export const landingPages: LandingPageContent[] = [
  newmarket,
  aurora,
  richmondHill,
  bradford,
  barrie,
  kingCity,
  emergencyNewmarket,
  carNewmarket,
  commercialNewmarket,
  residentialNewmarket,
];

const landingMap = new Map(landingPages.map((p) => [p.slug, p]));

export const getLanding = (slug: string) => landingMap.get(slug);

/** Real photo if provided, otherwise the generated branded banner. */
export const landingImage = (p: LandingPageContent) =>
  p.image ?? `/img/landing/${p.slug}`;

export const landingImageAlt = (p: LandingPageContent) =>
  `${p.crumb} — GTA Door Solutions`;
