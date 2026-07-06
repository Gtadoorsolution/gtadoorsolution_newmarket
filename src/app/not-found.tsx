import Link from "next/link";
import { business } from "@/config/business";
import { telHref } from "@/lib/links";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={`container ${styles.wrap}`}>
      <p className={styles.code}>404</p>
      <h1>Page not found</h1>
      <p className={styles.lead}>
        Sorry, we couldn&apos;t find that page. If you need a locksmith in Newmarket
        right now, call us — we&apos;re available 24/7.
      </p>
      <div className={styles.ctas}>
        <a href={telHref} className="btn btn-call">
          Call {business.phoneDisplay}
        </a>
        <Link href="/" className="btn btn-outline">
          Back to Home
        </Link>
        <Link href="/services" className="btn btn-outline">
          View Services
        </Link>
      </div>
    </section>
  );
}
