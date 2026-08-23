/**
 * Gate da Rodada 3U — propagação visual contextual.
 *
 * Valida que atendimento remoto, segurança dos dados e montagem de PC receberam
 * o padrão visual mantendo CONTRATOS DISTINTOS: modalidade, institucional e serviço.
 * Falha se as três páginas convergirem para o mesmo template comercial.
 */
import fs from "node:fs";

const errors = [];
const warn = [];

const PAGES = {
  remoto: { file: "src/pages/AtendimentoRemoto.tsx", route: "/atendimento-remoto", maxCtas: 3, heroCta: true },
  seguranca: { file: "src/pages/SegurancaDosDados.tsx", route: "/seguranca-dos-dados", maxCtas: 2, heroCta: false },
  montagem: { file: "src/pages/servicos/MontagemDePc.tsx", route: "/servicos/montagem-de-pc", maxCtas: 3, heroCta: true },
};

const src = {};
for (const [key, p] of Object.entries(PAGES)) {
  if (!fs.existsSync(p.file)) {
    errors.push(`Página ausente: ${p.file}`);
    continue;
  }
  src[key] = fs.readFileSync(p.file, "utf8");
}
if (errors.length) {
  console.error("[3u] FALHOU:\n  - " + errors.join("\n  - "));
  process.exit(1);
}

// ---------- escopo: exatamente três páginas, zero URL nova ----------
const app = fs.readFileSync("scripts/.generated/route-manifest.txt", "utf8");
for (const p of Object.values(PAGES)) {
  if (!app.includes(`path="${p.route}"`)) errors.push(`Rota não registrada em App.tsx: ${p.route}`);
}

