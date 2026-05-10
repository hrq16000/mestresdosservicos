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

export function detectRouteContext(pathname?: string): RouteContext {
  const p = (pathname ?? (typeof window !== "undefined" ? window.location.pathname : "")) || "";
  if (!p) return {};

  const ctx: RouteContext = {};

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

  return ctx;
}
