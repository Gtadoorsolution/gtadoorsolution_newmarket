import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import content from "@/content/services/deadbolt-installation";

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  alternates: { canonical: `/services/${content.slug}` },
};

export default function Page() {
  return <ServicePage content={content} />;
}
