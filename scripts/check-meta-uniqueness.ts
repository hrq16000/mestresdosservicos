/**
 * Gate CI — title/description únicos e dentro dos limites em todas as rotas
 * pré-renderizadas (serviço×cidade, bairro, blog). Falha em padrões genéricos.
 */
import { PRERENDER_ROUTES as ROUTES } from "../src/seo/routesManifest";

const GENERIC = [/lovable/i, /^p[áa]gina$/i, /generated project/i, /^in[íi]cio$/i, /lorem/i];
const errors: string[] = [];
const titles = new Map<string, string[]>();
const descs = new Map<string, string[]>();

for (const r of ROUTES) {
  const t = (r.title ?? "").trim();
  const d = (r.description ?? "").trim();
  if (!t) errors.push(`${r.path}: sem <title>.`);
  if (!d) errors.push(`${r.path}: sem meta description.`);
  if (t.length > 70) errors.push(`${r.path}: title com ${t.length} chars (máx 70).`);
  if (t && t.length < 15) errors.push(`${r.path}: title com ${t.length} chars (mín 15).`);
  if (d.length > 175) errors.push(`${r.path}: description com ${d.length} chars (máx 175).`);
  if (d && d.length < 70) errors.push(`${r.path}: description com ${d.length} chars (mín 70).`);
  for (const g of GENERIC) {
    if (g.test(t) || g.test(d)) errors.push(`${r.path}: padrão genérico detectado (${g}).`);
  }
  titles.set(t, [...(titles.get(t) ?? []), r.path]);
  descs.set(d, [...(descs.get(d) ?? []), r.path]);
}

for (const [t, paths] of titles) if (paths.length > 1) errors.push(`Title duplicado em ${paths.length} rotas ("${t.slice(0, 60)}…"): ${paths.slice(0, 4).join(", ")}`);
for (const [d, paths] of descs) if (paths.length > 1) errors.push(`Description duplicada em ${paths.length} rotas: ${paths.slice(0, 4).join(", ")}`);

if (errors.length) {
  console.error(`❌ check:meta-uniqueness — ${errors.length} violações:\n` + errors.slice(0, 40).map((e) => ` - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`✅ check:meta-uniqueness — ${ROUTES.length} rotas com title/description únicos e dentro dos limites.`);
