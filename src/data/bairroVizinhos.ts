/**
 * Vizinhança geográfica de bairros (SEO local).
 *
 * O dataset BAIRRO_SERVICOS só guarda coordenadas da cidade, não do bairro.
 * Para gerar links internos entre bairros REALMENTE próximos (e não apenas
 * "outros bairros da mesma cidade"), mapeamos cada slug para a sua regional /
 * setor. Bairros da mesma regional são tratados como vizinhos.
 *
 * Fallback: quando o bairro não está mapeado, usamos a própria cidade como
 * agrupamento (comportamento anterior), então nada quebra.
 */
import { BAIRRO_SERVICOS, type BairroServicoEntry } from "@/data/bairroServicos";

export type RegiaoKey =
  | "curitiba-centro"
  | "curitiba-norte"
  | "curitiba-leste"
  | "curitiba-sul"
  | "curitiba-oeste"
  | "sjp-central"
  | "sjp-expansao"
  | "pinhais"
  | "colombo"
  | "araucaria"
  | "campo-largo";

export const REGIAO_LABEL: Record<RegiaoKey, string> = {
  "curitiba-centro": "região central de Curitiba",
  "curitiba-norte": "região norte de Curitiba",
  "curitiba-leste": "região leste de Curitiba",
  "curitiba-sul": "região sul de Curitiba",
  "curitiba-oeste": "região oeste de Curitiba",
  "sjp-central": "região central de São José dos Pinhais",
  "sjp-expansao": "região de expansão de São José dos Pinhais",
  pinhais: "Pinhais",
  colombo: "Colombo",
  araucaria: "Araucária",
  "campo-largo": "Campo Largo",
};

const grupo = (regiao: RegiaoKey, slugs: string[]): [string, RegiaoKey][] =>
  slugs.map((s) => [s, regiao]);

export const BAIRRO_REGIAO: Record<string, RegiaoKey> = Object.fromEntries([
  ...grupo("curitiba-centro", [
    "centro", "centro-civico", "alto-da-gloria", "alto-da-xv", "sao-francisco",
    "merces", "reboucas", "prado-velho", "batel", "bigorrilho", "mossungue",
    "agua-verde", "vila-izabel", "cristo-rei", "juveve", "hugo-lange",
    "jardim-social", "cabral",
  ]),
  ...grupo("curitiba-norte", [
    "santa-candida", "boa-vista", "bacacheri", "bairro-alto", "tingui",
    "abranches", "atuba", "barreirinha", "cachoeira", "pilarzinho",
    "sao-lourenco", "taruma", "vista-alegre", "lamenha-pequena", "lamenha-grande",
  ]),
  ...grupo("curitiba-leste", [
    "cajuru", "capao-da-imbuia", "guabirotuba", "jardim-botanico",
    "jardim-das-americas", "uberaba",
  ]),
  ...grupo("curitiba-sul", [
    "boqueirao", "alto-boqueirao", "xaxim", "hauer", "pinheirinho", "capao-raso",
    "sitio-cercado", "tatuquara", "umbara", "ganchinho", "fanny", "novo-mundo",
    "portao", "guaira", "lindoia", "santa-quiteria", "parolin",
    "campo-de-santana", "caximba", "campo-largo-da-roseira", "riacho-doce",
  ]),
  ...grupo("curitiba-oeste", [
    "santa-felicidade", "campo-comprido", "cidade-industrial", "orleans",
    "santo-inacio", "sao-joao", "sao-miguel", "butiatuvinha", "riviera",
    "augusta", "caiua", "sao-braz", "pompeia", "campina-do-siqueirao",
  ]),
  ...grupo("sjp-central", [
    "centro-sjp", "afonso-pena-sjp", "aviacao-sjp", "aristocrata-sjp",
    "bom-jesus-sjp", "boqueirao-sjp", "cidade-jardim-sjp", "costeira-sjp",
    "cristal-sjp", "cruzeiro-sjp", "del-rey-sjp", "dom-rodrigo-sjp",
    "guatupe-sjp", "independencia-sjp", "ipe-sjp", "jardim-italia-sjp",
    "ouro-fino-sjp", "pedro-moro-sjp", "san-pietro-sjp", "sao-cristovao-sjp",
    "sao-marcos-sjp", "sao-pedro-sjp",
  ]),
  ...grupo("sjp-expansao", [
    "aguas-belas-sjp", "borda-do-campo-sjp", "braga-sjp",
    "campo-largo-da-roseira-sjp", "colonia-rio-grande-sjp", "miringuava-sjp",
    "quissisana-sjp", "riacho-doce-sjp", "rio-pequeno-sjp", "sitio-cercado-sjp",
    "zacarias-sjp",
  ]),
] as [string, RegiaoKey][]);

/** Regional do bairro; `null` quando não mapeado. */
export const getRegiao = (bairroSlug: string): RegiaoKey | null =>
  BAIRRO_REGIAO[bairroSlug] ?? null;

/**
 * Bairros vizinhos (mesma regional) com o mesmo serviço.
 * Completa com bairros da mesma cidade quando a regional tem poucos itens.
 */
export function getBairrosVizinhos(
  servicoKey: BairroServicoEntry["servicoKey"],
  bairroSlug: string,
  citySlug: string,
  limit = 8,
): BairroServicoEntry[] {
  const regiao = getRegiao(bairroSlug);
  const mesmoServico = BAIRRO_SERVICOS.filter(
    (e) => e.servicoKey === servicoKey && e.bairroSlug !== bairroSlug,
  );

  const vizinhos = regiao
    ? mesmoServico.filter((e) => getRegiao(e.bairroSlug) === regiao)
    : [];

  if (vizinhos.length >= limit) return vizinhos.slice(0, limit);

  const jaIncluido = new Set(vizinhos.map((e) => e.bairroSlug));
  const complemento = mesmoServico.filter(
    (e) => e.citySlug === citySlug && !jaIncluido.has(e.bairroSlug),
  );

  return [...vizinhos, ...complemento].slice(0, limit);
}
