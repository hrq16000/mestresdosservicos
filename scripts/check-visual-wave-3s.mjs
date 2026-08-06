#!/usr/bin/env node
/**
 * Gate da RODADA 3S — sistema visual empresarial (piloto em duas páginas).
 * Hub:     src/pages/servicos/AssistenciaTecnicaEmpresas.tsx
 * Serviço: src/pages/servicos/SuporteTecnico.tsx
 */
import { readFileSync } from "node:fs";

const HUB = "src/pages/servicos/AssistenciaTecnicaEmpresas.tsx";
const SERVICO = "src/pages/servicos/SuporteTecnico.tsx";
const errors = [];
const read = (p) => readFileSync(p, "utf8");
const hub = read(HUB);
const srv = read(SERVICO);

const must = (file, src, needle, msg) => {
  if (!src.includes(needle)) errors.push(`${file}: ${msg}`);
};
const never = (file, src, re, msg) => {
  if (re.test(src)) errors.push(`${file}: ${msg}`);
};
const countCtas = (src) =>
  (src.match(/<WhatsAppCTAButton/g) || []).length + (src.match(/<BusinessInlineCTA/g) || []).length;

// Hub
must(HUB, hub, "BusinessTrustStrip", "linha de autoridade empresarial ausente");
must(HUB, hub, "BusinessContinuityPillars", "pilares operacionais ausentes");
must(HUB, hub, "BusinessServiceMap", "mapa de serviços ausente");
must(HUB, hub, "BusinessInlineCTA", "CTA intermediário ausente");
must(HUB, hub, "SupportModelComparison", "comparação avulso × recorrente ausente");
must(HUB, hub, "Descrever a necessidade da empresa", "rótulo de CTA do hub incorreto");
must(HUB, hub, 'id="mapa-servicos"', "âncora do mapa de serviços ausente");
must(HUB, hub, 'id="pilares"', "âncora dos pilares ausente");

// Serviço
must(SERVICO, srv, "BusinessScopeIndicators", "indicadores de escopo ausentes");
must(SERVICO, srv, "SupportModelComparison", "comparação avulso × recorrente ausente");
must(SERVICO, srv, "ThirdPartyLimits", "bloco de sistemas de terceiros ausente");
must(SERVICO, srv, "Solicitar suporte para a empresa", "rótulo de CTA empresarial ausente");
must(SERVICO, srv, 'id="fluxo"', "âncora do fluxo ausente");
must(SERVICO, srv, 'id="impacto"', "âncora de impacto ausente");
must(SERVICO, srv, 'id="terceiros"', "âncora de terceiros ausente");

// Promessas proibidas nas duas páginas
const stripNegated = (src) =>
  src
    .split("\n")
    .filter((l) => !/\bn[ãa]o\b/i.test(l))
    .join("\n");

for (const [file, raw] of [[HUB, hub], [SERVICO, srv]]) {
  must(file, raw, "não significa suporte ilimitado", "falta a linha de decisão sobre recorrente");
  const src = stripNegated(raw);
  never(file, src, /\bSLA\b/, "menção a SLA não permitida");
  never(file, src, /suporte ilimitado(?! )/i, "promessa de suporte ilimitado");
  never(file, src, /24\/7|24 horas por dia/i, "promessa de disponibilidade permanente");
  never(file, src, /mensalidade|plano mensal/i, "plano ou mensalidade não permitidos");
  never(file, src, /TI para (advogad|clínic|contad|arquitet)/i, "falsa especialização por profissão");
  const ctas = countCtas(raw);
  if (ctas > 3) errors.push(`${file}: ${ctas} CTAs (máximo 3)`);
}

// Hub e serviço precisam permanecer distintos
if (hub.includes("Descrever a necessidade da empresa") && srv.includes("Descrever a necessidade da empresa")) {
  errors.push("hub e serviço compartilham o mesmo rótulo de CTA principal");
}

if (errors.length) {
  console.error("check:visual-wave-3s FALHOU:\n" + errors.map((e) => ` - ${e}`).join("\n"));
  process.exit(1);
}
console.log("check:visual-wave-3s OK — piloto empresarial em 2 páginas, CTAs e limites válidos.");
