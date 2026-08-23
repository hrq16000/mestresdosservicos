#!/usr/bin/env node
/**
 * Monitoramento contínuo de produção: uptime, latência e erros de runtime.
 *
 * Thresholds (sobrescreva por env ou flag):
 *   --max-latency  1800  ms (p95 das rotas críticas)
 *   --max-error    0.02  taxa máxima de respostas != 200
 *
 * Notificações: se ALERT_WEBHOOK_URL estiver definido, envia um POST JSON
 * (compatível com Slack/Discord/webhook genérico) quando um limite estoura.
 *
 * Uso (cron/CI): node scripts/prod-monitor.mjs --base https://mestredosservicos.com.br
 */
const args = process.argv.slice(2);
const arg = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : d;
};

const BASE = arg("base", process.env.PROD_BASE_URL || "https://mestredosservicos.com.br").replace(/\/$/, "");
const MAX_LATENCY = Number(arg("max-latency", process.env.MAX_LATENCY_MS || "3000"));
const MAX_ERROR_RATE = Number(arg("max-error", process.env.MAX_ERROR_RATE || "0.02"));
const WEBHOOK = process.env.ALERT_WEBHOOK_URL;

const ROUTES = ["/", "/servicos", "/informatica", "/facilities", "/areas-atendidas", "/diretorio-de-localidades", "/precos", "/blog"];

async function probe(route) {
  const t0 = Date.now();
  try {
    const res = await fetch(`${BASE}${route}`, { headers: { "user-agent": "MDS-Monitor/1.0" } });
    return { route, status: res.status, ms: Date.now() - t0 };
  } catch (err) {
    return { route, status: 0, ms: Date.now() - t0, error: String(err.message) };
  }
}

async function notify(title, lines) {
  console.error(`🚨 ${title}`);
  lines.forEach((l) => console.error(`   ${l}`));
  if (!WEBHOOK) return;
  try {
    await fetch(WEBHOOK, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: `🚨 *${title}*\n${lines.join("\n")}\nBase: ${BASE}` }),
    });
    console.error("   (alerta enviado ao webhook)");
  } catch (err) {
    console.error(`   (falha ao enviar alerta: ${err.message})`);
  }
}

const run = async () => {
  // Warm-up: a primeira requisição paga TLS + cold start do edge e não
  // representa a experiência do usuário recorrente. Medimos a segunda passada.
  await Promise.all(ROUTES.map(probe));
  const results = await Promise.all(ROUTES.map(probe));
  const errors = results.filter((r) => r.status !== 200);
  const times = results.map((r) => r.ms).sort((a, b) => a - b);
  const p95 = times[Math.floor(times.length * 0.95)] ?? 0;
  const errorRate = errors.length / results.length;

  console.log(`📊 ${BASE} — p95 ${p95}ms | erros ${errors.length}/${results.length} (${(errorRate * 100).toFixed(1)}%)`);
  results.forEach((r) => console.log(`   ${r.status === 200 ? "✅" : "❌"} ${r.route} ${r.status} ${r.ms}ms`));

  const breaches = [];
  if (errorRate > MAX_ERROR_RATE) breaches.push(`Taxa de erro ${(errorRate * 100).toFixed(1)}% > ${(MAX_ERROR_RATE * 100).toFixed(1)}%`);
  if (p95 > MAX_LATENCY) breaches.push(`Latência p95 ${p95}ms > ${MAX_LATENCY}ms`);
  errors.forEach((e) => breaches.push(`${e.route} → ${e.status}${e.error ? ` (${e.error})` : ""}`));

  if (breaches.length) {
    await notify("Regressão detectada em produção", breaches.concat(["Rollback: `bun run rollback`"]));
    process.exit(1);
  }
  console.log("✅ Produção dentro dos limites de uptime/latência.");
};

run();
