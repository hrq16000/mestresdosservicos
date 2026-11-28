import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { buildOutput } from "./build-output.mjs";

const ROOT = resolve(process.cwd());
const PUB = "pub-3762170279587706";
const CLIENT = "ca-pub-3762170279587706";
const checks = [];
const add = (id, ok, detail) => checks.push({ id, ok, detail });
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");

const ads = read("public/ads.txt");
add("ads_txt", ads.includes(`google.com, ${PUB}, DIRECT, f08c47fec0942fa0`), `Publisher ${PUB}`);

// Pós-migração TanStack Start: o <head> vive em src/routes/__root.tsx (head()).
const index = read("src/routes/__root.tsx");
add("adsense_meta", index.includes(`name: "google-adsense-account"`) && index.includes(CLIENT), CLIENT);
add("consent_default", index.includes("ad_storage: v") && index.includes("ad_personalization: v") && index.includes("'denied'"), "Consent Mode v2 negado por padrão");

for (const [route, file] of [
  ["cookies", "src/pages/PoliticaCookiesAnuncios.tsx"],
  ["privacidade", "src/pages/PoliticaPrivacidade.tsx"],
]) {
  const source = read(file);
  const breadcrumb = source.includes('"@type": "BreadcrumbList"') && source.includes("itemListElement");
  const faq = source.includes('"@type": "FAQPage"') && source.includes("mainEntity: faqs.map");
  const visibleParity = source.includes("{faqs.map((f) => (");
  add(`jsonld_${route}_breadcrumb`, breadcrumb, "BreadcrumbList com lista de itens");
  add(`jsonld_${route}_faq`, faq && visibleParity, "FAQPage usa a mesma lista exibida no conteúdo");
}

const sitemap = read("public/sitemap.xml");
add("sitemap_images_dedup", !sitemap.includes("sitemap-images.xml"), "Sem sitemap de imagens paralelo com URLs duplicadas");

const report = {
  generatedAt: new Date().toISOString(),
  publisherId: PUB,
  status: checks.every((c) => c.ok) ? "ok" : "failed",
  checks,
};

const layout = buildOutput(ROOT);
const distBase = existsSync(layout.client)
  ? layout.client
  : layout.outputPath === "dist" && existsSync(layout.root) ? layout.root : null;
for (const base of ["public", ...(distBase ? [distBase] : [])]) {
  const out = resolve(ROOT, base, "relatorios", "ads-seo-status.json");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(report, null, 2) + "\n");
}

for (const check of checks) console.log(`${check.ok ? "✓" : "✗"} ${check.id}: ${check.detail}`);
if (report.status !== "ok") process.exit(1);
console.log("✓ Relatório de anúncios/SEO atualizado");