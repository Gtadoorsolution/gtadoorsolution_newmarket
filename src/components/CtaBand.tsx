import { business } from "@/config/business";
import { telHref, waHref } from "@/lib/links";
import styles from "./CtaBand.module.css";

/** Reusable conversion band: headline + Call + WhatsApp. */
export default function CtaBand({
  heading = "Locked out or need a locksmith now?",
  sub = `We answer 24/7 and reach most of Newmarket in ${business.responseTime}.`,
}: {
  heading?: string;
  sub?: string;
}) {
  return (
    <section className={styles.band}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 className={styles.heading}>{heading}</h2>
          <p className={styles.sub}>{sub}</p>
        </div>
        <div className={styles.actions}>
          <a href={telHref} className="btn btn-call">
            Call {business.phoneDisplay}
          </a>
          <a
            href={waHref}
            className="btn btn-wa"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
