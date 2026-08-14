/**
 * Detecta serviço, cidade e bairro a partir da rota atual (window.location.pathname).
 * Usado como fallback no WhatsAppQuizDialog para pré-preencher o quiz com base
 * no que o usuário está vendo (sem precisar passar props em cada CTA).
 */
import { BAIRROS_TOP, SERVICOS_BAIRRO } from "@/data/bairroServicos";

export interface RouteContext {
  service?: string;
  city?: string;
  neighborhood?: string;
  /** Equipamento/sub-serviço detectado pela rota (ex.: "TV TCL Roku", "Geladeira"). */
  subService?: string;
  /** true quando a rota é a home universal (/) e não há contexto de serviço. */
  isHome?: boolean;
}

const SERVICE_BY_PATH: { test: RegExp; label: string }[] = [
  { test: /\/eletrica|eletricista/i, label: "Elétrica" },
  { test: /\/hidraulica|encanador/i, label: "Hidráulica" },
  { test: /\/pintura|pintor/i, label: "Pintura" },
  { test: /marido/i, label: "Marido de Aluguel" },
  { test: /montagem-moveis|montagem/i, label: "Montagem de Móveis" },
  { test: /\/cftv|camera/i, label: "CFTV / Câmeras" },
  { test: /informatica|formatacao|notebook|backup|wifi|virus|hardware|suporte-tecnico|recuperacao-dados/i, label: "TI / Informática" },
  { test: /assistencia-tecnica|conserto-(geladeira|fogao|microondas|tv|maquina|ar-condicionado|ferramentas)/i, label: "Assistência Técnica (eletrodomésticos)" },
  { test: /assistencia-premium|reparo-(macbook|iphone|placa-de-video)/i, label: "Reparo MacBook / iPhone / Placa de Vídeo" },
];

// Cluster de áudio/som — precisa vir junto de "Assistência Técnica" para que o
// quiz já abra com o serviço correto nas rotas /conserto-som-audio etc.
SERVICE_BY_PATH.push({
  test: /conserto-(som-audio|micro-system|radio|caixa-de-som|fonte-scooter|amplificador)/i,
  label: "Assistência Técnica (áudio e som)",
});

const CITY_BY_SLUG: Record<string, string> = {
  "curitiba": "Curitiba",
  "sao-jose-dos-pinhais": "São José dos Pinhais",
  "sao-jose": "São José dos Pinhais",
  "pinhais": "Pinhais",
  "colombo": "Colombo",
  "araucaria": "Araucária",
  "campo-largo": "Campo Largo",
};

const SERVICE_BY_KEY: Record<string, string> = {
  eletricista: "Elétrica",
  encanador: "Hidráulica",
  pintor: "Pintura",
  marido: "Marido de Aluguel",
  informatica: "TI / Informática",
  cftv: "CFTV / Câmeras",
};

// Equipamento detectado em /conserto-... ou /reparo-...
const EQUIPMENT_BY_PATH: { test: RegExp; label: string }[] = [
  { test: /conserto-tv-tcl-roku/i, label: "TV TCL Roku" },
  { test: /conserto-tela-tv/i, label: "Tela de TV" },
  { test: /conserto-tv/i, label: "TV" },
  { test: /conserto-geladeira/i, label: "Geladeira" },
  { test: /conserto-maquina-lavar/i, label: "Máquina de Lavar" },
  { test: /conserto-fogao/i, label: "Fogão / Cooktop" },
  { test: /conserto-microondas/i, label: "Microondas" },
  { test: /conserto-ar-condicionado/i, label: "Ar-condicionado" },
  { test: /conserto-ferramentas/i, label: "Ferramenta elétrica" },
  { test: /conserto-video-?game/i, label: "Videogame" },
  { test: /troca-hd-ssd-console/i, label: "HD/SSD de console" },
  { test: /reparo-macbook/i, label: "MacBook" },
  { test: /reparo-iphone/i, label: "iPhone" },
  { test: /reparo-placa-de-video/i, label: "Placa de vídeo (GPU)" },
];

EQUIPMENT_BY_PATH.push(
  { test: /conserto-micro-system/i, label: "Micro system / mini system" },
  { test: /conserto-caixa-de-som/i, label: "Caixa de som" },
  { test: /conserto-fonte-scooter/i, label: "Fonte de scooter elétrica" },
  { test: /conserto-radio/i, label: "Rádio / som automotivo" },
  { test: /conserto-amplificador/i, label: "Amplificador" },
  { test: /conserto-som-audio/i, label: "Equipamento de som" },
);

export function detectRouteContext(pathname?: string): RouteContext {
  const p = (pathname ?? (typeof window !== "undefined" ? window.location.pathname : "")) || "";
  if (!p) return { isHome: true };
  if (p === "/" || p === "") return { isHome: true };

  const ctx: RouteContext = {};

  // 0) /bairro/{bairroSlug}-{citySlug} — páginas curadas por bairro
  const bairroMatch = p.match(/^\/bairro\/(.+?)\/?$/i);
  if (bairroMatch) {
    const rest = bairroMatch[1].toLowerCase();
    const cityKeysB = Object.keys(CITY_BY_SLUG).sort((a, b) => b.length - a.length);
    for (const ck of cityKeysB) {
      if (rest.endsWith(`-${ck}`)) {
        ctx.city = CITY_BY_SLUG[ck];
        const bSlug = rest.slice(0, -1 - ck.length);
        const found = BAIRROS_TOP.find((b) => b.bairroSlug === bSlug);
        ctx.neighborhood =
          found?.bairro ??
          bSlug
            .split("-")
            .map((w) => (w.length > 2 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
            .join(" ");
        break;
      }
    }
    return ctx;
  }

  // 1) /local/{servicoKey}-{bairroSlug}-{citySlug}
  const localMatch = p.match(/^\/local\/([a-z]+)-(.+)$/i);
  if (localMatch) {
    const svcKey = localMatch[1].toLowerCase();
    const rest = localMatch[2].toLowerCase();
    if (SERVICE_BY_KEY[svcKey]) ctx.service = SERVICE_BY_KEY[svcKey];
    // tenta casar bairroSlug-citySlug procurando o citySlug mais longo conhecido no fim
    const cityKeys = Object.keys(CITY_BY_SLUG).sort((a, b) => b.length - a.length);
    for (const ck of cityKeys) {
      if (rest.endsWith(`-${ck}`)) {
        ctx.city = CITY_BY_SLUG[ck];
        const bSlug = rest.slice(0, -1 - ck.length);
        const found = BAIRROS_TOP.find((b) => b.bairroSlug === bSlug);
        if (found) ctx.neighborhood = found.bairro;
        break;
      }
    }
    return ctx;
  }

  // 2) Páginas /{servico}-{cidade}, ex.: /eletricista-curitiba, /assistencia-tecnica-sao-jose-dos-pinhais
  const cityKeys = Object.keys(CITY_BY_SLUG).sort((a, b) => b.length - a.length);
  for (const ck of cityKeys) {
    if (p.endsWith(`-${ck}`) || p === `/${ck}`) {
      ctx.city = CITY_BY_SLUG[ck];
      break;
    }
  }

  // 3) Detecta serviço por padrão na URL
  for (const m of SERVICE_BY_PATH) {
    if (m.test.test(p)) {
      ctx.service = m.label;
      break;
    }
  }

  // 4) Equipamento específico (rotas /conserto-... e /reparo-...)
  for (const m of EQUIPMENT_BY_PATH) {
    if (m.test.test(p)) {
      ctx.subService = m.label;
      break;
    }
  }

  return ctx;
}
