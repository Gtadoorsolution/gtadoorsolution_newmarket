import { services, findService } from "@/content/services";
import { renderServiceBanner } from "@/lib/serviceBanner";

// Pre-render one banner per service at build time.
export const dynamic = "force-static";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const service = findService(slug);
  return renderServiceBanner(service?.title ?? "Locksmith Services");
}
