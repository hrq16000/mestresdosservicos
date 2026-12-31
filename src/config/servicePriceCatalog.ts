import { KITCHEN_PRICING } from "@/lib/kitchenQuote";
import { INFORMATICA_PRICING, INFORMATICA_LOOSE_COPY, INFORMATICA_PACKAGE_COPY } from "@/config/informaticaPricing";
import { INSTALLATION_PRICING, estimateInstallation, formatInstallationCents } from "../lib/installationQuote.ts";

/** Total do motor para N minutos (1º bloco = mínimo R$ 99,99; adicionais R$ 100). */
const timeTotal = (minutes: number): string => {
  const e = estimateInstallation({ mode: "time", minutes });
  return e.status === "estimate" ? formatInstallationCents(e.cents).replace(/\u00a0/g, " ") : "";
};
// Catálogo canônico de preços e durações por serviço.
// Fonte única de verdade — as enrichments (`servicoEnrichment.ts`) e o
// painel admin `/admin/precos` consomem esses valores. Overrides gravados
// em `service_price_overrides` (Supabase) sobrescrevem em runtime via
// `usePriceOverrides`, exceto tarifas de fixação geridas pelo motor único.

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

export type PriceCategory =
  | "montagem-moveis"
  | "eletrica"
  | "hidraulica"
  | "assistencia-tecnica"
  | "pintura"
  | "interfone-cftv"
  | "redes-cabeamento"
  | "ar-condicionado"
  | "informatica"
  | "marido-de-aluguel";

export const PRICE_CATEGORY_LABEL: Record<PriceCategory, string> = {
  "montagem-moveis": "Montagem de Móveis",
  "eletrica": "Eletricista",
  "hidraulica": "Hidráulica / Encanador",
  "assistencia-tecnica": "Assistência Técnica",
  "pintura": "Pintura",
  "interfone-cftv": "Interfone / CFTV",
  "redes-cabeamento": "Redes, Wi-Fi e Passagem de Cabos",
  "ar-condicionado": "Ar-condicionado",
  "informatica": "Informática",
  "marido-de-aluguel": "Marido de Aluguel",
};

/**
 * Todos os valores do catálogo são VALORES INICIAIS ("a partir de").
 * O valor final varia conforme complexidade do serviço, deslocamento
 * e materiais — texto padronizado em `PRICE_DISCLAIMER`.
 */
export const PRICE_DISCLAIMER =
  "Valor inicial. O valor final varia conforme a complexidade do serviço, o deslocamento e os materiais utilizados — confirmado por escrito no WhatsApp antes de iniciar.";

/** Versão curta para cards, CTAs e microcopy. */
export const PRICE_DISCLAIMER_SHORT =
  "Valor inicial — varia conforme complexidade, deslocamento e materiais.";

/** Prefixa um preço com o rótulo de valor inicial ("A partir de R$ ..."). */
export function startingAt(price: string): string {
  return /a partir de/i.test(price) ? price : `A partir de ${price}`;
}

// Helper para gerar chave slug a partir do nome do item.
const k = (category: PriceCategory, slug: string) => `${category}.${slug}`;

