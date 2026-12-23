/** Structured data for search engines. "<" is escaped so no title can close the script early. */
export function JsonLd({ data }: { data: Record<string, unknown>[] }) {
  if (!data.length) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c") }} />;
}
