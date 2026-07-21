// Catálogo canônico de preços e durações por serviço.
// Fonte única de verdade — as enrichments (`servicoEnrichment.ts`) e o
// painel admin `/admin/precos` consomem esses valores. Overrides gravados
// em `service_price_overrides` (Supabase) sobrescrevem em runtime via
// `usePriceOverrides`.

export interface CatalogPriceItem {
  /** Chave estável (category.slug). Ex.: "montagem-moveis.guarda-roupa-2-portas". */
  key: string;
  /** Categoria — usada para agrupar no admin e casar com o override na tabela. */
  category: PriceCategory;
  /** Nome exibido na tabela pública. */
  item: string;
  /** Preço formatado, ex.: "R$ 149,99" ou "R$ 89,99/m²". */
  price: string;
  /** Duração estimada, ex.: "1h a 1h30". */
  duration?: string;
  /** Observação livre. */
  note?: string;
}

export type PriceCategory = "montagem-moveis" | "eletrica" | "hidraulica" | "assistencia-tecnica";

export const PRICE_CATEGORY_LABEL: Record<PriceCategory, string> = {
  "montagem-moveis": "Montagem de Móveis",
  "eletrica": "Eletricista",
  "hidraulica": "Hidráulica / Encanador",
  "assistencia-tecnica": "Assistência Técnica",
};

// Helper para gerar chave slug a partir do nome do item.
const k = (category: PriceCategory, slug: string) => `${category}.${slug}`;

export const SERVICE_PRICE_CATALOG: CatalogPriceItem[] = [
  // ---------------- MONTAGEM DE MÓVEIS ----------------
  { key: k("montagem-moveis", "guarda-roupa-2p"), category: "montagem-moveis", item: "Guarda-roupa 2 portas", price: "R$ 149,99", duration: "1h a 1h30", note: "Nivelamento e fixação" },
  { key: k("montagem-moveis", "guarda-roupa-6p"), category: "montagem-moveis", item: "Guarda-roupa 6 portas / modulado", price: "R$ 299,99", duration: "2h a 3h", note: "Inclui espelho e gavetas internas" },
  { key: k("montagem-moveis", "cama-box"), category: "montagem-moveis", item: "Cama box / cama de casal", price: "R$ 129,99", duration: "até 60 min", note: "Montagem no local" },
  { key: k("montagem-moveis", "beliche"), category: "montagem-moveis", item: "Beliche / cama infantil", price: "R$ 179,99", duration: "1h a 2h", note: "Com verificação de segurança" },
  { key: k("montagem-moveis", "rack"), category: "montagem-moveis", item: "Rack ou estante para sala", price: "R$ 149,99", duration: "1h a 1h30" },
  { key: k("montagem-moveis", "painel-tv"), category: "montagem-moveis", item: "Painel de TV com fixação", price: "R$ 199,99", duration: "até 60 min", note: "Inclui suporte e nivelamento" },
  { key: k("montagem-moveis", "escrivaninha"), category: "montagem-moveis", item: "Escrivaninha / mesa de escritório", price: "R$ 129,99", duration: "até 60 min" },
  { key: k("montagem-moveis", "comoda"), category: "montagem-moveis", item: "Cômoda / criado-mudo", price: "R$ 99,99", duration: "até 30 min", note: "Montagem básica" },
  { key: k("montagem-moveis", "berco"), category: "montagem-moveis", item: "Berço / trocador", price: "R$ 149,99", duration: "1h a 1h30", note: "Checagem de encaixes e travas" },
  { key: k("montagem-moveis", "desmontagem"), category: "montagem-moveis", item: "Desmontagem para mudança (por peça)", price: "R$ 99,99", duration: "até 30 min", note: "Etiquetagem incluída" },
  { key: k("montagem-moveis", "planejados-m2"), category: "montagem-moveis", item: "Móveis planejados por m²", price: "R$ 89,99/m²", duration: "sob projeto", note: "Cozinha, dormitório, home office" },

  // ---------------- ELÉTRICA ----------------
  { key: k("eletrica", "diagnostico"), category: "eletrica", item: "Visita técnica / diagnóstico", price: "R$ 99,99", duration: "até 30 min" },
  { key: k("eletrica", "tomada"), category: "eletrica", item: "Instalação de tomada / interruptor", price: "R$ 99,99", duration: "até 30 min", note: "Por ponto, material sob orçamento" },
  { key: k("eletrica", "disjuntor"), category: "eletrica", item: "Troca de disjuntor / DR", price: "R$ 149,99", duration: "até 45 min" },
  { key: k("eletrica", "chuveiro"), category: "eletrica", item: "Instalação de chuveiro elétrico", price: "R$ 149,99", duration: "45 min a 1h", note: "Inclui verificação de fiação" },
  { key: k("eletrica", "luminaria"), category: "eletrica", item: "Instalação de luminária / lustre", price: "R$ 129,99", duration: "até 45 min", note: "Por ponto, altura padrão" },
  { key: k("eletrica", "ventilador"), category: "eletrica", item: "Instalação de ventilador de teto", price: "R$ 179,99", duration: "1h a 1h30" },
  { key: k("eletrica", "quadro"), category: "eletrica", item: "Quadro de distribuição residencial", price: "R$ 499,99", duration: "3h a 5h", note: "Até 12 disjuntores" },
  { key: k("eletrica", "fiacao-m"), category: "eletrica", item: "Fiação nova por metro (embutida)", price: "R$ 39,99/m", duration: "sob projeto", note: "Excluindo material" },
  { key: k("eletrica", "aterramento"), category: "eletrica", item: "Aterramento residencial", price: "R$ 399,99", duration: "2h a 4h" },
  { key: k("eletrica", "laudo"), category: "eletrica", item: "Laudo elétrico NBR 5410 / NR-10", price: "R$ 599,99", duration: "1 a 3 dias úteis", note: "Emissão de ART sob orçamento" },
  { key: k("eletrica", "emergencia"), category: "eletrica", item: "Atendimento emergencial (queda, curto)", price: "R$ 199,99", duration: "em até 90 min", note: "Conforme agenda" },
];

export function itemsByCategory(category: PriceCategory): CatalogPriceItem[] {
  return SERVICE_PRICE_CATALOG.filter((i) => i.category === category);
}

/** Aplica overrides (key → parcial) sobre a lista canônica. */
export function applyPriceOverrides(
  items: CatalogPriceItem[],
  overrides: Record<string, Partial<CatalogPriceItem>> | null | undefined,
): CatalogPriceItem[] {
  if (!overrides) return items;
  return items.map((it) => (overrides[it.key] ? { ...it, ...overrides[it.key] } : it));
}