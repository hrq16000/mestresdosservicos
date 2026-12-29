// Gera um documento Markdown com todas as regras operacionais do projeto:
// quiz, botões WhatsApp, termos, valores e auto-detecção de cidade.
// Pode ser baixado pelo /admin para reutilizar em outros projetos com a mesma régua.
import { INFORMATICA_PACKAGES } from "@/data/informaticaPackages";
import { CAPITAIS_POR_REGIAO, type CapitalBR } from "@/data/capitaisBrasil";

const NL = "\n";

export function buildProjectSpecMarkdown(): string {
  const today = new Date().toISOString().slice(0, 10);
  const lines: string[] = [];

  lines.push(`# Mestre dos Serviços — Especificação operacional`);
  lines.push(`_Atualizado em ${today}_`);
  lines.push("");
  lines.push(`Este documento descreve as regras de qualificação de leads, valores, mensagens, termos e detecção de localização.`);
  lines.push(`Use como referência para projetos que devam seguir o mesmo filtro anti-curiosos.`);
  lines.push("");

  // 1. Contato
  lines.push(`## 1. Contato e cobertura`);
  lines.push(`- **WhatsApp principal:** WhatsApp`);
  lines.push(`- **Site:** https://www.mestredosservicos.com.br`);
  lines.push(`- **Atendimento próprio:** Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo`);
  lines.push(`- **Cobertura via parceiros:** todas as 27 capitais (valores podem variar)`);
  lines.push("");

  // 2. Quiz - estrutura
  lines.push(`## 2. Quiz de qualificação (WhatsApp)`);
  lines.push(`Etapas obrigatórias antes de liberar o WhatsApp:`);
  lines.push(`1. **Serviço** (Elétrica, Hidráulica, Marido de Aluguel, Montagem, Pintura, TI/Informática, Assistência Técnica, Reparo MacBook/iPhone/GPU, CFTV, Outro)`);
  lines.push(`2. **Descrição do problema** (mínimo 10 caracteres)`);
  lines.push(`3. **Urgência** (Hoje / 24h / Esta semana / Sem pressa)`);
  lines.push(`4. **Tipo de imóvel** (Casa, Apartamento, Comércio, Condomínio, Outro)`);
  lines.push(`5. **Cidade + bairro** (auto-preenchidos por IP/GPS, com confirmação visível)`);
  lines.push(`6. **Nome + telefone** com máscara BR — validação ≥ 8 dígitos`);
  lines.push(`7. **Aceite de termos** obrigatório (registrado em \`terms_acceptance\` no banco)`);
  lines.push(`8. **Fotos opcionais** (até 5, JPG/PNG, ≤ 5MB cada, salvas em bucket \`quiz-photos\`)`);
  lines.push("");
  lines.push(`Regra anti-curioso: o botão "Enviar pelo WhatsApp" só ativa após **todas** as etapas obrigatórias.`);
  lines.push("");

  // 3. Valores por categoria
  lines.push(`## 3. Valores por serviço`);
  lines.push(`### 3.1 Padrão (Elétrica, Hidráulica, Pintura, Marido de Aluguel, Montagem)`);
  lines.push(`- A partir de **R$ 99,99 por até 30 minutos**.`);
  lines.push(`- Visita técnica/orçamento combinada por WhatsApp antes do deslocamento.`);
  lines.push("");
  lines.push(`### 3.2 Assistência Técnica (TV, som, eletrodomésticos)`);
  lines.push(`- Visita técnica/diagnóstico **a partir de R$ 99,99**, abatida do total se aprovado.`);
  lines.push(`- Em caso de desistência após orçamento, cobra-se apenas a visita.`);
  lines.push("");
  lines.push(`### 3.3 TI / Informática (3 pacotes)`);
  for (const p of INFORMATICA_PACKAGES) {
    lines.push(`- **${p.label}** — ${p.body}`);
  }
  lines.push("");
  lines.push(`### 3.4 Reparo Eletrônico Avançado (MacBook, iPhone, GPU)`);
  lines.push(`- Diagnóstico em bancada (equipamento levado a um parceiro): **R$ 99,99**, sem compromisso.`);
  lines.push(`- Coleta, entrega e visita técnica presencial até 30 min: **R$ 99,99** cada item.`);
  lines.push(`- Após 24h da coleta o valor mínimo passa a ser **R$ 299,99** (diagnóstico + coleta + tentativa de reparo compatível + entrega inclusos; peças à parte).`);
  lines.push(`- Rede nacional: o equipamento pode ser encaminhado para qualquer parceiro no Brasil.`);
  lines.push("");
  lines.push(`### 3.5 CFTV / Câmeras`);
  lines.push(`- Visita técnica para levantamento **a partir de R$ 99,99**, abatida se o projeto for aprovado.`);
  lines.push("");

  // 4. Botão WhatsApp
  lines.push(`## 4. Botões WhatsApp — condições e parâmetros`);
  lines.push(`- Todo botão WhatsApp passa pelo **interceptador global** (\`GlobalWhatsAppQuizInterceptor\`).`);
  lines.push(`- Antes de abrir wa.me, o quiz é exibido (exceto se o usuário já completou na sessão).`);
  lines.push(`- A mensagem enviada é gerada por \`introForService(servico)\` + \`locationLine(cidade, bairro)\` + descrição.`);
  lines.push(`- Sempre marca a cidade como **(atendimento presencial)** ou **(parceiro local — valores podem variar)**.`);
  lines.push(`- Eventos rastreados: \`whatsapp_click\`, \`quiz_open\`, \`quiz_submit\` (tabela \`web_vitals\` + Supabase).`);
  lines.push(`- Contém o pacote escolhido (avulso, 2h, coleta) explicitamente no resumo do WhatsApp.`);
  lines.push("");

  // 5. Termos
  lines.push(`## 5. Termos e Condições (resumo executivo)`);
  lines.push(`- Aceite **obrigatório** antes de qualquer envio (CDC art. 6º, III).`);
  lines.push(`- Versão atual armazenada em \`terms_acceptance.terms_version\` (default \`1.0\`).`);
  lines.push(`- Conteúdo completo: rota \`/termos-orcamento-pre-aprovado\`.`);
  lines.push(`- Regras-chave:`);
  lines.push(`  - Diagnóstico é cobrado mesmo se o reparo não for aprovado, conforme a tabela acima.`);
  lines.push(`  - Orçamento é **pré-aprovado por WhatsApp** antes de qualquer execução.`);
  lines.push(`  - Garantia mínima de 90 dias para serviços (CDC art. 26).`);
  lines.push(`  - Peças de reposição têm garantia conforme fabricante.`);
  lines.push(`  - Cancelamento sem custo até 2h antes da visita agendada.`);
  lines.push("");

  // 6. Auto-localização
  lines.push(`## 6. Auto-detecção de cidade/bairro`);
  lines.push(`Ordem de tentativa:`);
  lines.push(`1. **localStorage** (\`mds_user_location_v1\`) — última cidade confirmada pelo usuário.`);
  lines.push(`2. **GPS do navegador** (com permissão explícita) — \`navigator.geolocation\`.`);
  lines.push(`3. **IP geolocation** (fallback automático sem permissão) — provedor externo.`);
  lines.push(`4. **Manual** — usuário digita cidade no quiz.`);
  lines.push(``);
  lines.push(`Detecções de visitantes são registradas em \`location_consent_log\` com origem (\`ip\`/\`gps\`/\`manual\`) para LGPD; rastreadores conhecidos não geram registro.`);
  lines.push(`O usuário sempre vê um banner discreto: "Detectamos: <cidade>. Confirmar?" com botão de corrigir.`);
  lines.push("");

  // 7. Capitais
  lines.push(`## 7. Capitais cobertas via parceiros`);
  for (const r of CAPITAIS_POR_REGIAO) {
    lines.push(`### Região ${r.nome}`);
    lines.push(r.capitais.map((c) => `- ${c.nome} (${c.uf})`).join(NL));
    lines.push("");
  }

  // 8. Schema do banco relevante
  lines.push(`## 8. Tabelas Supabase relevantes`);
  lines.push(`- \`quiz_submissions\` — submissões completas do quiz (com fotos).`);
  lines.push(`- \`terms_acceptance\` — registro de aceite de termos por nome+telefone+versão.`);
  lines.push(`- \`leads\` — leads do formulário simples.`);
  lines.push(`- \`diagnostic_appointments\` — agendamentos de diagnóstico.`);
  lines.push(`- \`location_consent_log\` — auditoria LGPD de detecção de localização.`);
  lines.push(`- \`partner_registrations\` — cadastro de prestadores parceiros.`);
  lines.push("");

  lines.push(`---`);
  lines.push(`Gerado automaticamente pelo painel /admin. Reaplique este filtro em qualquer projeto que receba leads de serviços técnicos para eliminar curiosos.`);

  return lines.join(NL);
}

