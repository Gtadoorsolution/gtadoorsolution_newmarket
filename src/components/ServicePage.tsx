import Link from "next/link";
import Image from "next/image";
import { business } from "@/config/business";
import { telHref, waHref } from "@/lib/links";
import {
  findService,
  serviceHref,
  serviceImage,
  serviceImageAlt,
} from "@/content/services";
import type { ServicePageContent } from "@/content/service-page";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/schema/JsonLd";
import {
  serviceSchema,
  howToSchema,
  faqPageSchema,
  breadcrumbSchema,
} from "@/lib/schema";
import styles from "./ServicePage.module.css";

export default function ServicePage({ content }: { content: ServicePageContent }) {
  const self = findService(content.slug);
  const related = content.related
    .map((slug) => findService(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const schemas = [
    serviceSchema({
      name: self?.title ?? content.h1,
      description: content.metaDescription,
      url: `/services/${content.slug}`,
    }),
    howToSchema(content.howTo),
    faqPageSchema(content.faqs.map((f) => ({ question: f.question, answer: f.answer }))),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: self?.title ?? content.h1, path: `/services/${content.slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      {/* HERO */}
      <section className={styles.hero}>
        <div className="container">
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/services">Services</Link>
            <span>/</span>
            <span aria-current="page">{self?.title ?? content.h1}</span>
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
        {self && (
          <div className={styles.leadWrap}>
            <Image
              className={styles.leadImage}
              src={serviceImage(self)}
              alt={serviceImageAlt(self)}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 860px"
            />
          </div>
        )}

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

        {/* What we handle */}
        {content.whatWeDo && (
          <section className={styles.whatWeDo}>
            <h2>{content.whatWeDo.title}</h2>
            <div className={styles.wwdGrid}>
              {content.whatWeDo.items.map((it) => (
                <div key={it.name} className={styles.wwdCard}>
                  <h3>{it.name}</h3>
                  <p>{it.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* How it works */}
        <section className={styles.howto}>
          <h2>{content.howTo.name}</h2>
          <ol className={styles.steps}>
            {content.howTo.steps.map((s, i) => (
              <li key={s.name}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section className={styles.faq}>
          <h2>Frequently Asked Questions</h2>
          <FaqList items={content.faqs} />
        </section>
      </article>

      {/* CTA */}
      <div className="container">
        <CtaBand />
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className={`container ${styles.related}`}>
          <h2>Related Services</h2>
          <div className={styles.relatedGrid}>
            {related.map((s) => (
              <Link key={s.slug} href={serviceHref(s)} className={styles.relatedCard}>
                <strong>{s.title}</strong>
                <span>{s.short}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
