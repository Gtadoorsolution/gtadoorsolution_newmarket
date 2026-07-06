import { business } from "@/config/business";

/** tel: link in E.164 (e.g. tel:+14375550123). */
export const telHref = `tel:${business.phone}`;

/** mailto: link. */
export const mailHref = `mailto:${business.email}`;

/** WhatsApp deep link with a prefilled message. */
export const waHref = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
  "Hi, I need a locksmith in Newmarket. Can you help?"
)}`;
