export interface ServiceItem {
  slug: string;
  title: string;
  /** Short blurb for cards and grids. */
  short: string;
  /** Optional real photo. Put the file in `public/services/` and set the path
   *  here, e.g. "/services/lock-rekeying.jpg". See public/services/README.md.
   *  When empty, a generated branded banner is shown instead.
   *  Displayed via next/image, so it's auto-optimized (WebP/AVIF + responsive). */
  image?: string;
}

/** Canonical list of the 8 core services. Reused by the homepage grid,
 *  /services overview, footer and combo pages. */
export const services: ServiceItem[] = [
  {
    slug: "emergency-lockout",
    title: "Emergency Lockout",
    short:
      "Locked out of your home, car or business? Our mobile locksmith reaches most of Newmarket in 20–40 minutes, day or night.",
  },
  {
    slug: "residential-locksmith",
    title: "Residential Locksmith",
    short:
      "Lock changes, rekeys, deadbolts and home-security upgrades for houses, condos and rental units across Newmarket.",
  },
  {
    slug: "commercial-locksmith",
    title: "Commercial Locksmith",
    short:
      "Master key systems, high-security locks, panic bars and fast lockout response for offices, stores and warehouses.",
  },
  {
    slug: "car-locksmith",
    title: "Car Locksmith",
    short:
      "Locked out of your vehicle or lost your only key? We open cars damage-free and cut & program replacement keys and fobs.",
  },
  {
    slug: "lock-installation",
    title: "Lock Installation",
    short:
      "Supply and install new locks, deadbolts and smart locks from trusted brands — fitted correctly the first time.",
  },
  {
    slug: "lock-rekeying",
    title: "Lock Rekeying",
    short:
      "Keep your existing hardware but change who has access — fast, affordable rekeying for new homeowners and landlords.",
  },
  {
    slug: "access-control",
    title: "Access Control",
    short:
      "Keypad, fob, card and smartphone entry systems for businesses that need to control and track who comes in.",
  },
  {
    slug: "deadbolt-installation",
    title: "Deadbolt Installation",
    short:
      "Add a Grade-1 deadbolt or upgrade weak locks to harden your doors against forced entry and break-ins.",
  },
];

export const serviceHref = (s: ServiceItem) => `/services/${s.slug}`;

/** Real photo if provided, otherwise the generated branded banner. */
export const serviceImage = (s: ServiceItem) =>
  s.image ?? `/img/service/${s.slug}`;

export const serviceImageAlt = (s: ServiceItem) =>
  `${s.title} in Newmarket, ON — GTA Door Solutions`;

export const findService = (slug: string) =>
  services.find((s) => s.slug === slug);
