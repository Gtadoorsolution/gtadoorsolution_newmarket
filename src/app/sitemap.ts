import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { services } from "@/content/services";
import { landingPages } from "@/content/landing";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = business.domain.replace(/\/$/, "");
  const now = new Date();

  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  ) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1.0, "daily"),
    entry("/services", 0.8, "weekly"),
    entry("/pricing", 0.7, "monthly"),
    entry("/faq", 0.7, "monthly"),
    entry("/about", 0.5, "monthly"),
    entry("/contact", 0.6, "monthly"),

    // Service pages
    ...services.map((s) => entry(`/services/${s.slug}`, 0.8, "weekly")),

    // Location & combo landing pages (combos are highest-intent)
    ...landingPages.map((p) =>
      entry(`/${p.slug}`, p.kind === "combo" ? 0.9 : 0.8, "weekly")
    ),
  ];
}
