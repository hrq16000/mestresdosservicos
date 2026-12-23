// Route-specific structured data must exist in the initial HTML as well as
// after client navigation. Helmet's client-managed head is not SSR output.
export default function SsrJsonLd({ data }: { data: Record<string, unknown> }) {
  // Prevent a dynamic string from closing the script element, while preserving
  // the original data when a crawler parses JSON.
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
