#!/usr/bin/env node
/**
 * Smoke test de produção — roda logo após o deploy.
 * Valida rotas críticas (HTTP 200), redirects esperados (301/308),
 * robots.txt, sitemap-index e ausência de noindex nas rotas indexáveis.
 *
 * Uso: node scripts/smoke-prod.mjs [--base https://mestredosservicos.com.br]
 */
const args = process.argv.slice(2);
const arg = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : d;
};
const BASE = arg("base", process.env.PROD_BASE_URL || "https://mestredosservicos.com.br").replace(/\/$/, "");

const CRITICAL = [
  "/",
  "/servicos",
  "/informatica",
  "/facilities",
  "/areas-atendidas",
  "/diretorio-de-localidades",
  "/precos",
  "/como-funciona",
  "/blog",
  "/contato",
  "/termos-orcamento-pre-aprovado",
  "/politica-de-privacidade",
];

const ASSETS = ["/robots.txt", "/sitemap-index.xml", "/sitemap.xml"];

const failures = [];
const log = (ok, msg) => console.log(`${ok ? "✅" : "❌"} ${msg}`);

async function checkPage(path) {
  try {
    const res = await fetch(`${BASE}${path}`, { headers: { "user-agent": "MDS-Smoke/1.0" } });
    const html = res.status === 200 ? await res.text() : "";
    const noindex = /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html);
    const hasH1 = /<h1[\s>]/i.test(html);
    const ok = res.status === 200 && !noindex && hasH1;
    if (!ok) failures.push(`${path} → status ${res.status}${noindex ? " (noindex)" : ""}${hasH1 ? "" : " (sem H1)"}`);
    log(ok, `${path} → ${res.status}${noindex ? " noindex" : ""}`);
  } catch (err) {
    failures.push(`${path} → ${err.message}`);
    log(false, `${path} → ${err.message}`);
  }
}

async function checkAsset(path) {
  try {
    const res = await fetch(`${BASE}${path}`);
    const ok = res.status === 200;
    if (!ok) failures.push(`${path} → status ${res.status}`);
    log(ok, `${path} → ${res.status}`);
  } catch (err) {
    failures.push(`${path} → ${err.message}`);
    log(false, `${path} → ${err.message}`);
  }
}

async function checkRedirect(from) {
  try {
    const res = await fetch(`${BASE}${from}`, { redirect: "manual" });
    const ok = [200, 301, 308].includes(res.status);
    if (!ok) failures.push(`redirect ${from} → status ${res.status}`);
    log(ok, `redirect ${from} → ${res.status} ${res.headers.get("location") ?? ""}`);
  } catch (err) {
    failures.push(`redirect ${from} → ${err.message}`);
    log(false, `redirect ${from} → ${err.message}`);
  }
}

const run = async () => {
  console.log(`🔥 Smoke test em ${BASE}\n`);
  for (const p of CRITICAL) await checkPage(p);
  for (const a of ASSETS) await checkAsset(a);
  for (const r of ["/servicos/", "/index.html"]) await checkRedirect(r);

  console.log("");
  if (failures.length) {
    console.error(`❌ Smoke test falhou (${failures.length}):`);
    failures.forEach((f) => console.error(`   - ${f}`));
    console.error(`\n↩️  Rollback: bun run rollback`);
    process.exit(1);
  }
  console.log("✅ Smoke test de produção OK.");
};

run();
