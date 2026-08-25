/**
 * Regras e síntese da Ordem de Serviço (OS).
 *
 * Módulo PURO (sem React/DOM) para permitir teste unitário da mensagem final
 * enviada ao WhatsApp e da lógica que decide entre VISITA TÉCNICA (até 30 min)
 * e COLETA / LABORATÓRIO (eletrônicos e informática).
 */

export type OsModality = "visita" | "coleta" | "obra";

export type OsCategoryId =
  | "eletronicos"
  | "informatica"
  | "eletrica"
  | "hidraulica"
  | "civil"
  | "montagem"
  | "climatizacao"
  | "seguranca"
  | "outro";

export type OsCategory = {
  id: OsCategoryId;
  label: string;
  /** Modalidade padrão sugerida pelo sistema. */
  modality: OsModality;
  /** Itens típicos — usados para refinar a modalidade. */
  items: string[];
  hint: string;
};

/**
 * Itens complexos: NUNCA cabem em visita técnica de 30 min.
 * Qualquer seleção destes força o fluxo de coleta/laboratório.
 */
export const LAB_ONLY_ITEMS = [
  "TV",
  "Computador / Desktop",
  "Notebook",
  "Surface / 2 em 1",
  "Som / Micro system",
  "Placa de vídeo",
  "Placa-mãe",
  "Console / Videogame",
  "Monitor",
  "Impressora",
  "Fonte / Carregador",
  "Rádio / Amplificador",
  "Caixa de som",
  "MacBook / iMac",
  "iPhone / Celular",
] as const;

export const OS_CATEGORIES: OsCategory[] = [
  {
    id: "eletronicos",
    label: "Eletrônicos",
    modality: "coleta",
    items: ["TV", "Som / Micro system", "Rádio / Amplificador", "Caixa de som", "Console / Videogame", "Fonte / Carregador", "Outro eletrônico"],
    hint: "Placa, som, imagem, fonte — exige bancada.",
  },
  {
    id: "informatica",
    label: "Informática",
    modality: "coleta",
    items: ["Notebook", "Computador / Desktop", "Surface / 2 em 1", "MacBook / iMac", "Placa de vídeo", "Placa-mãe", "Monitor", "Impressora", "Upgrade (SSD/RAM)", "Formatação / Sistema"],
    hint: "Diagnóstico eletrônico, upgrades e reparo de placa.",
  },
  {
    id: "eletrica",
    label: "Elétrica",
    modality: "visita",
    items: ["Tomada / Interruptor", "Disjuntor / Quadro", "Iluminação", "Chuveiro", "Curto / Queda de energia"],
    hint: "Atendimento presencial no local.",
  },
  {
    id: "hidraulica",
    label: "Hidráulica",
    modality: "visita",
    items: ["Vazamento", "Torneira / Registro", "Caixa d'água", "Entupimento", "Louças e metais"],
    hint: "Atendimento presencial no local.",
  },
  {
    id: "civil",
    label: "Civil / Reformas",
    modality: "obra",
    items: ["Pintura", "Alvenaria / Reparos", "Gesso / Drywall", "Impermeabilização", "Pisos e revestimentos"],
    hint: "Escopo medido por m² — orçamento após vistoria.",
  },
  {
    id: "montagem",
    label: "Montagem & Marido de aluguel",
    modality: "visita",
    items: ["Montagem de móveis", "Fixação de TV / Suporte", "Prateleiras / Quadros", "Pequenos reparos", "Cortinas / Varões"],
    hint: "Serviços rápidos com item em bom estado.",
  },
  {
    id: "climatizacao",
    label: "Climatização",
    modality: "visita",
    items: ["Ar-condicionado (limpeza)", "Instalação de split", "Manutenção preventiva", "Ventilação / Exaustão"],
    hint: "Inspeção presencial e PMOC quando aplicável.",
  },
  {
    id: "seguranca",
    label: "Segurança & Redes",
    modality: "visita",
    items: ["CFTV / Câmeras", "Interfone", "Alarme", "Rede / Wi-Fi", "Cabeamento estruturado"],
    hint: "Instalação e manutenção no local.",
  },
  {
    id: "outro",
    label: "Outro serviço",
    modality: "visita",
    items: ["Não sei classificar", "Serviço combinado", "Facilities / B2B"],
    hint: "Descreva o cenário — nós classificamos.",
  },
];

