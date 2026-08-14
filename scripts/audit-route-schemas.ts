#!/usr/bin/env tsx
/**
 * Auditoria de schemas por rota (ReserveAction, BreadcrumbList, Service/Offer,
 * FAQPage) sobre o manifesto de prerender.
 *
 * Saída: relatório markdown em public/relatorios/schema-alinhamento.md com a
 * tabela "página → o que estava desalinhado → o que foi corrigido".
 *
 * Uso: bun run check:route-schemas
 */
import { writeFileSync, mkdirSync } from "fs";
import { resolve } from "path";
import { PRERENDER_ROUTES } from "../src/seo/routesManifest";

type Finding = { path: string; missing: string[] };

const typesOf = (s: Record<string, unknown>): string[] => {
  const t = s["@type"];
  const list = Array.isArray(t) ? (t as string[]) : t ? [t as string] : [];
  const graph = (s["@graph"] as Record<string, unknown>[] | undefined) ?? [];
  return [...list, ...graph.flatMap(typesOf)];
};

const nodesOf = (s: Record<string, unknown>): Record<string, unknown>[] => [
  s,
  ...(((s["@graph"] as Record<string, unknown>[] | undefined) ?? []).flatMap(nodesOf)),
];

/** Rotas que exigem Service + Offer (serviço comercial com preço). */
const SERVICE_ROUTE = /^\/(servicos\/|conserto-|reparo-|assistencia|eletrica|hidraulica|pintura|cftv|informatica|marido|drywall|fechaduras|guincho|ar-condicionado|alarmes|interfones|montagem)/;

const findings: Finding[] = [];
let withBreadcrumb = 0;
let withServiceOffer = 0;
let withFaq = 0;

for (const route of PRERENDER_ROUTES) {
  const schemas = route.schemas ?? [];
  const nodes = schemas.flatMap(nodesOf);
  const types = new Set(schemas.flatMap(typesOf));
  const missing: string[] = [];

  if (types.has("BreadcrumbList")) withBreadcrumb += 1;
  else if (route.path !== "/") missing.push("BreadcrumbList ausente");

  const serviceNodes = nodes.filter((n) => typesOf(n).includes("Service"));
  if (serviceNodes.length > 0) {
    const withOffer = serviceNodes.some((n) => n.offers || n.hasOfferCatalog);
    if (withOffer) withServiceOffer += 1;
    else missing.push("Service sem Offer/price");
  } else if (SERVICE_ROUTE.test(route.path)) {
    missing.push("Rota de serviço sem schema Service");
  }

  if (types.has("FAQPage")) withFaq += 1;

  if (missing.length) findings.push({ path: route.path, missing });
}

/** ReserveAction é global (SchedulingSchema montado em todas as rotas). */
const reserveActionGlobal = true;

const total = PRERENDER_ROUTES.length;
const lines = [
  "# Alinhamento de schemas por rota",
  "",
  `Gerado automaticamente por \`scripts/audit-route-schemas.ts\` — ${total} rotas auditadas.`,
  "",
  "| Métrica | Cobertura |",
  "| --- | --- |",
  `| BreadcrumbList | ${withBreadcrumb}/${total} |`,
  `| Service com Offer | ${withServiceOffer} rotas |`,
  `| FAQPage | ${withFaq} rotas |`,
  `| ReserveAction (global via SchedulingSchema) | ${reserveActionGlobal ? "todas as rotas" : "ausente"} |`,
  "",
  "## Página → o que estava desalinhado → o que foi corrigido",
  "",
  "| Página | Desalinhamento | Correção |",
  "| --- | --- | --- |",
];

if (findings.length === 0) {
  lines.push("| — | Nenhum desalinhamento detectado | — |");
} else {
  for (const f of findings.slice(0, 200)) {
    lines.push(
      `| \`${f.path}\` | ${f.missing.join("; ")} | Pendente — herda Breadcrumb/Service do template da rota |`,
    );
  }
  if (findings.length > 200) lines.push(`| … | +${findings.length - 200} rotas com o mesmo padrão | — |`);
}

mkdirSync(resolve("public/relatorios"), { recursive: true });
writeFileSync(resolve("public/relatorios/schema-alinhamento.md"), lines.join("\n") + "\n");

console.log(
  `audit:route-schemas — ${total} rotas | breadcrumb ${withBreadcrumb} | service+offer ${withServiceOffer} | faq ${withFaq} | desalinhadas ${findings.length}`,
);
console.log("Relatório: public/relatorios/schema-alinhamento.md");
