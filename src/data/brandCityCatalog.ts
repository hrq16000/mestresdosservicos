import type { NicheKey } from "./brandsByNiche";

export interface BrandCityEntry {
  slug: string;          // ex: "intelbras-curitiba"
  brand: string;         // "Intelbras"
  city: string;          // "Curitiba"
  citySlug: string;      // "curitiba"
  niche: NicheKey;
  niceNiche: string;     // exibição
  services: string[];
  faqs: { q: string; a: string }[];
}

const CITIES: { city: string; citySlug: string }[] = [
  { city: "Curitiba", citySlug: "curitiba" },
  { city: "Pinhais", citySlug: "pinhais" },
  { city: "São José dos Pinhais", citySlug: "sao-jose-dos-pinhais" },
  { city: "Colombo", citySlug: "colombo" },
  { city: "Piraquara", citySlug: "piraquara" },
  { city: "Araucária", citySlug: "araucaria" },
  { city: "Campo Largo", citySlug: "campo-largo" },
];

interface BrandSpec {
  brand: string;
  niche: NicheKey;
  niceNiche: string;
  services: string[];
}

const BRANDS: BrandSpec[] = [
  { brand: "Samsung", niche: "eletronicos", niceNiche: "Eletrônicos",
    services: ["Conserto de TV Samsung", "Troca de tela e backlight", "Reparo de placas", "Configuração Smart TV"] },
  { brand: "LG", niche: "eletronicos", niceNiche: "Eletrônicos",
    services: ["Conserto TV LG / OLED", "Troca de display", "Reparo de fonte", "Atualização firmware"] },
  { brand: "Brastemp", niche: "eletronicos", niceNiche: "Linha branca",
    services: ["Conserto geladeira Brastemp", "Conserto máquina de lavar", "Troca de placa eletrônica"] },
  { brand: "Consul", niche: "eletronicos", niceNiche: "Linha branca",
    services: ["Conserto geladeira Consul", "Conserto lava-louças", "Diagnóstico técnico"] },
  { brand: "Apple", niche: "informatica", niceNiche: "Informática Apple",
    services: ["Reparo MacBook", "Troca de tela iMac", "Recuperação de dados", "Upgrade SSD/RAM"] },
  { brand: "Dell", niche: "informatica", niceNiche: "Informática",
    services: ["Manutenção notebook Dell", "Troca de tela e teclado", "Upgrade SSD", "Limpeza interna"] },
  { brand: "Intelbras", niche: "cftv", niceNiche: "CFTV e Segurança",
    services: ["Instalação de câmeras Intelbras", "Configuração DVR/NVR", "Acesso remoto Intelbras Mibo", "Manutenção CFTV"] },
  { brand: "Hikvision", niche: "cftv", niceNiche: "CFTV",
    services: ["Instalação Hikvision", "Configuração Hik-Connect", "Reparo de NVR", "Cabeamento estruturado"] },
  { brand: "TP-Link", niche: "informatica", niceNiche: "Redes Wi-Fi",
    services: ["Instalação Deco Mesh", "Configuração roteador", "Repetidores e access points", "Diagnóstico de rede"] },
  { brand: "Bosch", niche: "hidraulica", niceNiche: "Aquecimento Bosch",
    services: ["Instalação aquecedor Bosch", "Manutenção preventiva", "Troca de queimador", "Reparo de display"] },
  { brand: "Suvinil", niche: "pintura", niceNiche: "Pintura Suvinil",
    services: ["Pintura residencial Suvinil", "Texturas e efeitos", "Reparos em parede", "Pintura predial"] },
  { brand: "Makita", niche: "marido-aluguel", niceNiche: "Reparos com ferramentas Makita",
    services: ["Pequenos reparos", "Furação e fixação", "Montagem de móveis", "Manutenção predial"] },
];

const buildFaqs = (brand: string, city: string, niceNiche: string) => [
  {
    q: `Vocês atendem ${brand} em ${city}?`,
    a: `Sim. Temos técnicos especializados em ${brand} atendendo em ${city} e região metropolitana, normalmente no mesmo dia útil.`,
  },
  {
    q: `Quanto custa um conserto ${brand} em ${city}?`,
    a: `O atendimento começa em R$ 99,99 (visita + até 30 minutos de mão de obra). Peças e tempo extra são orçados antes da execução, conforme CDC.`,
  },
  {
    q: `Atendem emergência ${brand} em ${city}?`,
    a: `Sim, mediante disponibilidade. Para urgências em ${niceNiche.toLowerCase()}, chame no WhatsApp para confirmarmos prazo de chegada.`,
  },
  {
    q: `Há garantia para o serviço ${brand}?`,
    a: `Toda a mão de obra possui garantia conforme o Código de Defesa do Consumidor. Peças seguem garantia do fabricante ${brand}.`,
  },
];

export const BRAND_CITY_CATALOG: BrandCityEntry[] = BRANDS.flatMap((b) =>
  CITIES.map<BrandCityEntry>((c) => ({
    slug: `${b.brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${c.citySlug}`,
    brand: b.brand,
    city: c.city,
    citySlug: c.citySlug,
    niche: b.niche,
    niceNiche: b.niceNiche,
    services: b.services,
    faqs: buildFaqs(b.brand, c.city, b.niceNiche),
  }))
);

export const findBrandCity = (slug: string) =>
  BRAND_CITY_CATALOG.find((e) => e.slug === slug);