export const getCategory = (id: OsCategoryId): OsCategory =>
  OS_CATEGORIES.find((c) => c.id === id) ?? (OS_CATEGORIES[OS_CATEGORIES.length - 1] as OsCategory);

/**
 * Decide a modalidade final combinando categoria + item escolhido.
 * Item da lista de bancada sempre vence (não existe reparo de TV/PC em 30 min).
 */
export function resolveModality(categoryId: OsCategoryId, item: string): OsModality {
  if ((LAB_ONLY_ITEMS as readonly string[]).includes(item)) return "coleta";
  return getCategory(categoryId).modality;
}

export const MODALITY_LABEL: Record<OsModality, string> = {
  visita: "Visita técnica (até 30 min)",
  coleta: "Coleta + laboratório",
  obra: "Vistoria de obra / reforma",
};

export const VISIT_FEE = "R$ 99,99";
export const LAB_MIN_VALUE = "R$ 299,99";

/** Regras da visita técnica — exibidas no accordion e anexadas à mensagem. */
export const VISIT_RULES: string[] = [
  "Escopo: válida somente para serviços rápidos com itens FUNCIONANDO (upgrades, atualizações, montagem, ajustes). Não fazemos mágica.",
  "Objetivo: inspeção visual e tátil presencial de problemas que não podem ser avaliados por WhatsApp, para depois montar o orçamento. Sem garantia prévia de solução no ato.",
  `Valor: ${VISIT_FEE} pela visita de até 30 minutos.`,
  "Estacionamento: o solicitante fornece local para estacionar ou reembolsa a despesa de estacionamento do profissional.",
  "Sem conversa durante o atendimento: dúvidas devem ser tiradas ANTES do agendamento.",
  "Distância segura: cães, outros animais e crianças mantidos afastados da área de trabalho.",
  "Proibido fumar no interior do imóvel ou em local coberto próximo ao atendimento.",
  "Sem ruído (TV, rádio, celular) e sem odores fortes durante o atendimento.",
];

/**
 * Termo obrigatório de coleta/laboratório (eletrônicos e informática).
 * Usado tanto na UI (accordion) quanto na mensagem final da OS.
 * Regra global do projeto: nunca exibir CNPJ.
 */
export function buildLabTerms(protocol: string): string {
  return [
    `*O.S:* ${protocol}`,
    "",
    "🔎 ⚙️ *OBS.:* No processo de reparo, efetuaremos os seguintes procedimentos como tentativa de sanar o defeito (inclusos em todos os reparos):",
    "✔️ Reparo no circuito (se aplicável)",
    "✔️ Banho químico",
    "✔️ Limpeza completa",
    "✔️ Troca de pasta térmica (12.8 w/mk — alta performance)",
    "",
    `➡️ *VALOR MÍNIMO PRÉ-APROVADO:* ${LAB_MIN_VALUE} (com garantia de 90 dias sobre o reparo).`,
    `Se aprovado, é necessário o pagamento do valor inicial de ${VISIT_FEE}, abatido no valor final do reparo. Caso o problema não seja sanado, esse valor cobre o custo da tentativa/diagnóstico.`,
    "(Pagamento via PIX — chave informada pelo atendimento.)",
    "",
    "✔️ Após o diagnóstico, informamos o valor final.",
    "",
    "🔎 *Este é um ORÇAMENTO*",
    "Trabalhamos com prestadores especializados em várias regiões do Brasil. Conforme a fila, o equipamento pode ser direcionado a laboratório especializado. *NÃO INCLUSO PEÇAS.*",
    "",
    "⚠️ *ATENÇÃO* ⚠️",
    "✔️ Aviso importante (em caso de reballing): o equipamento é submetido a altas temperaturas, etapa indispensável. Pelo estado prévio da placa, podem ocorrer danos irreversíveis. Realizado com equipamento profissional Honton R690.",
    "",
    "1️⃣ 🔎 *Taxa de tentativa de reparo:* caso os processos não resolvam o problema ou o defeito mude, é cobrada uma taxa fixa (por modelo) pelos insumos e tempo dedicado.",
    `2️⃣ 🔎 *Taxa de cancelamento:* após a aprovação do orçamento OU após 24h úteis da coleta, é cobrada a taxa de ${LAB_MIN_VALUE} (valor mínimo pré-aprovado). Em caso de não aprovação/desistência, solicitamos a RETIRADA do equipamento via coleta do cliente. Não realizamos entregas nesses casos.`,
    "4️⃣ 🔎 *Equipamentos abandonados:* não retirados após notificação (WhatsApp/e-mail/ligação) são reciclados após 90 dias de armazenamento.",
    "5️⃣ 🔎 *Tempo de reparo:* 15 a 45 dias após a aprovação do orçamento.",
  ].join("\n");
}

