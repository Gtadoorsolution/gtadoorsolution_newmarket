import type { Faq } from "@/content/faqs";
import styles from "./FaqList.module.css";

/** No-JS accordion using native <details>/<summary> for accessibility & SEO. */
export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className={styles.list}>
      {items.map((faq) => (
        <details key={faq.question} className={styles.item}>
          <summary className={styles.q}>
            {faq.question}
            <span className={styles.chevron} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
          </summary>
          <p className={styles.a}>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
