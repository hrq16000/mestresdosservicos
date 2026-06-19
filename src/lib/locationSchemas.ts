/**
 * Pure builders for JSON-LD schemas used by /cidades-atendidas e /bairros-atendidos.
 * Extraídos para módulo puro de modo a permitir validação automática (vitest)
 * de invariantes de Rich Results — duplicatas, numberOfItems, URLs/âncoras únicas.
 */
import { BAIRROS_TOP } from "../data/bairroServicos";

export const SITE_ORIGIN = "https://www.mestredosservicos.com.br";

/* ---------- /cidades-atendidas ---------- */

export type CityForSchema = {
  name: string;
  slug: string;
  href: string;
  state: string;
  faq?: { q: string; a: string }[];
};

export const buildCidadesItemList = (cities: CityForSchema[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Cidades atendidas — Mestre dos Serviços",
  numberOfItems: cities.length,
  itemListElement: cities.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${SITE_ORIGIN}${c.href}`,
    name: `${c.name} — ${c.state}`,
  })),
});

export const buildCidadesBreadcrumb = () => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_ORIGIN}/` },
    { "@type": "ListItem", position: 2, name: "Atendimento", item: `${SITE_ORIGIN}/locais` },
    { "@type": "ListItem", position: 3, name: "Cidades atendidas", item: `${SITE_ORIGIN}/cidades-atendidas` },
  ],
});

export const buildCidadesFaqs = (cities: CityForSchema[]) =>
  cities.flatMap((c) =>
    (c.faq ?? []).map((f) => ({
      q: `${f.q.replace(/\?$/, "")} (${c.name})?`,
      a: f.a,
    })),
  );

export const buildCidadesFaqSchema = (cities: CityForSchema[]) => {
  const faqs = buildCidadesFaqs(cities);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
};

/* ---------- /bairros-atendidos ---------- */

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Lista deduplicada (citySlug + bairroSlug) usada pela página e pelo schema. */
type BairroTop = (typeof BAIRROS_TOP)[number];
export const dedupedBairros: BairroTop[] = (() => {
  const seen = new Set<string>();
  return BAIRROS_TOP.filter((b: BairroTop) => {
    const key = `${b.citySlug}:${b.bairroSlug}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();

export const buildBairroItemUrl = (b: { citySlug: string; bairro: string }) =>
  `${SITE_ORIGIN}/${b.citySlug}#bairro-${slugify(b.bairro)}`;

export const buildBairrosItemList = (
  bairros: Array<{ citySlug: string; bairro: string; cidade: string }> = dedupedBairros,
  limit = 100,
) => {
  const slice = bairros.slice(0, limit);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Bairros atendidos — Curitiba e Região Metropolitana",
    numberOfItems: bairros.length,
    itemListElement: slice.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${b.bairro} — ${b.cidade}`,
      url: buildBairroItemUrl(b),
    })),
  };
};

export const buildBairrosBreadcrumb = () => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_ORIGIN}/` },
    { "@type": "ListItem", position: 2, name: "Atendimento", item: `${SITE_ORIGIN}/locais` },
    { "@type": "ListItem", position: 3, name: "Bairros atendidos", item: `${SITE_ORIGIN}/bairros-atendidos` },
  ],
});

export const BAIRROS_FAQS = [
  {
    q: "Vocês cobram taxa de deslocamento por bairro?",
    a: "Não. Para bairros de Curitiba, Pinhais, Colombo, São José dos Pinhais, Araucária e Campo Largo já incluímos o deslocamento. A visita técnica é R$ 99,99 (até 30 min) e é 100% abatida do valor final se o serviço for aprovado.",
  },
  {
    q: "Como faço para confirmar se atendem meu bairro?",
    a: "Use a busca acima ou filtre pela cidade. Se seu bairro não aparecer na lista, envie uma mensagem pelo WhatsApp — temos rotas conjuntas que cobrem áreas próximas mesmo sem página dedicada.",
  },
  {
    q: "Quais serviços estão disponíveis em todos os bairros?",
    a: "Eletricista, encanador, marido de aluguel, pintor, suporte de TI/informática e instalação de CFTV. Para serviços maiores (reformas, projetos elétricos) fazemos orçamento sob medida via WhatsApp.",
  },
  {
    q: "Atendem condomínios e empresas no bairro?",
    a: "Sim. Temos rotina com síndicos e gestores prediais em diversos bairros, com plantão, manutenção preventiva e contrato anual. Solicite uma proposta sob medida.",
  },
];

export const buildBairrosFaqSchema = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: BAIRROS_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
