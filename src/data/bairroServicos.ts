// 12 bairros × 6 serviços = 72 páginas locais
// Geradas dinamicamente via Route + manifesto SSG

export interface BairroServicoEntry {
  servicoKey: "eletricista" | "encanador" | "pintor" | "marido" | "informatica" | "cftv";
  servicoNome: string;
  servicoLabel: string; // título/H1
  bairro: string;
  bairroSlug: string;
  cidade: string;
  citySlug: string;
  cityLat: number;
  cityLng: number;
  path: string;
}

export const SERVICOS_BAIRRO = [
  { key: "eletricista" as const, label: "Eletricista", longo: "Eletricista profissional" },
  { key: "encanador" as const, label: "Encanador", longo: "Encanador e hidráulica" },
  { key: "pintor" as const, label: "Pintor", longo: "Pintor residencial" },
  { key: "marido" as const, label: "Marido de Aluguel", longo: "Marido de aluguel" },
  { key: "informatica" as const, label: "Informática", longo: "Suporte técnico de informática" },
  { key: "cftv" as const, label: "CFTV", longo: "Instalação de câmeras CFTV" },
];

export const BAIRROS_TOP = [
  // Curitiba
  { bairro: "Centro", bairroSlug: "centro", cidade: "Curitiba", citySlug: "curitiba", cityLat: -25.4284, cityLng: -49.2733 },
  { bairro: "Batel", bairroSlug: "batel", cidade: "Curitiba", citySlug: "curitiba", cityLat: -25.4444, cityLng: -49.2856 },
  { bairro: "Água Verde", bairroSlug: "agua-verde", cidade: "Curitiba", citySlug: "curitiba", cityLat: -25.4517, cityLng: -49.2864 },
  { bairro: "Boqueirão", bairroSlug: "boqueirao", cidade: "Curitiba", citySlug: "curitiba", cityLat: -25.5025, cityLng: -49.2497 },
  { bairro: "Portão", bairroSlug: "portao", cidade: "Curitiba", citySlug: "curitiba", cityLat: -25.4736, cityLng: -49.2925 },
  { bairro: "Santa Felicidade", bairroSlug: "santa-felicidade", cidade: "Curitiba", citySlug: "curitiba", cityLat: -25.4011, cityLng: -49.3231 },
  { bairro: "Cajuru", bairroSlug: "cajuru", cidade: "Curitiba", citySlug: "curitiba", cityLat: -25.4567, cityLng: -49.2306 },
  { bairro: "Boa Vista", bairroSlug: "boa-vista", cidade: "Curitiba", citySlug: "curitiba", cityLat: -25.3911, cityLng: -49.2467 },
  // São José dos Pinhais
  { bairro: "Centro", bairroSlug: "centro-sjp", cidade: "São José dos Pinhais", citySlug: "sao-jose-dos-pinhais", cityLat: -25.5347, cityLng: -49.2061 },
  { bairro: "Afonso Pena", bairroSlug: "afonso-pena", cidade: "São José dos Pinhais", citySlug: "sao-jose-dos-pinhais", cityLat: -25.5106, cityLng: -49.1994 },
  // Pinhais
  { bairro: "Centro", bairroSlug: "centro-pinhais", cidade: "Pinhais", citySlug: "pinhais", cityLat: -25.4451, cityLng: -49.1923 },
  // Colombo
  { bairro: "Centro", bairroSlug: "centro-colombo", cidade: "Colombo", citySlug: "colombo", cityLat: -25.2917, cityLng: -49.2236 },
];

export const BAIRRO_SERVICOS: BairroServicoEntry[] = [];
for (const s of SERVICOS_BAIRRO) {
  for (const b of BAIRROS_TOP) {
    BAIRRO_SERVICOS.push({
      servicoKey: s.key,
      servicoNome: s.longo,
      servicoLabel: s.label,
      bairro: b.bairro,
      bairroSlug: b.bairroSlug,
      cidade: b.cidade,
      citySlug: b.citySlug,
      cityLat: b.cityLat,
      cityLng: b.cityLng,
      path: `/local/${s.key}-${b.bairroSlug}-${b.citySlug}`,
    });
  }
}
