/**
 * Renders one or more Schema.org objects as a JSON-LD <script>.
 * Works in Server Components (no client JS shipped).
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
