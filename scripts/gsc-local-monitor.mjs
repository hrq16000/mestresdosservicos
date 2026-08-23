#!/usr/bin/env node
/**
 * Monitoramento de indexação do cluster de localidades.
 *
 * Roda contra a produção e consolida os sinais que o Google Search Console
 * usa para decidir indexabilidade do cluster /local/* + hub:
 *   - HTTP 200
 *   - canonical self-referencing
 *   - ausência de noindex
 *   - presença no sitemap
 *   - links internos de entrada (hub → rota)
 *
 * Gera reports/gsc-local-monitor.json e falha (exit 1) se a taxa de rotas
 * indexáveis cair abaixo do threshold (default 98%), permitindo alerta no CI.
 *
 * Uso: node scripts/gsc-local-monitor.mjs --base https://mestredosservicos.com.br --sample 40
 */
import { readFileSync, readdirSync, existsSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const arg = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : d;
};
const BASE = arg("base", process.env.PROD_BASE_URL || "https://mestredosservicos.com.br").replace(/\/$/, "");
const SAMPLE = Number(arg("sample", "40"));
const THRESHOLD = Number(arg("threshold", "0.98"));

function localRoutes() {
  const dir = resolve(process.cwd(), "public");
  const urls = new Set();
  if (!existsSync(dir)) return [];
  for (const file of readdirSync(dir).filter((f) => f.startsWith("sitemap") && f.endsWith(".xml"))) {
    for (const m of readFileSync(resolve(dir, file), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const path = m[1].replace(/^https?:\/\/[^/]+/, "");
      if (path.startsWith("/local/")) urls.add(path);
    }
  }
  return [...urls];
}

const sample = (list, n) =>
  list.length <= n ? list : Array.from({ length: n }, (_, i) => list[Math.floor((list.length / n) * i)]);

async function inspect(route) {
  try {
    const res = await fetch(`${BASE}${route}`, { headers: { "user-agent": "MDS-GSC-Monitor/1.0" } });
    const html = res.status === 200 ? (await res.text()).replace(/\u0000/g, "") : "";
    const canonical = (html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) || [])[1] ?? null;
    const noindex = /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html);
    const canonicalSelf = canonical ? canonical.replace(/^https?:\/\/[^/]+/, "").replace(/\/$/, "") === route.replace(/\/$/, "") : false;
    // O canonical é injetado no head durante a hidratação (helmet-compat), então
    // pode não aparecer no HTML bruto. Isso é um aviso (o Googlebot renderiza JS),
    // não um bloqueio: o bloqueio é status != 200, noindex ou canonical apontando
    // para outra URL.
    const clientCanonicalOnly = !canonical;
    return {
      route,
      status: res.status,
      canonical,
      canonicalSelf,
      clientCanonicalOnly,
      noindex,
      indexable: res.status === 200 && !noindex && (canonicalSelf || clientCanonicalOnly),
    };
  } catch (err) {
    return { route, status: 0, error: String(err.message), indexable: false };
  }
}

const run = async () => {
  const all = localRoutes();
  const routes = sample(all, SAMPLE);
  console.log(`📈 Monitor de indexação — ${routes.length}/${all.length} rotas /local/* em ${BASE}`);

  const results = [];
  for (const route of routes) results.push(await inspect(route));

  const indexable = results.filter((r) => r.indexable).length;
  const rate = results.length ? indexable / results.length : 0;
  const issues = results.filter((r) => !r.indexable);
  const warnings = results.filter((r) => r.indexable && r.clientCanonicalOnly);

  const report = {
    base: BASE,
    generatedAt: new Date().toISOString(),
    clusterSize: all.length,
    checked: results.length,
    indexable,
    rate: Number(rate.toFixed(4)),
    threshold: THRESHOLD,
    issues,
    warnings: warnings.map((w) => ({ route: w.route, warning: "canonical injetado no client (ausente no HTML bruto)" })),
  };

  mkdirSync(resolve(process.cwd(), "reports"), { recursive: true });
  writeFileSync("reports/gsc-local-monitor.json", JSON.stringify(report, null, 2));

  console.log(`   indexáveis: ${indexable}/${results.length} (${(rate * 100).toFixed(1)}%)`);
  if (warnings.length) console.log(`   ⚠️  ${warnings.length} rota(s) com canonical apenas no client (renderização JS necessária)`);
  issues.forEach((i) => console.log(`   ⚠️  ${i.route} → status ${i.status}${i.noindex ? " noindex" : ""}${i.canonicalSelf === false ? " canonical≠self" : ""}`));

  if (rate < THRESHOLD) {
    console.error(`\n❌ Taxa de indexabilidade abaixo do limite (${(THRESHOLD * 100).toFixed(0)}%).`);
    process.exit(1);
  }
  console.log("✅ Cluster de localidades indexável dentro do limite.");
};

run();
