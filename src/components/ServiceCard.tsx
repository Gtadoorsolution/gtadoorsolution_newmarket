import Link from "next/link";
import Image from "next/image";
import {
  serviceHref,
  serviceImage,
  serviceImageAlt,
  type ServiceItem,
} from "@/content/services";
import styles from "./ServiceCard.module.css";

export default function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <Link href={serviceHref(service)} className={styles.card}>
      <div className={styles.thumbWrap}>
        <Image
          className={styles.thumb}
          src={serviceImage(service)}
          alt={serviceImageAlt(service)}
          fill
          sizes="(max-width: 480px) 100vw, (max-width: 980px) 50vw, 25vw"
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{service.title}</h3>
        <p className={styles.text}>{service.short}</p>
        <span className={styles.link}>
          Learn more
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
