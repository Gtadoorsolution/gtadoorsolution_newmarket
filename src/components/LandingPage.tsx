import Link from "next/link";
import Image from "next/image";
import { business } from "@/config/business";
import { telHref, waHref } from "@/lib/links";
import { services } from "@/content/services";
import { landingImage, landingImageAlt } from "@/content/landing";
import type { LandingPageContent } from "@/content/landing-page";
import ServiceCard from "@/components/ServiceCard";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema, serviceSchema } from "@/lib/schema";
import styles from "./LandingPage.module.css";

export default function LandingPage({ content }: { content: LandingPageContent }) {
  const schemas: object[] = [
    faqPageSchema(content.faqs.map((f) => ({ question: f.question, answer: f.answer }))),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: content.crumb, path: `/${content.slug}` },
    ]),
  ];
  if (content.kind === "combo") {
    schemas.push(
      serviceSchema({
        name: content.crumb,
        description: content.metaDescription,
        url: `/${content.slug}`,
        serviceType: content.serviceType ?? content.crumb,
      })
    );
  }

  return (
    <>
      <JsonLd data={schemas} />

      {/* HERO */}
      <section className={styles.hero}>
        <div className="container">
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page">{content.crumb}</span>
          </nav>
          <h1 className={styles.h1}>{content.h1}</h1>
          <p className={styles.intro}>{content.intro}</p>
          <div className={styles.ctas}>
            <a href={telHref} className="btn btn-call">
              Call Now — {business.phoneDisplay}
            </a>
            <Link href="/contact" className="btn btn-brand">
              Get a Free Quote
            </Link>
            <a href={waHref} className="btn btn-wa" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
          <ul className={styles.highlights}>
            {content.highlights.map((h) => (
              <li key={h}>✓ {h}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* BODY */}
      <article className={`container ${styles.body}`}>
        <div className={styles.leadWrap}>
          <Image
            className={styles.leadImage}
            src={landingImage(content)}
            alt={landingImageAlt(content)}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 900px"
          />
        </div>

        <div className={styles.prose}>
          {content.sections.map((sec) => (
            <section key={sec.h2}>
              <h2>{sec.h2}</h2>
              {sec.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          ))}
        </div>

        {content.showServices && (
          <section className={styles.servicesBlock}>
            <h2>{content.servicesHeading ?? "Our locksmith services"}</h2>
            <div className={styles.grid}>
              {services.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </section>
        )}

        <section className={styles.faq}>
          <h2>Frequently Asked Questions</h2>
          <FaqList items={content.faqs} />
        </section>
      </article>

      {/* CTA */}
      <div className="container">
        <CtaBand />
      </div>

      {/* Nearby / related */}
      {content.nearby && content.nearby.length > 0 && (
        <section className={`container ${styles.nearby}`}>
          <h2>{content.nearbyHeading ?? "Nearby Areas We Serve"}</h2>
          <div className={styles.nearbyGrid}>
            {content.nearby.map((n) => (
              <Link key={n.href} href={n.href} className={styles.chip}>
                {n.label}
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
