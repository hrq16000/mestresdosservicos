#!/usr/bin/env node
/**
 * Gate da RODADA 3Q — propagação controlada do padrão visual de serviços.
 * Análise estática do código-fonte das páginas no escopo (zero rota nova).
 */
import { readFileSync } from "node:fs";

const PAGES = {
  "Formatação": "src/pages/servicos/FormatacaoComputador.tsx",
  "Remoção de vírus": "src/pages/servicos/LimpezaVirus.tsx",
  "Upgrade SSD/RAM": "src/pages/servicos/UpgradeHardware.tsx",
  "Recuperação de dados": "src/pages/servicos/RecuperacaoDados.tsx",
  "Redes e Wi-Fi": "src/pages/servicos/RedeWifi.tsx",
  "Manutenção (piloto/computador)": "src/pages/servicos/ManutencaoNotebook.tsx",
};

// Promessas proibidas nesta onda (claims sem lastro).
const FORBIDDEN = [
  /até\s*10x?\s*(vezes\s*)?mais\s*r[áa]pid/i,
  /remo[çc][ãa]o de todas as amea/i,
  /seguran[çc]a absoluta garantida/i,
  /alta taxa de sucesso/i,
  /garantimos a recupera/i,
  /conserto de impressora|reparo (mec[âa]nico|f[íi]sico) de impressora/i,
  /\d+\s*%\s*mais r[áa]pido/i,
];

const errors = [];
const rows = [];

for (const [label, path] of Object.entries(PAGES)) {
  const src = readFileSync(path, "utf8");
  const isPilot = path.endsWith("ManutencaoNotebook.tsx");
  const ctas = (src.match(/<WhatsAppCTAButton\b/g) || []).length;
  const trust = (src.match(/<TrustStrip\b/g) || []).length;
  const toc = /<PageTableOfContents\b/.test(src);
  const callouts = (src.match(/<EditorialCallout\b/g) || []).length;
  const h1 = (src.match(/<h1\b/g) || []).length;
  const canonical = /rel="canonical"/.test(src);

  if (ctas < 2) errors.push(`${label}: precisa de pelo menos hero + final CTA (achei ${ctas}).`);
  if (ctas > 3) errors.push(`${label}: máximo de 3 CTAs por página (achei ${ctas}).`);
  if (trust !== 1) errors.push(`${label}: TrustStrip deve aparecer exatamente 1 vez (achei ${trust}).`);
  if (!toc) errors.push(`${label}: sumário (PageTableOfContents) ausente.`);
  if (callouts < 2 || callouts > 3) errors.push(`${label}: use 2 a 3 caixas editoriais (achei ${callouts}).`);
  if (h1 !== 1) errors.push(`${label}: deve ter exatamente 1 H1 (achei ${h1}).`);
  if (!canonical) errors.push(`${label}: canonical ausente.`);

  // Sumário precisa apontar para ids reais existentes na página.
  const tocIds = [...src.matchAll(/\{\s*id:\s*"([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set();
  for (const id of tocIds) {
    if (seen.has(id)) errors.push(`${label}: id duplicado no sumário → ${id}`);
    seen.add(id);
    if (!new RegExp(`id="${id}"`).test(src)) errors.push(`${label}: sumário aponta para #${id}, que não existe na página.`);
    const anchorBlock = src.match(new RegExp(`id="${id}"[^>]*className="([^"]*)"`));
    if (anchorBlock && !/scroll-mt-/.test(anchorBlock[1])) {
      errors.push(`${label}: âncora #${id} sem scroll-margin-top.`);
    }
  }

  for (const re of FORBIDDEN) {
    const m = src.match(re);
    if (!m) continue;
    // Ignora ocorrências negadas ("não fazemos reparo...", "Vocês consertam...? Não.").
    const ctx = src.slice(Math.max(0, m.index - 80), m.index + 40);
    if (/\b(n[ãa]o|jamais|nunca)\b/i.test(ctx)) continue;
    errors.push(`${label}: promessa proibida encontrada → ${re}`);
  }

  // Diferenciação semântica mínima por página.
  if (path.includes("Formatacao") && !/backup/i.test(src)) errors.push("Formatação: bloco de backup ausente.");
  if (path.includes("LimpezaVirus") && !/reinfec/i.test(src)) errors.push("Vírus: limite sobre reinfecção ausente.");
  if (path.includes("UpgradeHardware") && !/soldad/i.test(src)) errors.push("Upgrade: limite de memória soldada ausente.");
  if (path.includes("RecuperacaoDados") && !/parar de usar/i.test(src)) errors.push("Recuperação: alerta de interrupção do uso ausente.");
  if (path.includes("RedeWifi")) {
    if (!/apenas na camada de rede/i.test(src)) errors.push("Redes: limite de impressoras/periféricos não está explícito.");
    if (!/FAQPage/.test(src)) errors.push("Redes: FAQPage ausente.");
  }

  rows.push({ pagina: label, ctas, trust, sumario: toc ? "sim" : "não", caixas: callouts, h1 });
}

// Não pode existir rota nova para as URLs da rodada.
const app = readFileSync("scripts/.generated/route-manifest.txt", "utf8");
for (const p of ["/servicos/manutencao-de-computador", "/servicos/upgrade-ssd-ram", "/servicos/redes-e-wifi"]) {
  const line = app.split("\n").find((l) => l.includes(`path="${p}"`));
  if (line && !line.includes("Navigate")) errors.push(`Rota ${p} deixou de ser redirect — escopo proíbe rota nova.`);
}

// Piloto de sintoma não pode receber o template de serviço.
const sintoma = readFileSync("src/pages/problemas/ComputadorLento.tsx", "utf8");
if (/Nossos Serviços/.test(sintoma)) errors.push("Página de sintoma recebeu bloco de página de serviço.");

console.table(rows);
if (errors.length) {
  console.error("\n❌ check:visual-wave-3q reprovado:\n" + errors.map((e) => " - " + e).join("\n"));
  process.exit(1);
}
console.log("\n✅ check:visual-wave-3q aprovado — 6 páginas no escopo, padrão comum sem perda de conteúdo.");
