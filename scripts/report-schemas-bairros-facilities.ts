#!/usr/bin/env tsx
/**
 * Relatório de pendências de JSON-LD por URL para:
 *   - páginas curadas por bairro (/bairros/**, /*-em-*, BAIRRO_SERVICOS)
 *   - hub Facilities (/facilities/**)
 *
 * Verifica presença de Service (com Offer), FAQPage e BreadcrumbList,
 * e escreve docs/relatorio-schemas-bairros-facilities.md.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { PRERENDER_ROUTES } from "../src/seo/routesManifest";

type Route = (typeof PRERENDER_ROUTES)[number];

const isBairro = (p: string) => /^\/bairros\//.test(p) || /-em-[a-z0-9-]+$/.test(p);
const isFacilities = (p: string) => p === "/facilities" || p.startsWith("/facilities/");

const types = (s: Record<string, unknown>): string[] => {
  const t = s["@type"];
  return Array.isArray(t) ? (t as string[]) : t ? [t as string] : [];
};

const has = (r: Route, type: string) =>
  (r.schemas ?? []).some((s) => types(s as Record<string, unknown>).includes(type));

const hasOffer = (r: Route) =>
  (r.schemas ?? []).some((s) => {
    const o = (s as Record<string, unknown>).offers;
    return types(s as Record<string, unknown>).includes("Service") && o != null;
  });

interface Row {
  path: string;
  group: string;
  pend: string[];
}

const rows: Row[] = [];
let scanned = 0;

for (const r of PRERENDER_ROUTES) {
  const group = isBairro(r.path) ? "bairro" : isFacilities(r.path) ? "facilities" : "";
  if (!group) continue;
  scanned += 1;
  const pend: string[] = [];
  if (!has(r, "Service")) pend.push("Service ausente");
  else if (!hasOffer(r)) pend.push("Service sem Offer/valor inicial");
  if (!has(r, "FAQPage")) pend.push("FAQPage ausente");
  if (!has(r, "BreadcrumbList")) pend.push("BreadcrumbList ausente");
  if (pend.length) rows.push({ path: r.path, group, pend });
}

const byGroup = (g: string) => rows.filter((r) => r.group === g);
const md = [
  "# Relatório de schemas — páginas por bairro e hub Facilities",
  "",
  `Gerado em ${new Date().toISOString()} · ${scanned} URLs analisadas · ${rows.length} com pendência.`,
  "",
  "Checagem: `Service` (com `offers`/valor inicial), `FAQPage` e `BreadcrumbList`.",
  "",
  ...["bairro", "facilities"].flatMap((g) => {
    const list = byGroup(g);
    return [
      `## ${g === "bairro" ? "Páginas curadas por bairro" : "Hub Facilities"} (${list.length} pendências)`,
      "",
      list.length ? "| URL | Pendências |\n| --- | --- |" : "Sem pendências.",
      ...list.map((r) => `| \`${r.path}\` | ${r.pend.join("; ")} |`),
      "",
    ];
  }),
].join("\n");

mkdirSync("docs", { recursive: true });
writeFileSync("docs/relatorio-schemas-bairros-facilities.md", md);
console.log(`report:schemas — ${scanned} URLs, ${rows.length} com pendência`);
console.log("Relatório: docs/relatorio-schemas-bairros-facilities.md");
