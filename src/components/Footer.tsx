import Link from "next/link";
import { business } from "@/config/business";
import { telHref, mailHref } from "@/lib/links";
import styles from "./Footer.module.css";

const SERVICES = [
  { href: "/services/emergency-lockout", label: "Emergency Lockout" },
  { href: "/services/residential-locksmith", label: "Residential Locksmith" },
  { href: "/services/commercial-locksmith", label: "Commercial Locksmith" },
  { href: "/services/car-locksmith", label: "Car Locksmith" },
  { href: "/services/lock-installation", label: "Lock Installation" },
  { href: "/services/lock-rekeying", label: "Lock Rekeying" },
  { href: "/services/access-control", label: "Access Control" },
  { href: "/services/deadbolt-installation", label: "Deadbolt Installation" },
];

const AREAS = [
  { href: "/newmarket-locksmith", label: "Newmarket" },
  { href: "/aurora-locksmith", label: "Aurora" },
  { href: "/richmond-hill-locksmith", label: "Richmond Hill" },
  { href: "/bradford-locksmith", label: "Bradford" },
  { href: "/barrie-locksmith", label: "Barrie" },
  { href: "/king-city-locksmith", label: "King City" },
];

const COMPANY = [
  { href: "/about", label: "About Us" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        {/* NAP block — plain text for local SEO */}
        <div className={styles.brandCol}>
          <div className={styles.logo}>
            <span className={styles.logoMark}>GTA</span> {business.name}
          </div>
          <p className={styles.nap}>
            Licensed mobile locksmith serving {business.address.addressLocality},{" "}
            {business.address.addressRegion} &amp; York Region.
          </p>
          <address className={styles.address}>
            <a href={telHref} className={styles.contactLine}>
              {business.phoneDisplay}
            </a>
            <a href={mailHref} className={styles.contactLine}>
              {business.email}
            </a>
            <span className={styles.hours}>Open 24/7 — Mon–Sun, holidays included</span>
          </address>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Services</h3>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.href}>
                <Link href={s.href}>{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Service Areas</h3>
          <ul>
            {AREAS.map((a) => (
              <li key={a.href}>
                <Link href={a.href}>{a.label} Locksmith</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Company</h3>
          <ul>
            {COMPANY.map((c) => (
              <li key={c.href}>
                <Link href={c.href}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>
            © {year} {business.name}. Locksmith services in Newmarket &amp; York Region, Ontario.
          </p>
        </div>
      </div>
    </footer>
  );
}
