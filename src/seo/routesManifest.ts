import { ARTICLES, TODAY_ISO, type BlogFAQ } from "../data/blogArticles";

const SITE = "https://mestredosservicos.com.br";
const DEFAULT_OG = `${SITE}/og-image.jpg`;

export interface PrerenderRoute {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  /** Extra JSON-LD schemas to inject in <head>. */
  schemas?: Array<Record<string, unknown>>;
}

const localBusiness: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE}/#organization`,
  name: "Mestre dos Serviços",
  url: SITE,
  telephone: "+5541997452053",
  image: `${SITE}/og-image.jpg`,
  logo: `${SITE}/logo.jpg`,
  priceRange: "R$ 99,99 - R$ 5.000",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Curitiba",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: -25.4284, longitude: -49.2733 },
  areaServed: [
    "Curitiba",
    "São José dos Pinhais",
    "Pinhais",
    "Colombo",
    "Araucária",
    "Campo Largo",
  ].map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "07:00",
      closes: "22:00",
    },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "523" },
};

function service(name: string, path: string, description: string): PrerenderRoute {
  return {
    path,
    title: `${name} em Curitiba e Região | Mestre dos Serviços`,
    description,
    keywords: `${name.toLowerCase()}, curitiba, são josé dos pinhais, pinhais, colombo, araucária, campo largo`,
    ogType: "website",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        provider: { "@id": `${SITE}/#organization` },
        areaServed: "Curitiba e Região Metropolitana",
        url: `${SITE}${path}`,
      },
      localBusiness,
    ],
  };
}

export const PRERENDER_ROUTES: PrerenderRoute[] = [
  {
    path: "/",
    title: "Mestre dos Serviços | Soluções Completas para Residências, Empresas e Condomínios",
    description:
      "Assistência técnica, reparos rápidos e projetos completos. Elétrica, hidráulica, pintura, TI, CFTV e conserto de eletrodomésticos em Curitiba e região. A partir de R$ 99,99.",
    keywords:
      "marido de aluguel, assistência técnica, eletricista, encanador, pintor, conserto geladeira, curitiba",
    ogType: "website",
    schemas: [localBusiness],
  },
  service(
    "Eletricista profissional",
    "/eletrica",
    "Eletricista 24h para instalações, reparos e manutenção elétrica residencial e comercial em Curitiba e região, com NR-10 e garantia escrita."
  ),
  service(
    "Encanador e hidráulica",
    "/hidraulica",
    "Encanador para reparos, desentupimentos, vazamentos e instalações em Curitiba e região metropolitana com hidrojato e diagnóstico por câmera."
  ),
  service(
    "Pintura residencial e comercial",
    "/pintura",
    "Pintura interna e externa, textura e acabamentos em Curitiba e região, com massa nivelada e tintas premium homologadas."
  ),
  service(
    "Marido de aluguel",
    "/marido-de-aluguel",
    "Marido de aluguel em Curitiba a partir de R$ 99,99 até 30 minutos: pequenos reparos, fixações, montagens e manutenção rápida."
  ),
  service(
    "Informática e suporte de TI",
    "/informatica",
    "Manutenção de computadores, formatação, redes Wi-Fi e suporte técnico residencial e empresarial em Curitiba e região."
  ),
  service(
    "CFTV e câmeras de segurança",
    "/cftv",
    "Instalação e manutenção de câmeras CFTV, DVR e monitoramento residencial e empresarial em Curitiba e região metropolitana."
  ),
  service(
    "Assistência técnica de eletrodomésticos",
    "/assistencia-tecnica",
    "Conserto de geladeira, máquina de lavar, TV, ar-condicionado, micro-ondas e fogão em Curitiba e região, com orçamento pré-aprovado."
  ),
  service(
    "Assistência técnica premium Apple e GPU",
    "/assistencia-premium",
    "Reparo avançado de MacBook, iPhone e placa de vídeo (BGA, reflow, micro-soldagem) em Curitiba com diagnóstico técnico detalhado."
  ),
  service(
    "Montagem de móveis",
    "/montagem-moveis",
    "Montagem e desmontagem de móveis Tok&Stok, Mobly, Madesa e planejados em Curitiba e região metropolitana."
  ),
  {
    path: "/precos",
    title: "Tabela de Preços e Orçamento Pré-aprovado | Mestre dos Serviços",
    description:
      "Veja preços de referência para serviços técnicos em Curitiba: eletricista, encanador, marido de aluguel, assistência técnica e mais. A partir de R$ 99,99.",
    keywords: "preço eletricista curitiba, preço encanador, orçamento marido de aluguel",
    schemas: [localBusiness],
  },
  {
    path: "/tecnicos",
    title: "Técnicos especializados em Curitiba e Região | Mestre dos Serviços",
    description:
      "Equipe técnica certificada para elétrica, hidráulica, informática, CFTV e assistência técnica em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo.",
    schemas: [localBusiness],
  },
  {
    path: "/blog",
    title: "Blog Mestre dos Serviços | Dicas de manutenção e reparos em Curitiba",
    description:
      "Conteúdo prático sobre eletricista, encanador, assistência técnica, conserto de eletrodomésticos e manutenção residencial em Curitiba e região.",
    schemas: [localBusiness],
  },
  {
    path: "/contato",
    title: "Contato e WhatsApp | Mestre dos Serviços Curitiba",
    description:
      "Fale agora com a equipe Mestre dos Serviços via WhatsApp (41) 99745-2053. Atendimento rápido em Curitiba e região metropolitana.",
    schemas: [localBusiness],
  },
];

// Append blog articles automatically
for (const a of ARTICLES) {
  const url = `${SITE}/blog/${a.slug}`;
  const cover = a.cover && a.cover.includes("unsplash.com")
    ? `${a.cover.split("?")[0]}?auto=format&fit=crop&w=1200&h=800&q=80`
    : a.cover || DEFAULT_OG;

  PRERENDER_ROUTES.push({
    path: `/blog/${a.slug}`,
    title: `${a.title} | Blog Mestre dos Serviços`,
    description: a.excerpt,
    keywords: a.keywords,
    ogImage: cover,
    ogType: "article",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: a.title,
        description: a.excerpt,
        keywords: a.keywords,
        inLanguage: "pt-BR",
        datePublished: TODAY_ISO,
        dateModified: TODAY_ISO,
        author: { "@type": "Organization", name: "Mestre dos Serviços", url: SITE },
        publisher: {
          "@type": "Organization",
          name: "Mestre dos Serviços",
          logo: { "@type": "ImageObject", url: `${SITE}/logo.jpg` },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        articleSection: a.category,
        image: [{ "@type": "ImageObject", url: cover, width: 1200, height: 800 }],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: a.faq.map((f: BlogFAQ) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          { "@type": "ListItem", position: 3, name: a.title, item: url },
        ],
      },
    ],
  });
}

export { SITE, DEFAULT_OG };