#!/usr/bin/env bun
/**
 * CI gate: consulta o linter oficial do Supabase e compara com
 * `.security/baseline.json`. Falha o job quando aparecerem findings
 * novos (não listados) ou quando a contagem exceder `max_count`.
 *
 * Baseline é revisado manualmente; qualquer finding fora dele bloqueia
 * o merge. Não use este script para "aprovar" findings — atualize o
 * baseline explicitamente em um PR separado com justificativa.
 *
 * Requer as secrets `SUPABASE_PROJECT_REF` e `SUPABASE_ACCESS_TOKEN`
 * configuradas em Settings > Secrets do repositório.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

type LinterFinding = {
  name: string;
  level: "warn" | "error" | "info";
  facing: string;
  categories: string[];
  description?: string;
  detail?: string;
  remediation?: string;
  metadata?: Record<string, unknown>;
  cache_key?: string;
};

type BaselineEntry = {
  id: string;
  level: string;
  max_count: number;
  reason: string;
};

type Baseline = { accepted_findings: BaselineEntry[] };

const REF = process.env.SUPABASE_PROJECT_REF;
const TOKEN = process.env.SUPABASE_ACCESS_TOKEN;

if (!REF || !TOKEN) {
  console.error(
    "❌ Faltam SUPABASE_PROJECT_REF ou SUPABASE_ACCESS_TOKEN. Configure em GitHub → Settings → Secrets."
  );
  process.exit(2);
}

const baseline: Baseline = JSON.parse(
  readFileSync(resolve(".security/baseline.json"), "utf8")
);

const url = `https://api.supabase.com/v1/projects/${REF}/database/lints`;
const res = await fetch(url, {
  headers: { Authorization: `Bearer ${TOKEN}` },
});

if (!res.ok) {
  console.error(`❌ Supabase API respondeu ${res.status}: ${await res.text()}`);
  process.exit(2);
}

const findings: LinterFinding[] = await res.json();
const acceptedById = new Map(
  baseline.accepted_findings.map((f) => [f.id, f] as const)
);
const counts = new Map<string, number>();
const violators: LinterFinding[] = [];

for (const f of findings) {
  const id = f.name;
  counts.set(id, (counts.get(id) ?? 0) + 1);
  if (!acceptedById.has(id)) violators.push(f);
}

const overLimit: string[] = [];
for (const [id, count] of counts) {
  const entry = acceptedById.get(id);
  if (entry && count > entry.max_count) {
    overLimit.push(`${id}: ${count} > ${entry.max_count}`);
  }
}

mkdirSync("reports", { recursive: true });
const lines = [
  `**Total findings:** ${findings.length}`,
  `**Aceitos no baseline:** ${baseline.accepted_findings.length}`,
  `**Violadores (novos):** ${violators.length}`,
  "",
];
if (violators.length) {
  lines.push("| Finding | Nível | Detalhe |", "|---|---|---|");
  for (const v of violators.slice(0, 20)) {
    lines.push(`| ${v.name} | ${v.level} | ${(v.detail ?? v.description ?? "").slice(0, 120)} |`);
  }
}
if (overLimit.length) {
  lines.push("", "**Findings acima do limite do baseline:**");
  overLimit.forEach((l) => lines.push(`- ${l}`));
}
writeFileSync("reports/security.md", lines.join("\n"));

if (violators.length || overLimit.length) {
  console.error(`❌ Bloqueando merge: ${violators.length} novos, ${overLimit.length} excedem limite.`);
  process.exit(1);
}
console.log(`✅ Security scan dentro do baseline (${findings.length} total).`);