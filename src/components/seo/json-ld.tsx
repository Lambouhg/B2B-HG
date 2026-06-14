/**
 * JsonLd — injects a schema.org JSON-LD block into the rendered HTML.
 *
 * Place anywhere in a server component. Google reads JSON-LD from any
 * location in the document. Each call renders an independent <script>
 * tag, so a single page can ship multiple schemas (e.g. Product +
 * BreadcrumbList + Organization).
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Schema content is built from typed data we control — safe to inline.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
