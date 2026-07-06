import { landingPages, getLanding } from "@/content/landing";
import { renderServiceBanner } from "@/lib/serviceBanner";

// Pre-render one banner per location/combo landing page at build time.
export const dynamic = "force-static";

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const content = getLanding(slug);
  return renderServiceBanner(content?.crumb ?? "Locksmith Services");
}
