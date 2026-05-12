import type { NicheKey } from "./brandsByNiche";

export interface SiloCityEntry {
  citySlug: string;
  city: string;
}

export const SILO_CITIES: SiloCityEntry[] = [
  { city: "Curitiba", citySlug: "curitiba" },
  { city: "São José dos Pinhais", citySlug: "sao-jose-dos-pinhais" },
  { city: "Pinhais", citySlug: "pinhais" },
  { city: "Colombo", citySlug: "colombo" },
  { city: "Araucária", citySlug: "araucaria" },
  { city: "Campo Largo", citySlug: "campo-largo" },
];

export interface SiloDef {
  niche: NicheKey;
  slug: string;        // ex: "interfonia"
  title: string;       // ex: "Interfonia"
  niceTitle: string;
  hubDescription: string;
  bullets: string[];
  related: { label: string; href: string }[];
}

export const SILOS: Record<string, SiloDef> = {
  interfonia: {
    niche: "interfonia",
    slug: "interfonia",
    title: "Interfonia",
    niceTitle: "Interfonia residencial e predial",
    hubDescription:
      "Instalação, troca e manutenção de interfones em casas, prédios e condomínios. Atendemos marcas Intelbras, HDL, Amelco, Líder, Khronos e Citrox.",
    bullets: [
      "Instalação de interfone com vídeo e áudio",
      "Troca de monofones, módulos externos e fonte",
      "Integração com fechadura elétrica e portão",
      "Manutenção de central de interfonia coletiva",
      "Atendimento a síndicos e administradoras",
    ],
    related: [
      { label: "CFTV e Câmeras", href: "/cftv" },
      { label: "Alarmes", href: "/alarmes" },
      { label: "Elétrica", href: "/eletrica" },
    ],
  },
  alarmes: {
    niche: "alarmes",
    slug: "alarmes",
    title: "Alarmes",
    niceTitle: "Sistemas de alarme monitorado",
    hubDescription:
      "Instalação e manutenção de alarmes residenciais, comerciais e prediais. Marcas Intelbras, JFL, ECP, Genno, PPA e Garnet — com sensores, sirene e app de monitoramento.",
    bullets: [
      "Instalação de central + sensores de presença",
      "Configuração de app de monitoramento remoto",
      "Manutenção e troca de baterias",
      "Integração com câmeras CFTV",
      "Alarme com sirene externa e botão de pânico",
    ],
    related: [
      { label: "CFTV e Câmeras", href: "/cftv" },
      { label: "Interfonia", href: "/interfonia" },
      { label: "Cercas Elétricas", href: "/eletrica" },
    ],
  },
};
