// Gate da RODADA 3R — sistema visual das páginas de sintomas (/problemas/*)
import { readFileSync, readdirSync } from "node:fs";

const DIR = "src/pages/problemas";
const errors = [];
const ok = [];

const files = readdirSync(DIR).filter((f) => f.endsWith(".tsx"));
if (files.length !== 2) {
  errors.push(`Esperadas exatamente 2 páginas de sintomas, encontradas ${files.length}: ${files.join(", ")}`);
} else {
  ok.push("Cluster de sintomas com exatamente 2 páginas curadas");
}

const FORBIDDEN = [
  ['"@type": "Service"', "Service schema"],
  ["Offer", "Offer schema"],
  ["aggregateRating", "aggregateRating"],
  ["HowTo", "HowTo schema"],
  ["reflow", "procedimento invasivo (reflow)"],
  ["secador", "procedimento perigoso (secador)"],
  ["freezer", "procedimento perigoso (freezer)"],
  ["R$", "preço"],
];

for (const file of files) {
  const path = `${DIR}/${file}`;
  const src = readFileSync(path, "utf8");
  const at = (m) => errors.push(`${file}: ${m}`);

  if (!src.includes('"@type": "WebPage"')) at("sem schema WebPage");
  if (!src.includes('"@type": "BreadcrumbList"')) at("sem BreadcrumbList");
  if (!src.includes('"@type": "FAQPage"')) at("sem FAQPage");
  if (!/const FAQ = \[\s*\{/.test(src)) at("FAQ vazia ou ausente");
  if (!src.includes("<li>Problemas</li>")) at("breadcrumb visual sem nível 'Problemas'");
  if (/name: "Problemas", item:/.test(src)) at("BreadcrumbList aponta para /problemas inexistente");
  if (!src.includes("PageTableOfContents")) at("sem sumário navegável");
  if (!src.includes("ProblemSignals")) at("sem bloco de sinais");
  if (!src.includes("TrustStrip")) at("sem faixa de confiança");

  const lines = src.split("\n");
  for (const [needle, label] of FORBIDDEN) {
    const hit = lines.find((l) => l.includes(needle) && !/\bnão\b|\bNão\b|\bnem\b/.test(l));
    if (hit) at(`contém ${label}`);
  }

  const trust = (src.match(/<TrustStrip/g) || []).length;
  if (trust !== 1) at(`TrustStrip deve aparecer 1 vez (encontrado ${trust})`);

  const ctas = (src.match(/<WhatsAppCTAButton/g) || []).length;
  if (ctas < 1 || ctas > 3) at(`máximo de 3 CTAs (encontrado ${ctas})`);
  if (!src.includes('placement="hero"')) at("sem CTA no hero (acima da dobra)");
  if (!/defaultService="[^"]+"/.test(src)) at("CTA sem contexto de triagem");

  const callouts = (src.match(/<EditorialCallout/g) || []).length;
  if (callouts > 3) at(`máximo de 3 caixas editoriais (encontrado ${callouts})`);
  ok.push(`${file}: ${ctas} CTAs, ${callouts} caixas, schemas WebPage/Breadcrumb/FAQ`);
}

const notebook = readFileSync(`${DIR}/NotebookNaoLiga.tsx`, "utf8");
if (!notebook.includes("Quando não insistir em ligar")) errors.push("NotebookNaoLiga: sem alerta de risco");
if (!notebook.includes("Não liga ou liga sem imagem")) errors.push("NotebookNaoLiga: sem bloco de diferenciação");
if (!notebook.includes("Verificações seguras")) errors.push("NotebookNaoLiga: sem verificações seguras");
if (!notebook.includes("/manutencao-notebook")) errors.push("NotebookNaoLiga: sem link para manutenção de notebook");
if (!notebook.includes("/recuperacao-dados")) errors.push("NotebookNaoLiga: sem link para recuperação de dados");

// Serviços não podem receber elementos exclusivos do template de sintoma
for (const f of ["ManutencaoNotebook.tsx"]) {
  try {
    const s = readFileSync(`src/pages/servicos/${f}`, "utf8");
    if (s.includes("ProblemSignals")) errors.push(`servicos/${f}: recebeu componente exclusivo de sintoma`);
  } catch {}
}

for (const line of ok) console.log(`  ok  ${line}`);
if (errors.length) {
  console.error("\nRODADA 3R REPROVADA");
  errors.forEach((e) => console.error(`  x  ${e}`));
  process.exit(1);
}
console.log("\ncheck:visual-wave-3r OK");