export function downloadProjectSpec() {
  const md = buildProjectSpecMarkdown();
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `mestre-dos-servicos_spec_${stamp}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Spec por capital — regras do quiz com cidade/UF já preenchidas para revisão.
 */
export function buildCapitalSpecMarkdown(slug: string): string {
  const all = CAPITAIS_POR_REGIAO.flatMap((r) =>
    r.capitais.map((c) => ({ ...c, regiao: r.nome })),
  );
  const cap = all.find((c) => c.slug === slug);
  if (!cap) return `# Capital não encontrada: ${slug}`;
  const today = new Date().toISOString().slice(0, 10);
  const url = `https://mestredosservicos.com.br/capital/${cap.slug}`;
  const presencial = ["curitiba"].includes(cap.slug);
  const tag = presencial ? "atendimento presencial" : "parceiro local — valores podem variar";
  const waMsg =
    `Olá! Gostaria de orçamento para *<SERVIÇO>* em *${cap.nome}/${cap.uf}* (${tag}).\n` +
    `*Descrição:* <descrição do problema>\n` +
    `*Urgência:* <Hoje | 24h | Esta semana | Sem pressa>\n` +
    `*Local:* ${cap.nome} — <bairro/referência>\n` +
    `*Nome:* <nome>\n*Telefone:* <DDD + número>\n` +
    `_Aceito os Termos do orçamento pré-aprovado._`;

  return [
    `# Spec — ${cap.nome}/${cap.uf} (Região ${(cap as CapitalBR & { regiao: string }).regiao})`,
    `_Atualizado em ${today}_`,
    "",
    `- **URL pública:** ${url}`,
    `- **Cobertura:** ${tag}`,
    `- **WhatsApp:** WhatsApp`,
    "",
    `## Quiz — pré-preenchimento automático`,
    `- Cidade: \`${cap.nome}\``,
    `- UF: \`${cap.uf}\``,
    `- Slug rota: \`${cap.slug}\``,
    `- Tag de origem (analytics): \`capital_${cap.slug}\``,
    `- Bairro: usuário digita (sem inferência automática fora do metro de Curitiba).`,
    "",
    `## Mensagem WhatsApp gerada`,
    "```",
    waMsg,
    "```",
    "",
    `## JSON-LD LocalBusiness emitido`,
    "- `@type: LocalBusiness`",
    `- \`name: "Mestre dos Serviços — ${cap.nome}/${cap.uf} (Parceiros)"\``,
    "- `address.addressLocality / addressRegion / addressCountry: BR`",
    "- `telephone: +5541997452053`",
    "- `offers.lowPrice: 99.99` (BRL) — \"a partir de R$ 99,99 por até 30 minutos\"",
    "- `disambiguatingDescription`: atribuição via prestadores parceiros credenciados",
    "",
    `## Regras-chave`,
    `- Valor final depende de **serviço, deslocamento, prestador e atividade**.`,
    `- Orçamento **pré-aprovado por WhatsApp** antes de qualquer execução.`,
    `- Garantia mínima de 90 dias (CDC art. 26).`,
    `- Aceite de termos obrigatório (registrado em \`terms_acceptance\`).`,
  ].join(NL);
}

export function downloadCapitalSpec(slug: string) {
  const md = buildCapitalSpecMarkdown(slug);
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `mestre-dos-servicos_capital_${slug}_${stamp}.md`;
  a.click();
  URL.revokeObjectURL(url);
}