// nenhum link interno das três páginas pode apontar para rota inexistente
const declaredRoutes = new Set([...app.matchAll(/path="(\/[^"*:]*)"/g)].map((m) => m[1]));
for (const [key, code] of Object.entries(src)) {
  for (const m of code.matchAll(/to="(\/[a-z0-9/-]+)"/g)) {
    if (!declaredRoutes.has(m[1])) errors.push(`${key}: link interno para rota inexistente ${m[1]}`);
  }
}

// ---------- limites de CTA por página ----------
const countCtas = (code) => {
  let n = 0;
  n += (code.match(/<WhatsAppCTAButton/g) || []).length;
  n += (code.match(/<BusinessInlineCTA/g) || []).length;
  // o hero só conta como CTA quando as ações não foram desligadas
  if (code.includes("<EnterpriseHero") && !code.includes("showActions={false}")) n += 1;
  return n;
};
for (const [key, p] of Object.entries(PAGES)) {
  const n = countCtas(src[key]);
  if (n > p.maxCtas) errors.push(`${key}: ${n} CTAs, máximo permitido ${p.maxCtas}`);
  const hasHeroCta = src[key].includes("<EnterpriseHero") && !src[key].includes("showActions={false}");
  if (p.heroCta && !hasHeroCta) errors.push(`${key}: CTA comercial esperado na primeira dobra`);
  if (!p.heroCta && hasHeroCta) errors.push(`${key}: página institucional não deve ter CTA acima da dobra`);
}

// ---------- contratos distintos ----------
// atendimento remoto = modalidade
const remoto = src.remoto;
for (const [needle, label] of [
  ["id=\"elegibilidade\"", "bloco de elegibilidade"],
  ["id=\"como-e-a-sessao\"", "fluxo da sessão"],
  ["id=\"seguranca\"", "segurança e autorização"],
  ["id=\"quando-nao-funciona\"", "limite presencial"],
  ["id=\"valores\"", "valores e autorização"],
  ["<EligibilityIndicators", "indicadores de elegibilidade"],
]) if (!remoto.includes(needle)) errors.push(`remoto: sem ${label}`);
if (!/atendimento presencial|bancada/i.test(remoto)) errors.push("remoto: sem encaminhamento presencial/bancada");
if (!/residencial|home office/i.test(remoto) || !/empresa/i.test(remoto)) errors.push("remoto: público misto não preservado");

// segurança = institucional (WebPage), nunca Service
const seg = src.seguranca;
for (const [needle, label] of [
  ["id=\"responsabilidades\"", "matriz de responsabilidades"],
  ["id=\"credenciais\"", "bloco de credenciais"],
  ["id=\"acesso-remoto\"", "bloco de acesso remoto"],
  ["<ResponsibilityMatrix", "componente de matriz"],
  ["/atendimento-remoto", "link para atendimento remoto"],
]) if (!seg.includes(needle)) errors.push(`seguranca: sem ${label}`);
if (/"@type": "Service"|SecurityService|ProfessionalService|"offers"/.test(seg))
  errors.push("seguranca: schema comercial detectado — deve permanecer WebPage institucional");
for (const party of ["Cliente", "Técnico", "Fornecedor do sistema"])
  if (!seg.includes(`party: "${party}"`)) errors.push(`seguranca: matriz sem a coluna "${party}"`);

// montagem = Service comercial
const mont = src.montagem;
for (const [needle, label] of [
  ["id=\"contextos\"", "contextos de uso"],
  ["id=\"compatibilidade\"", "bloco de compatibilidade"],
  ["id=\"bios\"", "bloco de BIOS e firmware"],
  ["id=\"politica-pecas\"", "peças do cliente"],
  ["id=\"checklist\"", "testes antes da entrega"],
  ["id=\"garantia\"", "garantias"],
  ['"@type": "Service"', "JSON-LD Service"],
]) if (!mont.includes(needle)) errors.push(`montagem: sem ${label}`);
for (const g of ["Garantia de montagem", "Garantia de configuração", "Garantia da peça", "Garantia do fabricante"])
  if (!mont.includes(g)) errors.push(`montagem: garantia não diferenciada — falta "${g}"`);
for (const ctx of ["Uso geral", "PC Gamer", "Workstation", "Empresa"])
  if (!mont.includes(`t: "${ctx}"`)) errors.push(`montagem: contexto de uso ausente "${ctx}"`);

// ---------- claims proibidos em qualquer das três ----------
const BANNED = [
  [/\bSLA\b/, "promessa de SLA"],
  [/plano mensal|mensalidade inclu|assinatura mensal/i, "plano mensal"],
  [/suporte ilimitado|acesso ilimitado/i, "promessa de ilimitado"],
  [/monitoramento cont[íi]nuo|monitoramento 24|antiv[íi]rus gerenciado/i, "monitoramento contínuo"],
  [/conformidade (com a )?LGPD|em conformidade com a norma|certifica[çc][ãa]o de conformidade/i, "promessa de conformidade"],
  [/garantimos (o )?desempenho|desempenho garantido|garantia de fps|melhor fps/i, "garantia de desempenho"],
  [/100% seguro|risco zero|totalmente seguro|elimina o risco(?! de perda: o objetivo)/i, "promessa absoluta"],
];
for (const [key, code] of Object.entries(src)) {
  for (const [re, label] of BANNED) {
    const m = code.match(re);
    if (m) errors.push(`${key}: ${label} — "${m[0]}"`);
  }
}

// "acesso permanente" só é aceito quando explicitamente negado na mesma frase.
for (const [key, code] of Object.entries(src)) {
  for (const m of code.matchAll(/acesso permanente/gi)) {
    const before = code.slice(Math.max(0, m.index - 90), m.index);
    if (!/\b(n[ãa]o|sem|nunca)\b[^.]*$/i.test(before)) {
      errors.push(`${key}: promessa de acesso permanente sem negação explícita`);
    }
  }
}

// ---------- FAQPage não vazio + âncoras válidas ----------
for (const [key, code] of Object.entries(src)) {
  const faqCount = (code.match(/\n\s{2,4}\{\s*\n\s*q:/g) || []).length;
  if (faqCount < 4) errors.push(`${key}: FAQ com apenas ${faqCount} itens (mínimo 4)`);

  const tocIds = [...code.matchAll(/\{ id: "([a-z0-9-]+)"/g)].map((m) => m[1]);
  const anchorIds = new Set([...code.matchAll(/id="([a-z0-9-]+)"/g)].map((m) => m[1]));
  for (const id of tocIds) if (!anchorIds.has(id)) errors.push(`${key}: item de sumário sem âncora "#${id}"`);
  const hashLinks = [...code.matchAll(/href="#([a-z0-9-]+)"/g)].map((m) => m[1]);
  for (const id of hashLinks) if (!anchorIds.has(id)) errors.push(`${key}: âncora quebrada "#${id}"`);
}

// ---------- triagem obrigatória de mídia ----------
for (const [key, code] of Object.entries(src)) {
  if (!/fotos e v[íi]deos/i.test(code)) errors.push(`${key}: triagem obrigatória de fotos e vídeos não explicitada`);
}

// ---------- as três páginas não podem ser o mesmo template ----------
const heroEyebrows = Object.values(src).map((c) => (c.match(/eyebrow="([^"]+)"/) || [])[1]);
if (new Set(heroEyebrows).size !== 3) errors.push("As três páginas usam o mesmo eyebrow de hero — contratos não diferenciados");
const heroTitles = Object.values(src).map((c) => (c.match(/title="([^"]+)"/) || [])[1]);
if (new Set(heroTitles).size !== 3) errors.push("As três páginas usam o mesmo H1");

// caixas editoriais: máximo 3 por página
for (const [key, code] of Object.entries(src)) {
  const n = (code.match(/<EditorialCallout/g) || []).length;
  if (n > 3) errors.push(`${key}: ${n} caixas editoriais (máximo 3)`);
}

if (warn.length) console.warn("[3u] avisos:\n  - " + warn.join("\n  - "));
if (errors.length) {
  console.error(`[3u] FALHOU (${errors.length}):\n  - ` + errors.join("\n  - "));
  process.exit(1);
}
console.log("check:visual-wave-3u OK — 3 páginas, contratos distintos, CTAs e claims dentro do limite.");
