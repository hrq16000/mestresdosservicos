#!/usr/bin/env node
/**
 * Gate da RODADA 3T — propagação do sistema visual empresarial.
 * Páginas: /backup-dados e /rede-wifi (rotas canônicas equivalentes a
 * /servicos/backup-para-empresas e /servicos/redes-e-wifi).
 */
import { readFileSync } from "node:fs";

const PAGES = [
  ["src/pages/servicos/BackupDados.tsx", "backup-dados", "faq-backup"],
  ["src/pages/servicos/RedeWifi.tsx", "rede-wifi", "faq-rede"],
];
const errors = [];

for (const [file, slug, faqAnchor] of PAGES) {
  const src = readFileSync(file, "utf8");
  const must = (needle, msg) => { if (!src.includes(needle)) errors.push(`${file}: ${msg}`); };

  must("SupportModelComparison", "comparação avulso × recorrente ausente");
  must("ThirdPartyLimits", "bloco de sistemas de terceiros ausente");
  must("BusinessInlineCTA", "CTA empresarial intermediário ausente");
  must("BusinessTrustStrip", "linha de autoridade empresarial ausente");
  must("PageTableOfContents", "sumário navegável ausente");
  must("Descrever a necessidade da empresa", "rótulo de CTA empresarial ausente");
  must("não significa suporte ilimitado", "falta a linha de decisão sobre recorrente");
  must(`id="${faqAnchor}"`, "âncora de FAQ ausente");
  must('"@type": "WebPage"', "JSON-LD WebPage ausente");
  must('"FAQPage"', "JSON-LD FAQPage ausente");
  must('"BreadcrumbList"', "JSON-LD BreadcrumbList ausente");
  must(`https://www.mestredosservicos.com.br/${slug}`, "canonical/URL do schema divergente");

  // Promessas proibidas (ignora linhas negadas)
  const clean = src.split("\n").filter((l) => !/\bn[ãa]o\b/i.test(l)).join("\n");
  const never = (re, msg) => { if (re.test(clean)) errors.push(`${file}: ${msg}`); };
  never(/\bSLA\b/, "menção a SLA não permitida");
  never(/24\/7|24 horas por dia/i, "promessa de disponibilidade permanente");
  never(/mensalidade|plano mensal/i, "plano ou mensalidade não permitidos");
  never(/suporte ilimitado/i, "promessa de suporte ilimitado");

  const ctas =
    (src.match(/<WhatsAppCTAButton/g) || []).length + (src.match(/<BusinessInlineCTA/g) || []).length;
  if (ctas > 3) errors.push(`${file}: ${ctas} CTAs (máximo 3)`);
}

if (errors.length) {
  console.error("check:visual-wave-3t FALHOU:\n" + errors.map((e) => ` - ${e}`).join("\n"));
  process.exit(1);
}

// Página de manutenção preventiva empresarial
const PREV = "src/pages/servicos/ManutencaoPreventivaEmpresas.tsx";
const prev = readFileSync(PREV, "utf8");
const prevErrors = [];
const mustPrev = (needle, msg) => { if (!prev.includes(needle)) prevErrors.push(`${PREV}: ${msg}`); };
mustPrev("EnterpriseHero", "hero empresarial ausente");
mustPrev("BusinessTrustStrip", "linha de autoridade ausente");
mustPrev("BusinessContinuityPillars", "pilares de inspeção ausentes");
mustPrev("BusinessInlineCTA", "CTA intermediário ausente");
mustPrev('id="fluxo-preventiva"', "âncora do fluxo ausente");
mustPrev('id="prioridades"', "matriz de prioridade ausente");
mustPrev("não elimina falhas inesperadas", "limite obrigatório da preventiva ausente");
mustPrev("Descrever os equipamentos da empresa", "rótulo de CTA da preventiva ausente");
mustPrev('"FAQPage"'.replace('"FAQPage"', "faq={FAQ}"), "FAQ não vinculada ao schema");
const prevClean = prev.split("\n").filter((l) => !/\bn[ãa]o\b/i.test(l)).join("\n");
for (const [re, msg] of [
  [/\bSLA\b/, "menção a SLA não permitida"],
  [/mensalidade|plano mensal|plano de manutenção/i, "plano ou mensalidade não permitidos"],
  [/24\/7|24 horas por dia/i, "promessa de disponibilidade permanente"],
  [/zero paradas|sempre dispon/i, "promessa absoluta não permitida"],
]) if (re.test(prevClean)) prevErrors.push(`${PREV}: ${msg}`);
const prevCtas =
  (prev.match(/<WhatsAppCTAButton/g) || []).length + (prev.match(/<BusinessInlineCTA/g) || []).length;
if (prevCtas > 3) prevErrors.push(`${PREV}: ${prevCtas} CTAs (máximo 3)`);

if (prevErrors.length) {
  console.error("check:visual-wave-3t FALHOU:\n" + prevErrors.map((e) => ` - ${e}`).join("\n"));
  process.exit(1);
}
console.log("check:visual-wave-3t OK — propagação empresarial válida em 3 páginas.");
