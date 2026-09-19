#!/usr/bin/env node
/**
 * Relatório consolidado de QA (staging ou produção).
 *
 * Varre todas as rotas do manifest (scripts/.generated/route-manifest.txt),
 * registra status HTTP, redirects, tempo de resposta e exceções, e grava
 *   reports/qa-report.json  (máquina)
 *   reports/qa-report.md    (revisão humana)
 *
 * Uso:
 *   node scripts/qa-report.mjs --base https://mestresdosservicos.lovable.app
 *   node scripts/qa-report.mjs --base http://localhost:8080 --limit 80
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const BASE = (arg("base", process.env.QA_BASE_URL || "http://localhost:8080")).replace(/\/$/, "");
const LIMIT = Number(arg("limit", "0")) || 0;
const CONCURRENCY = Number(arg("concurrency", "8"));
const MANIFEST = resolve(process.cwd(), "scripts/.generated/route-manifest.txt");

const SKIP = [/^\/admin/, /^\/auth/, /\$/, /:\w+/, /\[/];

function loadRoutes() {
  if (!existsSync(MANIFEST)) {
    console.error(`❌ Manifest ausente (${MANIFEST}). Rode: node scripts/gen-route-manifest.mjs`);
    process.exit(1);
  }
  const all = readFileSync(MANIFEST, "utf8")
    .split("\n")
    .map((line) => line.trim())
    .map((line) => {
      const route = (line.match(/path="([^"]+)"/) || [])[1] ?? "";
      return { route, clientOnly: /ssr="false"/.test(line) };
    })
    .filter(({ route }) => route.startsWith("/"))
    .filter(({ route }) => !SKIP.some((re) => re.test(route)));
  const unique = [...new Map(all.map((item) => [item.route, item])).values()];
  return LIMIT ? unique.slice(0, LIMIT) : unique;
}

async function probe({ route, clientOnly }) {
  const url = `${BASE}${route}`;
  const started = Date.now();
  try {
    const res = await fetch(url, { redirect: "manual", headers: { "user-agent": "MDS-QA-Bot/1.0" } });
    const ms = Date.now() - started;
    let blank = false;
    let title = null;
    if (res.status === 200) {
      const html = (await res.text()).replace(/\u0000/g, "");
      const serverBlank = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, "").trim().length < 200;
      blank = clientOnly ? false : serverBlank;
      title = (html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || null;
    }
    return {
      route,
      status: res.status,
      location: res.headers.get("location"),
      ms,
      blank,
      title,
      clientOnly,
      ok: res.status === 200 ? !blank : [301, 308].includes(res.status),
    };
  } catch (err) {
    return { route, status: 0, ms: Date.now() - started, ok: false, error: String(err?.message || err) };
  }
}

async function run() {
  const routes = loadRoutes();
  console.log(`🔎 QA em ${BASE} — ${routes.length} rotas (concorrência ${CONCURRENCY})`);
  const results = [];
  let cursor = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (cursor < routes.length) {
        const route = routes[cursor++];
        results.push(await probe(route));
      }
    }),
  );
  results.sort((a, b) => a.route.localeCompare(b.route));

  const exceptions = results.filter((r) => !r.ok);
  const times = results.map((r) => r.ms).sort((a, b) => a - b);
  const p95 = times.length ? times[Math.floor(times.length * 0.95)] : 0;
  const summary = {
    base: BASE,
    generatedAt: new Date().toISOString(),
    total: results.length,
    ok: results.length - exceptions.length,
    exceptions: exceptions.length,
    redirects: results.filter((r) => [301, 302, 307, 308].includes(r.status)).length,
    blank: results.filter((r) => r.blank).length,
    p95ResponseMs: p95,
  };

  mkdirSync(resolve(process.cwd(), "reports"), { recursive: true });
  writeFileSync("reports/qa-report.json", JSON.stringify({ summary, results }, null, 2));

  const md = [
    `# Relatório de QA — ${BASE}`,
    ``,
    `Gerado em ${summary.generatedAt}`,
    ``,
    `| Métrica | Valor |`,
    `| --- | --- |`,
    `| Rotas verificadas | ${summary.total} |`,
    `| OK | ${summary.ok} |`,
    `| Exceções | ${summary.exceptions} |`,
    `| Redirects | ${summary.redirects} |`,
    `| Páginas em branco | ${summary.blank} |`,
    `| p95 de resposta | ${summary.p95ResponseMs} ms |`,
    ``,
    `## Exceções`,
    exceptions.length === 0
      ? `Nenhuma exceção. ✅`
      : [`| Rota | Status | Destino | Erro |`, `| --- | --- | --- | --- |`]
          .concat(exceptions.map((e) => `| \`${e.route}\` | ${e.status} | ${e.location ?? "-"} | ${e.error ?? (e.blank ? "página em branco" : "-")} |`))
          .join("\n"),
    ``,
  ].join("\n");
  writeFileSync("reports/qa-report.md", md);

  console.log(md.split("## Exceções")[0]);
  console.log(`📄 reports/qa-report.md + reports/qa-report.json`);

  if (exceptions.length > 0) {
    console.error(`❌ ${exceptions.length} exceções encontradas.`);
    process.exit(args.includes("--soft") ? 0 : 1);
  }
  console.log("✅ QA sem exceções.");
}

run();
