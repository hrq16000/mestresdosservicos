/**
 * Fonte única de conteúdo para as páginas de TV Smart / Troca de Tela / Wi-Fi
 * nas cidades da RMC (Curitiba já tem páginas dedicadas em src/pages/servicos).
 * Alimenta rotas dinâmicas /conserto-tv-smart-:cidade, /troca-tela-tv-:cidade,
 * /configuracao-wifi-:cidade e /conserto-tv-smart-:bairro-:cidade.
 */

export type CidadeTV = {
  slug: string;
  name: string;
  state: string;
  regionDescription: string;
  topNeighborhoods: string[];
};

export const CIDADES_TV: CidadeTV[] = [
  {
    slug: "curitiba",
    name: "Curitiba",
    state: "PR",
    regionDescription: "Curitiba e Região Metropolitana",
    topNeighborhoods: [
      "Batel",
      "Água Verde",
      "Centro",
      "Cabral",
      "Bigorrilho",
      "Portão",
      "Boqueirão",
      "Cristo Rei",
      "Champagnat",
      "Ecoville",
      "Santa Felicidade",
      "Cajuru",
    ],
  },
  {
    slug: "sao-jose-dos-pinhais",
    name: "São José dos Pinhais",
    state: "PR",
    regionDescription: "São José dos Pinhais e entorno do Aeroporto Afonso Pena",
    topNeighborhoods: ["Centro", "Afonso Pena", "Cidade Jardim", "Braga", "São Pedro"],
  },
  {
    slug: "pinhais",
    name: "Pinhais",
    state: "PR",
    regionDescription: "Pinhais e divisa leste de Curitiba",
    topNeighborhoods: ["Centro", "Weissópolis", "Alto Tarumã", "Alphaville", "Vargem Grande"],
  },
  {
    slug: "colombo",
    name: "Colombo",
    state: "PR",
    regionDescription: "Colombo e Região Metropolitana Norte",
    topNeighborhoods: ["Centro", "Maracanã", "Guaraituba", "Osasco", "São Gabriel"],
  },
];

export function findCidade(slug?: string): CidadeTV | undefined {
  if (!slug) return undefined;
  return CIDADES_TV.find((c) => c.slug === slug.toLowerCase());
}

/** Bairros de Curitiba habilitados para páginas dedicadas de Conserto de TV Smart. */
export const TV_SMART_BAIRROS_CURITIBA = [
  "batel",
  "agua-verde",
  "centro",
  "cabral",
  "bigorrilho",
  "portao",
  "boqueirao",
  "cristo-rei",
  "champagnat",
  "ecoville",
  "santa-felicidade",
  "cajuru",
  "hauer",
  "novo-mundo",
  "juvevê",
];

export function bairroLabel(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Cidades RMC → bairros TV Smart. */
export const TV_SMART_BAIRROS_POR_CIDADE: Record<string, string[]> = {
  curitiba: TV_SMART_BAIRROS_CURITIBA,
  "sao-jose-dos-pinhais": ["centro", "afonso-pena", "cidade-jardim", "braga", "sao-pedro"],
  pinhais: ["centro", "weissopolis", "alto-taruma", "alphaville", "vargem-grande"],
  colombo: ["centro", "maracana", "guaraituba", "osasco", "sao-gabriel"],
};