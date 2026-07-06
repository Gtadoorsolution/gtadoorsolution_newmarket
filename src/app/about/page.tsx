import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/config/business";
import { telHref } from "@/lib/links";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import styles from "./About.module.css";

export const metadata: Metadata = {
  title: "About Us — Local Locksmith in Newmarket, ON",
  description:
    "Learn about our local 24/7 mobile locksmith serving Newmarket & York Region. Fast response, honest upfront pricing, and home, auto & commercial expertise.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Local & mobile",
    text: "We're based in York Region and come to you — no shop visit, no tow, no waiting days for an appointment.",
  },
  {
    title: "Honest pricing",
    text: "You get a clear price before any work starts, with no hidden fees and no inflated after-hours charges.",
  },
  {
    title: "Available 24/7",
    text: "Real people answer day and night, including weekends and holidays, and we prioritise true emergencies.",
  },
  {
    title: "Done right",
    text: "We use trusted, repairable hardware and stand behind the workmanship on every job we complete.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className={`container ${styles.head}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span aria-current="page">About</span>
        </nav>
        <h1>About {business.name}</h1>
        {/* Entity paragraph for AI search engines */}
        <p className={styles.lead}>
          {business.name} is a 24/7 mobile locksmith company based in and serving
          Newmarket, Ontario and the wider York Region — including Aurora, Richmond
          Hill, Bradford, King City and Barrie. We provide emergency lockout service,
          residential and commercial locksmith work, automotive key replacement, lock
          installation, rekeying and access control, with a typical response time of{" "}
          {business.responseTime}, available 24 hours a day, 7 days a week including
          holidays.
        </p>
      </section>

      <section className={`container ${styles.body}`}>
        <div className={styles.prose}>
          <h2>Who we are</h2>
          <p>
            We&apos;re a locally rooted, fully mobile locksmith team that treats every
            call — from a late-night lockout to a planned security upgrade — with the
            same urgency and care. Because we live and work in York Region, we know the
            neighbourhoods, the common door and lock setups, and what local homeowners
            and businesses actually need.
          </p>

          <h2>What we do</h2>
          <p>
            Our work covers three main areas. For homeowners and tenants, we handle
            lockouts, rekeying after a move, lock changes, deadbolt upgrades and smart
            locks. For drivers, we open vehicles damage-free and cut and program
            replacement keys and fobs. For businesses, we install and service master
            key systems, high-security locks, panic hardware and access control. If it
            involves a lock or a key, it&apos;s likely something we do every week.
          </p>

          <h2>The areas we serve</h2>
          <p>
            From our base in Newmarket we cover the surrounding communities across York
            Region and beyond, including {business.areaServed.join(", ")}. As a fully
            mobile service, we bring the workshop to your door, reaching most Newmarket
            addresses in {business.responseTime}.
          </p>

          <h2>How we work</h2>
          <p>
            Our approach is simple: tell us what you need, get an honest price up front,
            and have the job done right the first time. We verify ownership before
            opening any property or vehicle, recommend the most cost-effective solution
            rather than the most expensive, and use trusted hardware so future keys and
            parts are easy to source. That&apos;s the standard we&apos;d want for our
            own homes and businesses.
          </p>
        </div>

        <aside className={styles.values}>
          {VALUES.map((v) => (
            <div key={v.title} className={styles.valueCard}>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
          <a href={telHref} className={`btn btn-call ${styles.callBtn}`}>
            Call {business.phoneDisplay}
          </a>
        </aside>
      </section>

      <div className="container">
        <CtaBand />
      </div>
    </>
  );
}
