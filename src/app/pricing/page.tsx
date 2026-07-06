import type { Metadata } from "next";
import Link from "next/link";
import { pricing } from "@/content/pricing";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import styles from "./Pricing.module.css";

export const metadata: Metadata = {
  title: "Locksmith Pricing in Newmarket, ON — Transparent, Upfront Rates",
  description:
    "Transparent locksmith pricing in Newmarket. See typical costs for lockouts, rekeying, lock & deadbolt installation. Always quoted upfront, no hidden fees.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />

      <section className={`container ${styles.head}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span aria-current="page">Pricing</span>
        </nav>
        <h1>Locksmith Pricing in Newmarket</h1>
        <p className={styles.lead}>
          We believe in honest, upfront pricing — no surprise fees and no inflated
          after-hours charges. The ranges below give you a realistic idea of typical
          costs in Newmarket. Your exact price is always confirmed before any work
          begins.
        </p>
      </section>

      <section className="container">
        <div className={styles.table} role="table" aria-label="Locksmith pricing">
          <div className={`${styles.row} ${styles.header}`} role="row">
            <span role="columnheader">Service</span>
            <span role="columnheader">Typical range</span>
            <span role="columnheader">Notes</span>
          </div>
          {pricing.map((row) => (
            <div key={row.service} className={styles.row} role="row">
              <span className={styles.service} role="cell">{row.service}</span>
              <span className={styles.range} role="cell">{row.range}</span>
              <span className={styles.note} role="cell">{row.note}</span>
            </div>
          ))}
        </div>

        <p className={styles.disclaimer}>
          Prices are typical ranges for guidance only and can vary with the lock,
          hardware and complexity of the job. We always give you a firm, all-in quote
          before starting — <Link href="/contact">request your free quote</Link> or
          call us any time.
        </p>
      </section>

      <div className="container">
        <CtaBand heading="Want an exact price? Just ask." />
      </div>
    </>
  );
}