export const SERVICE_PRICE_CATALOG: CatalogPriceItem[] = [
  // ---------------- MONTAGEM DE MÓVEIS ----------------
  // Guarda-roupas e armários — regras do proprietário em 31/12/2026.
  { key: k("montagem-moveis", "guarda-roupa-2-portas"), category: "montagem-moveis", item: "Guarda-roupa / armário — a cada 2 portas por vão", price: "R$ 200,00", duration: "sob escopo", note: "Porta de correr: R$ 200,00 por porta. Portas de espelho não entram na conta — caso à parte." },
  { key: k("montagem-moveis", "porta-correr"), category: "montagem-moveis", item: "Armário — porta de correr (por porta)", price: "R$ 200,00", duration: "sob escopo", note: "Espelho não incluso — caso à parte." },
  { key: k("montagem-moveis", "gaveta-sem-corredica"), category: "montagem-moveis", item: "Gaveta de só colocar (sem corrediça)", price: "R$ 50,00/unidade", duration: "pontual", note: "Adicional por gaveta; não é serviço isolado." },
  { key: k("montagem-moveis", "gaveta-com-corredica"), category: "montagem-moveis", item: "Gaveta com corrediça telescópica (por gaveta)", price: "R$ 100,00/unidade", duration: "pontual", note: "Adicional por gaveta." },
  { key: k("montagem-moveis", "gaveta-trilho"), category: "montagem-moveis", item: "Gaveta com corrediça de trilho", price: `${formatInstallationCents(KITCHEN_PRICING.simpleDrawerCents).replace(/\u00a0/g, " ")}/unidade`, duration: "pontual", note: "Adicional por gaveta." },
  // Módulos de cozinha — regras do proprietário em 31/12/2026.
  { key: k("montagem-moveis", "cozinha-modulo-individual"), category: "montagem-moveis", item: "Cozinha modulada — 1º e 2º módulos térreos", price: formatInstallationCents(KITCHEN_PRICING.firstGroundCents).replace(/\u00a0/g, " "), duration: "sob escopo", note: "Até 2 portas por módulo. 1 = 250; 2 = 500. Planejada: orçamento por projeto." },
  { key: k("montagem-moveis", "cozinha-modulo-terreo"), category: "montagem-moveis", item: "Cozinha modulada — do 3º módulo térreo em diante", price: formatInstallationCents(KITCHEN_PRICING.laterGroundCents).replace(/\u00a0/g, " "), duration: "sob escopo", note: "Primeiro e segundo continuam R$ 250 cada; terceiro em diante R$ 200 cada. Até 2 portas por módulo. 3 = 700; 4 = 900; 5 = 1.100." },
  { key: k("montagem-moveis", "cozinha-aereo-2-portas"), category: "montagem-moveis", item: "Módulo suspenso / aéreo — a cada 2 portas", price: formatInstallationCents(KITCHEN_PRICING.aerialPairCents).replace(/\u00a0/g, " "), duration: "sob escopo", note: "Mínimo por par de portas." },
  { key: k("montagem-moveis", "cozinha-gaveta-nicho"), category: "montagem-moveis", item: "Espaço de gaveta ou nicho de cozinha (por vão)", price: `${formatInstallationCents(KITCHEN_PRICING.gapCents).replace(/\u00a0/g, " ")}/unidade`, duration: "pontual", note: "Adicional pelo vão; gavetas por tipo de corrediça são calculadas separadamente." },
  { key: k("montagem-moveis", "cama-box"), category: "montagem-moveis", item: "Cama box / cama de casal", price: "R$ 129,99", duration: "até 60 min", note: "Montagem no local" },
  { key: k("montagem-moveis", "beliche"), category: "montagem-moveis", item: "Beliche / cama infantil", price: "R$ 179,99", duration: "1h a 2h", note: "Com verificação de segurança" },
  { key: k("montagem-moveis", "rack"), category: "montagem-moveis", item: "Rack ou estante para sala", price: "R$ 149,99", duration: "1h a 1h30" },
  { key: k("montagem-moveis", "painel-tv"), category: "montagem-moveis", item: "Painel de TV com fixação", price: "R$ 199,99", duration: "até 60 min", note: "Inclui suporte e nivelamento" },
  { key: k("montagem-moveis", "escrivaninha"), category: "montagem-moveis", item: "Escrivaninha / mesa de escritório", price: "R$ 129,99", duration: "até 60 min" },
  { key: k("montagem-moveis", "comoda"), category: "montagem-moveis", item: "Cômoda / criado-mudo", price: "R$ 99,99", duration: "até 20 min", note: "Montagem básica" },
  { key: k("montagem-moveis", "berco"), category: "montagem-moveis", item: "Berço / trocador", price: "R$ 149,99", duration: "1h a 1h30", note: "Checagem de encaixes e travas" },
  { key: k("montagem-moveis", "desmontagem"), category: "montagem-moveis", item: "Desmontagem para mudança (por peça)", price: "R$ 99,99", duration: "até 20 min", note: "Etiquetagem incluída" },
  { key: k("montagem-moveis", "planejados-m2"), category: "montagem-moveis", item: "Móveis planejados por m²", price: "R$ 89,99/m²", duration: "sob projeto", note: "Cozinha, dormitório, home office" },

  // ---------------- ELÉTRICA ----------------
  { key: k("eletrica", "diagnostico"), category: "eletrica", item: "Visita técnica / demais serviços elétricos (mínimo)", price: "R$ 300,00", duration: "sob escopo", note: "Piso fora de emergência quando não é chuveiro, tomada, interruptor ou lâmpada" },
  { key: k("eletrica", "tomada"), category: "eletrica", item: "Troca de tomada / interruptor", price: "R$ 149,99", duration: "até 20 min", note: "Por ponto, material com valor a confirmar. Tomada de 20 A exige fiação de no mínimo 4 mm² (6 mm² ideal)" },
  { key: k("eletrica", "disjuntor"), category: "eletrica", item: "Troca de disjuntor / DR", price: "R$ 300,00", duration: "até 45 min", note: "Mínimo; inclui identificação e testes" },
  { key: k("eletrica", "chuveiro"), category: "eletrica", item: "Troca de chuveiro elétrico", price: "R$ 149,99", duration: "45 min a 1h", note: "Por ponto. Inclui verificação de fiação" },
  { key: k("eletrica", "luminaria"), category: "eletrica", item: "Troca de lâmpada / luminária", price: "R$ 149,99", duration: "até 45 min", note: "Por ponto, altura padrão" },
  { key: k("eletrica", "ventilador"), category: "eletrica", item: "Instalação de ventilador de teto", price: "R$ 300,00", duration: "1h a 1h30", note: "Mínimo" },
  { key: k("eletrica", "quadro"), category: "eletrica", item: "Quadro de distribuição residencial", price: "R$ 499,99", duration: "3h a 5h", note: "Até 12 disjuntores" },
  { key: k("eletrica", "fiacao-m"), category: "eletrica", item: "Fiação nova por metro (embutida)", price: "R$ 39,99/m", duration: "sob projeto", note: "Excluindo material" },
  { key: k("eletrica", "aterramento"), category: "eletrica", item: "Aterramento residencial", price: "R$ 399,99", duration: "2h a 4h" },
  { key: k("eletrica", "laudo"), category: "eletrica", item: "Laudo elétrico NBR 5410 / NR-10", price: "R$ 599,99", duration: "1 a 3 dias úteis", note: "Emissão de ART com valor a confirmar" },
  { key: k("eletrica", "emergencia"), category: "eletrica", item: "Atendimento emergencial (queda, curto)", price: "R$ 500,00", duration: "conforme agenda", note: "Mínimo. Sem emergência em Colombo e Piraquara; fora do horário só com insumos" },

  // ---------------- HIDRÁULICA ----------------
  { key: k("hidraulica", "diagnostico"), category: "hidraulica", item: "Visita técnica / diagnóstico hidráulico", price: "R$ 99,99", duration: "até 20 min" },
  { key: k("hidraulica", "desentupimento-pia"), category: "hidraulica", item: "Desentupimento de pia ou tanque", price: "R$ 149,99", duration: "até 60 min", note: "Sem quebra-quebra" },
  { key: k("hidraulica", "desentupimento-vaso"), category: "hidraulica", item: "Desentupimento de vaso sanitário", price: "R$ 199,99", duration: "45 min a 1h30" },
  { key: k("hidraulica", "torneira"), category: "hidraulica", item: "Troca de torneira / registro", price: "R$ 99,99", duration: "até 20 min", note: "Material à parte" },
  { key: k("hidraulica", "sifao"), category: "hidraulica", item: "Troca de sifão / engate flexível", price: "R$ 99,99", duration: "até 20 min" },
  { key: k("hidraulica", "caixa-acoplada"), category: "hidraulica", item: "Reparo de caixa acoplada", price: "R$ 149,99", duration: "45 min a 1h" },
  { key: k("hidraulica", "vaso-instalacao"), category: "hidraulica", item: "Instalação de vaso sanitário", price: "R$ 249,99", duration: "1h30 a 2h30" },
  { key: k("hidraulica", "chuveiro-ducha"), category: "hidraulica", item: "Instalação de ducha / chuveiro (hidráulico)", price: "R$ 149,99", duration: "até 60 min" },
  { key: k("hidraulica", "caca-vazamento"), category: "hidraulica", item: "Caça-vazamento (sem quebra)", price: "R$ 349,99", duration: "1h a 3h", note: "Geofone/câmera conforme o caso" },
  { key: k("hidraulica", "reparo-vazamento"), category: "hidraulica", item: "Reparo de vazamento em tubulação", price: "R$ 299,99", duration: "1h a 4h", note: "Alvenaria e acabamento à parte" },
  { key: k("hidraulica", "caixa-dagua"), category: "hidraulica", item: "Limpeza de caixa d'água (até 1000L)", price: "R$ 299,99", duration: "1h30 a 2h30", note: "Com laudo de limpeza" },
  { key: k("hidraulica", "emergencia"), category: "hidraulica", item: "Emergência hidráulica (vazamento ativo)", price: "R$ 249,99", duration: "em até 2h", note: "Janela 2h conforme agenda" },

  // ---------------- ASSISTÊNCIA TÉCNICA ----------------
  { key: k("assistencia-tecnica", "diagnostico"), category: "assistencia-tecnica", item: "Diagnóstico em domicílio", price: "R$ 99,99", duration: "até 20 min", note: "Abatido no conserto aprovado" },
  { key: k("assistencia-tecnica", "tv-placa"), category: "assistencia-tecnica", item: "Reparo de placa de TV (fonte/main)", price: "R$ 299,99", duration: "2 a 5 dias úteis", note: "Peças à parte" },
  { key: k("assistencia-tecnica", "tv-backlight"), category: "assistencia-tecnica", item: "Troca de backlight de TV LED", price: "R$ 399,99", duration: "1 a 3 dias úteis" },
  { key: k("assistencia-tecnica", "tv-tela"), category: "assistencia-tecnica", item: "Troca de tela / display", price: "R$ 899,99", duration: "3 a 7 dias úteis", note: "Sob disponibilidade da peça" },
  { key: k("assistencia-tecnica", "suporte-tv"), category: "assistencia-tecnica", item: "Instalação do suporte de TV na parede", price: "R$ 149,99", duration: "até 60 min", note: "Colocar a TV no suporte é item separado e opcional: piso R$ 100; até 43 pol. = 10% do valor da TV; acima de 43 pol. = 30%" },
  { key: k("assistencia-tecnica", "eletrodomestico"), category: "assistencia-tecnica", item: "Reparo de eletrodoméstico (máquina, geladeira)", price: "R$ 249,99", duration: "1h a 3h", note: "Peças à parte" },
  { key: k("assistencia-tecnica", "microondas"), category: "assistencia-tecnica", item: "Reparo de micro-ondas / forno elétrico", price: "R$ 199,99", duration: "1 a 3 dias úteis" },

  // ---------------- PINTURA ----------------
  { key: k("pintura", "parede-m2"), category: "pintura", item: "Pintura de parede interna (por m²)", price: "R$ 19,99/m²", duration: "sob medição", note: "Duas demãos, material à parte" },
  { key: k("pintura", "teto-m2"), category: "pintura", item: "Pintura de teto (por m²)", price: "R$ 24,99/m²", duration: "sob medição" },
  { key: k("pintura", "externa-m2"), category: "pintura", item: "Pintura externa / fachada (por m²)", price: "R$ 29,99/m²", duration: "sob medição", note: "Andaime conforme necessidade" },
  { key: k("pintura", "textura-m2"), category: "pintura", item: "Textura / grafiato (por m²)", price: "R$ 39,99/m²", duration: "sob medição" },
  { key: k("pintura", "massa-m2"), category: "pintura", item: "Massa corrida / emassamento (por m²)", price: "R$ 24,99/m²", duration: "sob medição" },
  { key: k("pintura", "retoque"), category: "pintura", item: "Retoque rápido / pequeno reparo", price: "R$ 99,99", duration: "até 20 min", note: "Atendimento mínimo" },
  { key: k("pintura", "porta"), category: "pintura", item: "Pintura de porta ou batente (unidade)", price: "R$ 149,99", duration: "1h a 2h" },
  { key: k("pintura", "grade"), category: "pintura", item: "Pintura de grade / portão metálico", price: "R$ 199,99", duration: "2h a 4h", note: "Inclui lixamento básico" },

  // ---------------- INTERFONE / CFTV ----------------
  { key: k("interfone-cftv", "interfone-troca"), category: "interfone-cftv", item: "Troca de interfone (unidade interna)", price: "R$ 149,99", duration: "até 60 min" },
  { key: k("interfone-cftv", "interfone-reparo"), category: "interfone-cftv", item: "Reparo de interfone (sem áudio/imagem)", price: "R$ 149,99", duration: "45 min a 2h" },
  { key: k("interfone-cftv", "videoporteiro"), category: "interfone-cftv", item: "Instalação de vídeo porteiro", price: "R$ 299,99", duration: "1h30 a 3h", note: "Equipamento à parte" },
  { key: k("interfone-cftv", "fechadura"), category: "interfone-cftv", item: "Instalação de fechadura eletrônica", price: "R$ 300,00", duration: "1h a 2h", note: "Somente mão de obra; equipamento à parte. Sem atendimento emergencial." },
  { key: k("interfone-cftv", "camera"), category: "interfone-cftv", item: "Instalação de câmera CFTV (por ponto)", price: "R$ 199,99", duration: "1h a 2h", note: "Cabo e conectores à parte" },
  { key: k("interfone-cftv", "dvr"), category: "interfone-cftv", item: "Instalação/configuração de DVR ou NVR", price: "R$ 299,99", duration: "1h30 a 3h", note: "Inclui acesso remoto" },
  { key: k("interfone-cftv", "manutencao-cftv"), category: "interfone-cftv", item: "Manutenção de sistema CFTV existente", price: "R$ 199,99", duration: "1h a 3h" },

  // ---------------- REDES / CABEAMENTO ----------------
  { key: k("redes-cabeamento", "cabo-ponto"), category: "redes-cabeamento", item: "Passagem de cabo de rede (por ponto)", price: "R$ 149,99", duration: "45 min a 2h", note: "Cabo à parte" },
  { key: k("redes-cabeamento", "cabo-metro"), category: "redes-cabeamento", item: "Passagem de cabos em infra existente (por metro)", price: "R$ 14,99/m", duration: "sob projeto" },
  { key: k("redes-cabeamento", "roteador"), category: "redes-cabeamento", item: "Instalação e configuração de roteador", price: "R$ 129,99", duration: "até 60 min" },
  { key: k("redes-cabeamento", "mesh"), category: "redes-cabeamento", item: "Configuração de rede mesh (até 3 pontos)", price: "R$ 249,99", duration: "1h30 a 3h" },
  { key: k("redes-cabeamento", "site-survey"), category: "redes-cabeamento", item: "Diagnóstico de Wi-Fi / site survey", price: "R$ 99,99", duration: "até 20 min", note: "Relatório de cobertura" },
  { key: k("redes-cabeamento", "rack"), category: "redes-cabeamento", item: "Organização de rack e patch panel", price: "R$ 399,99", duration: "3h a 6h" },
  { key: k("redes-cabeamento", "fibra"), category: "redes-cabeamento", item: "Lançamento de fibra interna / fusão", price: "R$ 499,99", duration: "sob projeto" },

  // ---------------- AR-CONDICIONADO ----------------
  { key: k("ar-condicionado", "limpeza-split"), category: "ar-condicionado", item: "Limpeza de split (até 12.000 BTUs)", price: "R$ 199,99", duration: "1h a 1h30" },
  { key: k("ar-condicionado", "higienizacao"), category: "ar-condicionado", item: "Higienização completa com bactericida", price: "R$ 249,99", duration: "1h30 a 2h" },
  { key: k("ar-condicionado", "instalacao-split"), category: "ar-condicionado", item: "Instalação de split (até 12.000 BTUs)", price: "R$ 599,99", duration: "3h a 5h", note: "Até 3m de tubulação" },
  { key: k("ar-condicionado", "recarga-gas"), category: "ar-condicionado", item: "Recarga de gás", price: "R$ 349,99", duration: "1h30 a 3h", note: "Após teste de estanqueidade" },
  { key: k("ar-condicionado", "desinstalacao"), category: "ar-condicionado", item: "Desinstalação com recolhimento de gás", price: "R$ 299,99", duration: "1h30 a 3h" },
  { key: k("ar-condicionado", "pmoc"), category: "ar-condicionado", item: "Manutenção preventiva PMOC (por equipamento)", price: "R$ 179,99", duration: "1h a 2h", note: "Contrato B2B" },

  // ---------------- INFORMÁTICA ----------------
  { key: k("informatica", "avulso"), category: "informatica", item: "Sessão avulsa por fração de 20 min", price: "R$ 99,99", duration: "até 2h", note: INFORMATICA_LOOSE_COPY },
  { key: k("informatica", "pacote-2h"), category: "informatica", item: "Pacote por objetivo previamente combinado", price: formatInstallationCents(INFORMATICA_PRICING.packageCents).replace(/\u00a0/g, " "), duration: "até 2h", note: INFORMATICA_PACKAGE_COPY },
  { key: k("informatica", "diagnostico"), category: "informatica", item: "Diagnóstico de notebook / desktop", price: "R$ 99,99", duration: "até 20 min" },
  { key: k("informatica", "formatacao"), category: "informatica", item: "Formatação com backup e drivers", price: "R$ 199,99", duration: "1 a 2 dias úteis" },
  { key: k("informatica", "limpeza"), category: "informatica", item: "Limpeza interna + pasta térmica", price: "R$ 149,99", duration: "1 a 2 dias úteis" },
  { key: k("informatica", "upgrade"), category: "informatica", item: "Upgrade de SSD / memória (mão de obra)", price: "R$ 129,99", duration: "até 60 min", note: "Peças à parte" },
  { key: k("informatica", "placa-notebook"), category: "informatica", item: "Reparo de placa-mãe de notebook", price: "R$ 399,99", duration: "3 a 7 dias úteis", note: "Após laudo de bancada" },
  { key: k("informatica", "gpu"), category: "informatica", item: "Reparo de placa de vídeo", price: "R$ 449,99", duration: "3 a 7 dias úteis" },
  { key: k("informatica", "recuperacao-dados"), category: "informatica", item: "Recuperação de dados (lógica)", price: "R$ 499,99", duration: "2 a 7 dias úteis", note: "Sem êxito, sem custo de recuperação" },

  // ---------------- MARIDO DE ALUGUEL ----------------
  { key: k("marido-de-aluguel", "servico-rapido"), category: "marido-de-aluguel", item: "Mão de obra por tempo (1º bloco, até 20 min)", price: timeTotal(INSTALLATION_PRICING.timeBlockMinutes), duration: "até 20 min", note: `Visita incluída. Cada bloco adicional de 20 min: ${formatInstallationCents(INSTALLATION_PRICING.timeBlockCents).replace(/\u00a0/g, " ")}; excedente de 1 a 10 min: ${formatInstallationCents(INSTALLATION_PRICING.halfBlockCents).replace(/\u00a0/g, " ")}. Modalidade alternativa ao preço por furo; valor confirmado antes da execução` },
  { key: k("marido-de-aluguel", "hora-tecnica"), category: "marido-de-aluguel", item: "Mão de obra por tempo (1h)", price: timeTotal(60), duration: "1h", note: "1º bloco + 2 blocos adicionais, visita incluída" },
  { key: k("marido-de-aluguel", "prateleira"), category: "marido-de-aluguel", item: "Fixação de prateleira / quadro / varão em alvenaria (por furo)", price: formatInstallationCents(INSTALLATION_PRICING.masonryHoleCents).replace(/\u00a0/g, " ") + "/furo", duration: "sob escopo", note: "Outras superfícies, materiais e acesso sob avaliação; não somar preço por tempo" },
  { key: k("marido-de-aluguel", "porta-ajuste"), category: "marido-de-aluguel", item: "Ajuste de porta, dobradiça ou fechadura", price: "R$ 129,99", duration: "até 60 min" },
  { key: k("marido-de-aluguel", "silicone"), category: "marido-de-aluguel", item: "Aplicação de silicone / rejunte pontual", price: "R$ 149,99", duration: "1h a 2h" },
  { key: k("marido-de-aluguel", "pia-bancada"), category: "marido-de-aluguel", item: "Instalação de pia, cuba ou bancada", price: "R$ 249,99", duration: "1h30 a 3h" },
  { key: k("marido-de-aluguel", "diaria"), category: "marido-de-aluguel", item: "Diária de serviços gerais (8h)", price: "R$ 699,99", duration: "8h", note: "Lista de tarefas combinada" },
];

/** Categorias com itens cadastrados, na ordem de exibição. */
export const PRICE_CATEGORIES = Object.keys(PRICE_CATEGORY_LABEL) as PriceCategory[];

export function itemsByCategory(category: PriceCategory): CatalogPriceItem[] {
  return SERVICE_PRICE_CATALOG.filter((i) => i.category === category);
}

/** Aplica overrides (key → parcial) sobre a lista canônica. */
export const isInstallationRate = (key: string): boolean => [
  "marido-de-aluguel.servico-rapido", "marido-de-aluguel.hora-tecnica", "marido-de-aluguel.prateleira",
].includes(key);

export function applyPriceOverrides(
  items: CatalogPriceItem[],
  overrides: Record<string, Partial<CatalogPriceItem>> | null | undefined,
): CatalogPriceItem[] {
  if (!overrides) return items;
  return items.map((it) => (!isInstallationRate(it.key) && overrides[it.key] ? { ...it, ...overrides[it.key] } : it));
}
