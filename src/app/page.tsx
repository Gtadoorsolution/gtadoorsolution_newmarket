import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/config/business";
import { telHref, waHref } from "@/lib/links";
import { services } from "@/content/services";
import { faqs } from "@/content/faqs";
import ServiceCard from "@/components/ServiceCard";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema } from "@/lib/schema";
import styles from "./Home.module.css";

export const metadata: Metadata = {
  title: "24/7 Locksmith in Newmarket, ON — Fast Lockout & Lock Services",
  description:
    "Locked out in Newmarket? Licensed 24/7 mobile locksmith — emergency lockouts, rekeying, lock changes, auto & commercial service. 20–40 min response. Call now.",
  alternates: { canonical: "/" },
};

const AREAS = [
  { href: "/newmarket-locksmith", label: "Newmarket" },
  { href: "/aurora-locksmith", label: "Aurora" },
  { href: "/richmond-hill-locksmith", label: "Richmond Hill" },
  { href: "/bradford-locksmith", label: "Bradford" },
  { href: "/barrie-locksmith", label: "Barrie" },
  { href: "/king-city-locksmith", label: "King City" },
];

const STEPS = [
  {
    title: "Call or message",
    text: "Tell us where you are and what's wrong. We give you a firm price and an honest ETA on the spot.",
  },
  {
    title: "We come to you",
    text: "Our mobile locksmith heads straight to your location — most of Newmarket in 20–40 minutes.",
  },
  {
    title: "Job done right",
    text: "We solve the problem on the first visit, confirm the price before we start, and back our work.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqPageSchema(faqs.map((f) => ({ question: f.question, answer: f.answer })))} />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.eyebrow}>24/7 Mobile Locksmith · Newmarket &amp; York Region</span>
          <h1 className={styles.h1}>
            Locksmith in Newmarket, ON — Fast, Reliable, Available 24/7
          </h1>
          <p className={styles.lead}>
            Locked out of your home, car or business in Newmarket? Our local mobile
            locksmith reaches most addresses in {business.responseTime}, any hour of
            the day or night. Upfront pricing, no hidden fees, and the job done right
            the first time.
          </p>
          <div className={styles.heroCtas}>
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
          <ul className={styles.heroTrust}>
            <li>✓ 20–40 min response</li>
            <li>✓ Open 24/7, holidays included</li>
            <li>✓ Upfront, no-surprise pricing</li>
            <li>✓ Local Newmarket team</li>
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container" id="services">
        <div className={styles.sectionHead}>
          <h2>Locksmith Services in Newmarket</h2>
          <p>
            From emergency lockouts to access control, we cover homes, vehicles and
            businesses across Newmarket and York Region.
          </p>
        </div>
        <div className={styles.serviceGrid}>
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      {/* WHY US + ENTITY PARAGRAPH (AEO) */}
      <section className={styles.whyWrap}>
        <div className={`container ${styles.why}`}>
          <div>
            <h2>Your Local Newmarket Locksmith</h2>
            <p>
              {business.name} is a 24/7 mobile locksmith company serving Newmarket,
              Ontario and the wider York Region — including Aurora, Richmond Hill,
              Bradford, King City and Barrie. We provide emergency lockout service,
              residential and commercial locksmith work, automotive key replacement,
              lock installation, rekeying and access control, with a typical response
              time of {business.responseTime}, available 24 hours a day, 7 days a week
              including holidays.
            </p>
            <p>
              Because we&apos;re fully mobile and based right here in York Region, we
              know the neighbourhoods — from the homes off Davis Drive to the shops on
              Main Street and commuters near the Newmarket GO Station. You get a real,
              local technician and a clear price before any work begins.
            </p>
          </div>
          <ul className={styles.whyList}>
            <li><strong>20–40 min</strong><span>typical response in Newmarket</span></li>
            <li><strong>24/7</strong><span>day, night, weekends &amp; holidays</span></li>
            <li><strong>6+ cities</strong><span>served across York Region</span></li>
            <li><strong>Upfront</strong><span>pricing with no hidden fees</span></li>
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container">
        <div className={styles.sectionHead}>
          <h2>How It Works</h2>
          <p>Getting help is fast and simple — three steps from call to solved.</p>
        </div>
        <ol className={styles.steps}>
          {STEPS.map((step, i) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepNum}>{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* SERVICE AREAS */}
      <section className="container">
        <div className={styles.sectionHead}>
          <h2>Areas We Serve</h2>
          <p>Mobile locksmith service across Newmarket and neighbouring communities.</p>
        </div>
        <div className={styles.areaGrid}>
          {AREAS.map((a) => (
            <Link key={a.href} href={a.href} className={styles.areaChip}>
              {a.label} Locksmith
            </Link>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <div className="container">
        <CtaBand />
      </div>

      {/* FAQ */}
      <section className="container" id="faq">
        <div className={styles.sectionHead}>
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers about cost, response time and how we work in Newmarket.</p>
        </div>
        <FaqList items={faqs} />
        <p className={styles.faqMore}>
          Have another question? <Link href="/faq">See all FAQs</Link> or{" "}
          <Link href="/contact">contact us</Link>.
        </p>
      </section>
    </>
  );
}
