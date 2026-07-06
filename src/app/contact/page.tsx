import type { Metadata } from "next";
import { business } from "@/config/business";
import { telHref, mailHref, waHref } from "@/lib/links";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import styles from "./Contact.module.css";

export const metadata: Metadata = {
  title: "Contact Us — 24/7 Locksmith in Newmarket, ON",
  description:
    "Contact our Newmarket locksmith 24/7. Call, WhatsApp or request a free quote online. Fast 20–40 min response across Newmarket & York Region.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className={`container ${styles.head}`}>
        <span className={styles.eyebrow}>Contact</span>
        <h1>Contact Your Newmarket Locksmith</h1>
        <p className={styles.lead}>
          Locked out or planning ahead? Reach us 24/7 — we answer the phone day and
          night and reach most of Newmarket in {business.responseTime}.
        </p>
      </section>

      <section className={`container ${styles.grid}`}>
        {/* Direct contact */}
        <div className={styles.info}>
          <h2>Talk to us now</h2>
          <a href={telHref} className={`btn btn-call ${styles.bigBtn}`}>
            Call {business.phoneDisplay}
          </a>
          <a
            href={waHref}
            className={`btn btn-wa ${styles.bigBtn}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Message on WhatsApp
          </a>

          <ul className={styles.meta}>
            <li>
              <span>Email</span>
              <a href={mailHref}>{business.email}</a>
            </li>
            <li>
              <span>Hours</span>
              <strong>Open 24/7 — Mon–Sun, holidays included</strong>
            </li>
            <li>
              <span>Service area</span>
              <strong>{business.areaServed.join(", ")}</strong>
            </li>
          </ul>
        </div>

        {/* Form */}
        <div className={styles.formCol}>
          <h2>Request a free quote</h2>
          <p className={styles.formNote}>
            Tell us what you need and we&apos;ll call you back with an upfront price.
          </p>
          <ContactForm />
        </div>
      </section>

      {/* Service-area map */}
      <section className={`container ${styles.mapWrap}`}>
        <h2 className={styles.mapTitle}>Serving Newmarket &amp; York Region</h2>
        <iframe
          className={styles.map}
          title="Newmarket service area map"
          src="https://maps.google.com/maps?q=Newmarket,ON&z=11&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
