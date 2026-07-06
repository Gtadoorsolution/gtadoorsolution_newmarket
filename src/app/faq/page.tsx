import type { Metadata } from "next";
import Link from "next/link";
import { faqGroups, allFaqItems } from "@/content/faq-page";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/lib/schema";
import styles from "./Faq.module.css";

export const metadata: Metadata = {
  title: "Locksmith FAQ — Newmarket, ON | Costs, Response Time & Service",
  description:
    "Answers to common locksmith questions in Newmarket: cost, response time, service area, lockouts, rekeying and more. Licensed 24/7 local locksmith.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          faqPageSchema(
            allFaqItems.map((f) => ({ question: f.question, answer: f.answer }))
          ),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />

      <section className={`container ${styles.head}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span aria-current="page">FAQ</span>
        </nav>
        <h1>Locksmith FAQ — Newmarket &amp; York Region</h1>
        <p className={styles.lead}>
          Straight answers about cost, response time, service area and how we work.
          Don&apos;t see your question? <Link href="/contact">Get in touch</Link> and
          we&apos;ll help.
        </p>
      </section>

      <div className={`container ${styles.groups}`}>
        {faqGroups.map((group) => (
          <section key={group.category} className={styles.group}>
            <h2 className={styles.groupTitle}>{group.category}</h2>
            <FaqList items={group.items} />
          </section>
        ))}
      </div>

      <div className="container">
        <CtaBand />
      </div>
    </>
  );
}
