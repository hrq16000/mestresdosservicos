/**
 * Mapeamento de marcas reais atendidas por nicho.
 * Usado para gerar Brand schema e makesOffer focados em cada categoria,
 * evitando excesso de entidades genéricas no JSON-LD.
 */
export type NicheKey =
  | "eletrica"
  | "hidraulica"
  | "pintura"
  | "cftv"
  | "seguranca"
  | "interfonia"
  | "alarmes"
  | "marido-aluguel"
  | "informatica"
  | "eletronicos"
  | "climatizacao";

export const BRANDS_BY_NICHE: Record<NicheKey, string[]> = {
  eletrica: ["Schneider", "Siemens", "WEG", "Steck", "Pial Legrand", "Tramontina", "Lorenzetti"],
  hidraulica: ["Deca", "Docol", "Roca", "Lorenzetti", "Bosch", "Rinnai", "Tigre", "Amanco"],
  pintura: ["Suvinil", "Coral", "Sherwin-Williams", "Eucatex", "Lukscolor", "Hydronorth"],
  cftv: ["Intelbras", "Hikvision", "Dahua", "Giga Security", "Vivotek", "TP-Link"],
  seguranca: ["Intelbras", "JFL", "ECP", "Genno", "Compatec", "Positivo Casa Inteligente"],
  interfonia: ["Intelbras", "HDL", "Amelco", "Lider", "Khronos", "Citrox"],
  alarmes: ["Intelbras", "JFL", "ECP", "Genno", "PPA", "Garnet"],
  "marido-aluguel": ["Tramontina", "Vonder", "Bosch", "Makita", "DeWalt", "Black+Decker"],
  informatica: ["Dell", "Lenovo", "HP", "Acer", "Apple", "Asus", "Kingston", "Crucial", "TP-Link", "Samsung"],
  eletronicos: ["Samsung", "LG", "Sony", "Philips", "TCL", "AOC", "Hisense", "Panasonic", "Apple"],
  climatizacao: ["Springer", "Carrier", "Fujitsu", "Daikin", "Gree", "Elgin", "Midea", "Samsung", "LG"],
};

export const ALL_BRANDS = Array.from(
  new Set(Object.values(BRANDS_BY_NICHE).flat())
).sort();

export const getBrandsForNiches = (niches: NicheKey[]): string[] => {
  const set = new Set<string>();
  niches.forEach((n) => BRANDS_BY_NICHE[n]?.forEach((b) => set.add(b)));
  return Array.from(set);
};