export type OsMessageInput = {
  protocol: string;
  name: string;
  categoryId: OsCategoryId;
  item: string;
  modality: OsModality;
  description: string;
  city?: string;
  address?: string;
  urgency?: string;
  route?: string;
  utm?: string;
  /** Links públicos das fotos/vídeos anexados na abertura da OS. */
  mediaUrls?: string[];
};


const clean = (v?: string) => (v ?? "").replace(/\s+/g, " ").trim();

/**
 * Sintetiza a OS em uma mensagem de WhatsApp enxuta e bem formatada.
 * Cada linha é curta o bastante para não quebrar feio no mobile.
 */
export function buildOsWhatsAppMessage(input: OsMessageInput): string {
  const cat = getCategory(input.categoryId);
  const lines: string[] = [
    `*ORDEM DE SERVIÇO ${input.protocol}*`,
    "",
    `👤 Cliente: ${clean(input.name)}`,
    `🧰 Serviço: ${cat.label} · ${clean(input.item)}`,
    `🚚 Modalidade: ${MODALITY_LABEL[input.modality]}`,
  ];
  if (clean(input.urgency)) lines.push(`⏱️ Urgência: ${clean(input.urgency)}`);
  if (clean(input.city)) lines.push(`📍 Local: ${clean(input.city)}`);
  if (clean(input.address)) lines.push(`🏠 Endereço: ${clean(input.address)}`);
  lines.push("", `📝 Descrição: ${clean(input.description)}`, "");

  if (input.modality === "visita") {
    lines.push(
      `💰 Visita técnica: ${VISIT_FEE} (até 30 min), abatida do serviço se eu fechar.`,
      "✅ Li e aceito as regras da visita técnica:",
      ...VISIT_RULES.map((r) => `• ${r}`),
      "",
    );
  } else if (input.modality === "coleta") {
    lines.push("✅ Li e aceito integralmente os termos de coleta e laboratório abaixo:", "", buildLabTerms(input.protocol), "");
  } else {
    lines.push(
      "💰 Vistoria de obra: escopo e medição confirmados no local; orçamento formal enviado depois pelo WhatsApp.",
      `✅ Ciente de que a visita de avaliação custa ${VISIT_FEE}, abatida do serviço se eu fechar.`,
      "",
    );
  }

  const media = (input.mediaUrls ?? []).filter((u) => clean(u));
  if (media.length) {
    lines.push(
      `📎 Mídias anexadas (${media.length}):`,
      ...media.slice(0, 8).map((u, i) => `${i + 1}. ${u}`),
    );
  } else {
    lines.push("📸 Vou enviar agora as fotos/vídeos obrigatórios do item nesta conversa.");
  }
  lines.push(`🔐 Aceite registrado em ${new Date().toLocaleString("pt-BR")}.`);
  if (clean(input.route)) lines.push(`🔗 Origem: ${clean(input.route)}${clean(input.utm) ? ` · ${clean(input.utm)}` : ""}`);


  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
