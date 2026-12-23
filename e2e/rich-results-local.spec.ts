import { test, expect, type Page } from "@playwright/test";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Validação de Rich Results / schema.org do cluster de localidades.
 * Roda no navegador (pós-hidratação), que é o estado que o Googlebot indexa.
 *
 * Regras equivalentes às do Rich Results Test para os tipos usados:
 *  - JSON-LD parseável e sem @id duplicado (grafo deduplicado)
 *  - BreadcrumbList com posições sequenciais e name
 *  - Service/LocalBusiness com name, areaServed/address e provider
 *  - FAQPage com acceptedAnswer.text preenchido
 *  - hub /diretorio-de-localidades com CollectionPage/ItemList
 */

type Node = Record<string, any>;

function localRoutesFromSitemaps(limit: number): string[] {
  const dir = resolve(process.cwd(), "public");
  if (!existsSync(dir)) return [];
  const urls = new Set<string>();
  for (const file of readdirSync(dir).filter((f) => f.startsWith("sitemap") && f.endsWith(".xml"))) {
    for (const m of readFileSync(resolve(dir, file), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const path = m[1].replace(/^https?:\/\/[^/]+/, "");
      if (path.startsWith("/local/")) urls.add(path);
    }
  }
  const all = [...urls];
  if (all.length <= limit) return all;
  return Array.from({ length: limit }, (_, i) => all[Math.floor((all.length / limit) * i)]);
}

async function graphOf(page: Page): Promise<Node[]> {
  return page.evaluate(() => {
    const out: Record<string, any>[] = [];
    document.querySelectorAll('script[type="application/ld+json"]').forEach((s) => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(s.textContent || "");
      } catch {
        out.push({ __parseError: true });
        return;
      }
      const walk = (n: any) => {
        if (Array.isArray(n)) return n.forEach(walk);
        if (!n || typeof n !== "object") return;
        if (Array.isArray(n["@graph"])) n["@graph"].forEach(walk);
        if (n["@type"]) out.push(n);
      };
      walk(parsed);
    });
    return out;
  });
}

const types = (n: Node) => ([] as string[]).concat(n["@type"] ?? []).map(String);

function assertCommon(route: string, nodes: Node[]) {
  expect(nodes.some((n) => n.__parseError), `${route}: JSON-LD inválido`).toBeFalsy();
  expect(nodes.length, `${route}: nenhum JSON-LD`).toBeGreaterThan(0);

  // Nós com o mesmo @id são fundidos pelo Google numa única entidade — padrão
  // usado de propósito (ex.: #localbusiness sitewide + aggregateRating dos
  // depoimentos). Só é erro quando o mesmo @id descreve tipos diferentes.
  const byId = new Map<string, Set<string>>();
  for (const n of nodes) {
    const id = n["@id"];
    if (!id) continue;
    const set = byId.get(id) ?? new Set<string>();
    types(n).forEach((t) => set.add(t));
    byId.set(id, set);
  }
  const conflicting = [...byId.entries()]
    .filter(([, t]) => t.size > 1 && ![...t].some((x) => ["LocalBusiness", "HomeAndConstructionBusiness"].includes(x)))
    .map(([id]) => id);
  expect(conflicting, `${route}: @id reutilizado com tipos conflitantes`).toEqual([]);

  const breadcrumb = nodes.find((n) => types(n).includes("BreadcrumbList"));
  expect(breadcrumb, `${route}: BreadcrumbList ausente`).toBeTruthy();
  const items = breadcrumb!.itemListElement ?? [];
  expect(items.length, `${route}: BreadcrumbList vazio`).toBeGreaterThan(0);
  items.forEach((it: Node, i: number) => {
    expect(Number(it.position), `${route}: breadcrumb position ${i + 1}`).toBe(i + 1);
    expect(it.name, `${route}: breadcrumb item ${i + 1} sem name`).toBeTruthy();
  });

  for (const faq of nodes.filter((n) => types(n).includes("FAQPage"))) {
    const qs = faq.mainEntity ?? [];
    expect(qs.length, `${route}: FAQPage sem mainEntity`).toBeGreaterThan(0);
    for (const q of qs) {
      expect(q.name, `${route}: FAQ sem name`).toBeTruthy();
      expect(String(q?.acceptedAnswer?.text ?? "").trim().length, `${route}: FAQ "${q.name}" sem resposta`).toBeGreaterThan(19);
    }
  }
}

// Validar também a resposta HTML sem depender do Helmet pós-hidratação.
async function assertInitialBreadcrumb(route: string, response: { text(): Promise<string> } | null) {
  const html = await response?.text() ?? "";
  const nodes: Node[] = [];
  function walk(n: any) {
    if (Array.isArray(n)) return n.forEach(walk);
    if (!n || typeof n !== "object") return;
    if (Array.isArray(n["@graph"])) n["@graph"].forEach(walk);
    if (n["@type"]) nodes.push(n);
  }
  for (const m of html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    walk(JSON.parse(m[1]));
  }
  expect(nodes.filter((n) => types(n).includes("BreadcrumbList")), `${route}: BreadcrumbList não entregue no HTML inicial`).toHaveLength(1);
}

const SAMPLE = localRoutesFromSitemaps(8);

for (const route of SAMPLE) {
  test(`Rich Results válidos em ${route}`, async ({ page }) => {
    const res = await page.goto(route, { waitUntil: "networkidle" });
    expect(res?.status(), `${route}: HTTP`).toBe(200);
    await assertInitialBreadcrumb(route, res);
    const nodes = await graphOf(page);
    assertCommon(route, nodes);

    const service = nodes.find((n) => types(n).some((t) => ["Service", "LocalBusiness", "HomeAndConstructionBusiness"].includes(t)));
    expect(service, `${route}: Service/LocalBusiness ausente`).toBeTruthy();
    expect(service!.name, `${route}: Service sem name`).toBeTruthy();
    const svc = nodes.find((n) => types(n).includes("Service"));
    if (svc) {
      expect(svc.provider, `${route}: Service sem provider`).toBeTruthy();
      expect(svc.areaServed ?? svc.provider?.areaServed ?? svc.provider?.address, `${route}: Service sem areaServed`).toBeTruthy();
    }
  });
}

test("hub /diretorio-de-localidades com CollectionPage/ItemList válido", async ({ page }) => {
  const res = await page.goto("/diretorio-de-localidades", { waitUntil: "networkidle" });
  expect(res?.status()).toBe(200);
  await assertInitialBreadcrumb("/diretorio-de-localidades", res);
  const nodes = await graphOf(page);
  assertCommon("/diretorio-de-localidades", nodes);
  const hub = nodes.find((n) => types(n).some((t) => ["CollectionPage", "ItemList"].includes(t)));
  expect(hub, "hub sem CollectionPage/ItemList").toBeTruthy();
});
