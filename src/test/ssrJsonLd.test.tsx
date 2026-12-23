import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import SsrJsonLd from "@/components/SsrJsonLd";

describe("JSON-LD SSR por rota", () => {
  it("emite dados parseáveis no HTML inicial", () => {
    const data = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Início" }] };
    const html = renderToStaticMarkup(<SsrJsonLd data={data} />);
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    expect(json).toBeTruthy();
    expect(JSON.parse(json!)).toEqual(data);
  });

  it("escapa fechamento de script e mantém conteúdo JSON original", () => {
    const data = { name: "</script><script>alert(1)</script>\u2028\u2029" };
    const html = renderToStaticMarkup(<SsrJsonLd data={data} />);
    expect(html.match(/<\/script>/g)).toHaveLength(1);
    expect(html).not.toContain("<script>alert");
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    expect(JSON.parse(json!)).toEqual(data);
  });
});
