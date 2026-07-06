import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import ServiceCard from "@/components/ServiceCard";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import styles from "./Services.module.css";

export const metadata: Metadata = {
  title: "Locksmith Services in Newmarket, ON — Home, Auto & Commercial",
  description:
    "Full range of locksmith services in Newmarket & York Region: emergency lockouts, rekeying, lock installation, auto keys, commercial & access control. 24/7. Call now.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className={`container ${styles.head}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span aria-current="page">Services</span>
        </nav>
        <h1>Locksmith Services in Newmarket &amp; York Region</h1>
        <p className={styles.lead}>
          From emergency lockouts to access control, our local mobile locksmith covers
          homes, vehicles and businesses across Newmarket, Aurora, Richmond Hill,
          Bradford, King City and Barrie — 24 hours a day, 7 days a week. Choose a
          service below to learn more, or call us for fast help right now.
        </p>
      </section>

      <section className="container">
        <div className={styles.grid}>
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      <div className="container">
        <CtaBand />
      </div>
    </>
  );
}
