import type { Faq } from "@/content/faqs";

export interface ServiceSection {
  h2: string;
  /** One or more paragraphs of body copy. */
  body: string[];
}

export interface ServicePageContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;

  h1: string;
  /** First paragraph — must contain the primary keyword in the first 100 words. */
  intro: string;

  /** Short trust bullets shown under the hero. */
  highlights: string[];

  /** Main body sections (H2 + paragraphs). */
  sections: ServiceSection[];

  /** Optional "what we handle" card grid. */
  whatWeDo?: {
    title: string;
    items: { name: string; text: string }[];
  };

  /** Process steps — rendered visually and as HowTo schema. */
  howTo: {
    name: string;
    totalTime?: string; // ISO 8601, e.g. "PT40M"
    steps: { name: string; text: string }[];
  };

  /** Service-specific FAQs (also emitted as FAQPage schema). */
  faqs: Faq[];

  /** Related service slugs for internal linking. */
  related: string[];
}
