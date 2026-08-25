import { ARTICLES, TODAY_ISO, getArticleDates, getCategories, type BlogFAQ } from "../data/blogArticles";
import { BAIRRO_SERVICOS } from "../data/bairroServicos";
import { CAPITAIS_POR_REGIAO } from "../data/capitaisBrasil";
import { CIDADES_ATENDIDAS } from "../data/cidadesAtendidas";
import { CASES_PREDIAIS } from "../data/casesPrediais";
import {
  buildCidadesBreadcrumb,
  buildCidadesFaqSchema,
  buildCidadesItemList,
  buildBairrosBreadcrumb,
  buildBairrosFaqSchema,
  buildBairrosItemList,
} from "../lib/locationSchemas";
import { NAP } from "../data/nap";

const SITE = "https://www.mestredosservicos.com.br";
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

/** Cidades atendidas com geo coords aproximadas. */
const CITIES: { name: string; slug: string; lat: number; lng: number }[] = [
  { name: "Curitiba", slug: "curitiba", lat: -25.4284, lng: -49.2733 },
  { name: "São José dos Pinhais", slug: "sao-jose-dos-pinhais", lat: -25.5347, lng: -49.2061 },
  { name: "Pinhais", slug: "pinhais", lat: -25.4451, lng: -49.1923 },
  { name: "Colombo", slug: "colombo", lat: -25.2917, lng: -49.2236 },
  { name: "Araucária", slug: "araucaria", lat: -25.5933, lng: -49.4106 },
  { name: "Campo Largo", slug: "campo-largo", lat: -25.4584, lng: -49.5286 },
  { name: "Piraquara", slug: "piraquara", lat: -25.4419, lng: -49.0625 },
];

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Atendimento em domicílio (sem endereço fixo ao público)",
  addressLocality: "Curitiba",
  addressRegion: "PR",
  postalCode: "80000-000",
  addressCountry: "BR",
};

const localBusiness: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${SITE}/#organization`,
  name: "Mestre dos Serviços",
  alternateName: "Mestre dos Serviços Curitiba",
  url: SITE,
  telephone: "+5541997452053",
  image: `${SITE}/og-image.jpg`,
  logo: `${SITE}/logo.jpg`,
  priceRange: NAP.priceRange,
  address: POSTAL_ADDRESS,
  geo: { "@type": "GeoCoordinates", latitude: -25.4284, longitude: -49.2733 },
  hasMap: "https://maps.google.com/?q=Curitiba,PR",
  areaServed: CITIES.map((c) => ({
    "@type": "City",
    name: c.name,
    "@id": `${SITE}/${c.slug}#city`,
    geo: { "@type": "GeoCoordinates", latitude: c.lat, longitude: c.lng },
  })),
  sameAs: [
    "https://www.instagram.com/mestredosservicos/",
    "https://wa.me/5541997452053",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+5541997452053",
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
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

function serviceSchema(name: string, path: string, description: string, cityName?: string) {
  const areaServed = cityName
    ? [{ "@type": "City", name: cityName }]
    : CITIES.map((c) => ({ "@type": "City", name: c.name }));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: { "@id": `${SITE}/#organization` },
    areaServed,
    url: `${SITE}${path}`,
    serviceType: name,
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE}${path}`,
      servicePhone: "+5541997452053",
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "BRL",
      url: `${SITE}${path}`,
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: 99.99,
        priceCurrency: "BRL",
        description: "A partir de R$ 99,99 por até 30 minutos",
      },
    },
  };
}

function service(name: string, path: string, description: string, cityName?: string): PrerenderRoute {
  const titleSuffix = cityName ? `em ${cityName}` : "em Curitiba e Região";
  return {
    path,
    title: `${name} ${titleSuffix} | Mestre dos Serviços`,
    description,
    keywords: cityName
      ? `${name.toLowerCase()}, ${cityName.toLowerCase()}, paraná`
      : `${name.toLowerCase()}, curitiba, são josé dos pinhais, pinhais, colombo, araucária, campo largo`,
    ogType: "website",
    schemas: [
      serviceSchema(name, path, description, cityName),
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE },
          ...(cityName
            ? [{ "@type": "ListItem", position: 2, name: cityName, item: `${SITE}${path}` }]
            : []),
          { "@type": "ListItem", position: cityName ? 3 : 2, name, item: `${SITE}${path}` },
        ],
      },
      localBusiness,
    ],
  };
}

/** Página de bairro: gera Service+Place schema com geo da cidade. */
function bairroRoute(opts: {
  serviceName: string; // ex: "Marido de aluguel" / "Montagem de móveis"
  bairro: string;
  cityName: string;
  citySlug: string;
  path: string;
}): PrerenderRoute {
  const { serviceName, bairro, cityName, citySlug, path } = opts;
  const city = CITIES.find((c) => c.slug === citySlug);
  const desc = `${serviceName} no bairro ${bairro}, ${cityName}: atendimento rápido, orçamento sem compromisso e garantia escrita. WhatsApp.`;
  return {
    path,
    title: `${serviceName} no ${bairro} - ${cityName} | Mestre dos Serviços`,
    description: desc,
    keywords: `${serviceName.toLowerCase()} ${bairro.toLowerCase()}, ${cityName.toLowerCase()}, ${serviceName.toLowerCase()} ${cityName.toLowerCase()}`,
    ogType: "website",
    schemas: [
      {
        ...serviceSchema(serviceName, path, desc, cityName),
        areaServed: [
          {
            "@type": "Place",
            name: `${bairro}, ${cityName}`,
            address: { ...POSTAL_ADDRESS, addressLocality: cityName },
            ...(city ? { geo: { "@type": "GeoCoordinates", latitude: city.lat, longitude: city.lng } } : {}),
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE },
          { "@type": "ListItem", position: 2, name: cityName, item: `${SITE}/${citySlug}` },
          { "@type": "ListItem", position: 3, name: `${serviceName} - ${bairro}`, item: `${SITE}${path}` },
        ],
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
  {
    path: "/diretorio-de-localidades",
    title: "Diretório de localidades: cidades e bairros | Mestre dos Serviços",
    description:
      "Diretório de navegação do Mestre dos Serviços: encontre a página do seu bairro e do serviço técnico em Curitiba, São José dos Pinhais, Pinhais, Colombo e região.",
    keywords: "diretorio de bairros curitiba, indice de localidades, bairros atendidos curitiba",
    ogType: "website",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Diretório de localidades",
            item: `${SITE}/diretorio-de-localidades`,
          },
        ],
      },
    ],
  },
  {
    path: "/mapa-do-site",
    title: "Mapa do site | Mestre dos Serviços",
    description:
      "Índice completo das páginas do Mestre dos Serviços: serviços, bairros de Curitiba e região, técnicos, eletrônicos, construção, facilities e conteúdo.",
    keywords: "mapa do site, indice de paginas, mestre dos servicos curitiba",
    ogType: "website",
  },
  {
    path: "/problemas/notebook-nao-liga",
    title: "Notebook não liga: sinais e causas possíveis | Mestre dos Serviços",
    description:
      "Notebook não liga ou a tela fica preta? Veja sinais, causas de energia, bateria, tela e placa e quando pedir suporte técnico em Curitiba e região.",
    keywords:
      "notebook nao liga, notebook tela preta, conserto notebook curitiba, assistencia notebook curitiba",
    ogType: "website",
  },
  {
    path: "/problemas/computador-lento",
    title: "Computador lento: sinais e causas possíveis | Mestre dos Serviços",
    description:
      "Computador lento ou travando? Veja os sinais, causas possíveis de software e hardware e quando pedir suporte técnico em Curitiba e região.",
    keywords: "computador lento, notebook travando, pc lento curitiba, suporte tecnico curitiba",
    ogType: "website",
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
    path: "/como-funciona",
    title: "Como funciona: preços, triagem e agendamento | Mestre dos Serviços",
    description:
      "Passo a passo do atendimento em Curitiba e região: preços de referência, cobertura por bairro, triagem com fotos, orçamento por escrito e garantia.",
    keywords: "como funciona atendimento curitiba, orçamento serviços curitiba, triagem whatsapp",
    schemas: [localBusiness],
  },
  {
    path: "/modelos-whatsapp",
    title: "Mensagens prontas para WhatsApp por serviço | Mestre dos Serviços",
    description:
      "Modelos de mensagem para copiar e colar no WhatsApp: vírus, formatação, SSD e memória, Wi-Fi, suporte empresarial e urgência. Informações certas antes da triagem.",
    keywords: "mensagem pronta whatsapp assistência técnica, pedir orçamento whatsapp curitiba, triagem whatsapp",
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
      "Fale agora com a equipe Mestre dos Serviços via WhatsApp. Atendimento rápido em Curitiba e região metropolitana.",
    schemas: [localBusiness],
  },
  {
    path: "/guia-tecnico-informatica",
    title: "Guia Técnico de Informática: Diagnóstico e Manutenção",
    description:
      "Guia técnico de informática: diagnóstico de computador que não liga, lentidão, falhas de rede, backup e superaquecimento — e quando chamar um técnico em Curitiba.",
    keywords:
      "guia tecnico informatica, diagnostico computador, notebook nao liga, computador lento, manutencao de computador curitiba",
    ogType: "article",
    schemas: [localBusiness],
  },
  {
    path: "/como-escolher-tecnico-preco-prazo",
    title: "Como Escolher o Profissional pelo Preço e Prazo | Guia",
    description:
      "Guia comparativo para escolher técnico em Curitiba: como comparar orçamento, prazo de diagnóstico, garantia por escrito e registro de ordem de serviço antes de contratar.",
    keywords:
      "como escolher tecnico de informatica, comparar orcamento conserto, prazo de conserto, garantia de servico curitiba",
    ogType: "article",
    schemas: [localBusiness],
  },
  {
    path: "/precos-e-politicas",
    title: "Preços e Políticas: Aceite, Recusa e Garantia | Mestre",
    description:
      "Critérios de aceite e recusa de serviço, política de cobrança e escopo da garantia de 90 dias em Curitiba e região — tudo claro antes de você chamar pelo WhatsApp.",
    keywords:
      "politica de garantia assistencia tecnica curitiba, criterios de aceite de servico, taxa de visita tecnica, orcamento gratuito whatsapp",
    ogType: "article",
    schemas: [localBusiness],
  },
  {
    path: "/ajuda-urgente",
    title: "Ajuda Urgente Agora | Técnico de Emergência em Curitiba",
    description:
      "Precisa de técnico agora em Curitiba e região? Confirme a disponibilidade da janela de emergência, descreva o problema e fale direto no WhatsApp ou por telefone.",
    keywords:
      "tecnico de emergencia curitiba, ajuda urgente agora, eletricista emergencia curitiba, encanador urgente curitiba",
    schemas: [localBusiness],
  },
];

// ---- Páginas por cidade (hubs principais) ----
for (const c of CITIES) {
  PRERENDER_ROUTES.push({
    path: `/${c.slug}`,
    title: `Serviços técnicos em ${c.name} | Mestre dos Serviços`,
    description: `Eletricista, encanador, pintor, marido de aluguel, informática, CFTV e assistência técnica em ${c.name}. Orçamento rápido pelo WhatsApp.`,
    keywords: `serviços ${c.name.toLowerCase()}, eletricista ${c.name.toLowerCase()}, encanador ${c.name.toLowerCase()}`,
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Place",
        name: c.name,
        geo: { "@type": "GeoCoordinates", latitude: c.lat, longitude: c.lng },
        address: { ...POSTAL_ADDRESS, addressLocality: c.name },
      },
      localBusiness,
    ],
  });
}

// ---- Service + city (assistência técnica, informática) ----
const SERVICE_CITY_HUBS: { base: string; name: string; desc: (city: string) => string }[] = [
  {
    base: "/assistencia-tecnica",
    name: "Assistência técnica de eletrodomésticos",
    desc: (city) =>
      `Assistência técnica em ${city}: conserto de geladeira, máquina de lavar, TV, ar-condicionado, micro-ondas e fogão. Orçamento pré-aprovado e garantia escrita.`,
  },
  {
    base: "/informatica",
    name: "Informática e suporte de TI",
    desc: (city) =>
      `Manutenção de computadores, formatação, redes Wi-Fi e suporte técnico em ${city}. Atendimento residencial e empresarial com garantia.`,
  },
  {
    base: "/montagem-moveis",
    name: "Montagem de móveis",
    desc: (city) =>
      `Montagem e desmontagem de móveis em ${city}: Tok&Stok, Mobly, Madesa, Madeira Madeira e planejados. Orçamento na hora pelo WhatsApp.`,
  },
];
for (const hub of SERVICE_CITY_HUBS) {
  for (const c of CITIES) {
    PRERENDER_ROUTES.push(
      service(hub.name, `${hub.base}-${c.slug}`, hub.desc(c.name), c.name)
    );
  }
}

// ---- Premium repair (MacBook / iPhone / GPU) por cidade ----
const PREMIUM_HUBS: { base: string; name: string; desc: (city: string) => string }[] = [
  {
    base: "/reparo-macbook",
    name: "Reparo de MacBook",
    desc: (c) => `Reparo profissional de MacBook em ${c}: troca de tela, bateria, teclado, micro-soldagem em placa-mãe e recuperação de dados.`,
  },
  {
    base: "/reparo-iphone",
    name: "Reparo de iPhone",
    desc: (c) => `Conserto de iPhone em ${c}: troca de tela original, bateria, conector de carga e reparo em placa lógica com diagnóstico técnico.`,
  },
  {
    base: "/reparo-placa-de-video",
    name: "Reparo de placa de vídeo (GPU)",
    desc: (c) => `Reparo de placa de vídeo em ${c}: BGA reflow, troca de capacitores e diagnóstico técnico para Nvidia e AMD com garantia.`,
  },
];
for (const hub of PREMIUM_HUBS) {
  // Apenas hubs com rota real registrada no App entram no manifesto/sitemap.
  if (hub.base === "/reparo-placa-de-video") {
    PRERENDER_ROUTES.push(
      service(hub.name, hub.base, hub.desc("Curitiba e Região Metropolitana"))
    );
  }
  for (const c of CITIES) {
    PRERENDER_ROUTES.push(
      service(hub.name, `${hub.base}-${c.slug}`, hub.desc(c.name), c.name)
    );
  }
}

// ---- Conserto de eletrodomésticos (hubs principais + cidades) ----
const EQUIPMENT_HUBS: { base: string; name: string; desc: string }[] = [
  { base: "/conserto-geladeira", name: "Conserto de geladeira", desc: "Conserto de geladeira em Curitiba e região: gás, compressor, termostato, vazamento e barulho." },
  { base: "/conserto-maquina-de-lavar", name: "Conserto de máquina de lavar", desc: "Conserto de máquina de lavar: motor, rolamento, placa eletrônica e bomba de água." },
  { base: "/conserto-micro-ondas", name: "Conserto de micro-ondas", desc: "Conserto de micro-ondas em Curitiba e região: troca de magnetron, prato giratório, placa eletrônica e fusível, com orçamento aprovado antes do reparo." },
  { base: "/conserto-tv", name: "Conserto de TV", desc: "Conserto de TV LED, OLED e Smart TV: tela, fonte, placa T-Con e backlight." },
  { base: "/conserto-ar-condicionado", name: "Conserto de ar-condicionado", desc: "Instalação e conserto de ar-condicionado split: gás, capacitor, placa e limpeza." },
  { base: "/conserto-fogao", name: "Conserto de fogão", desc: "Conserto de fogão a gás e indução: acendedor, válvula, forno e regulagem." },
  { base: "/conserto-ferramentas", name: "Conserto de ferramentas elétricas", desc: "Conserto de furadeira, parafusadeira, serra elétrica, lixadeira e esmerilhadeira." },
];
const EQUIPMENT_CITY_SLUGS = ["curitiba", "sao-jose-dos-pinhais", "pinhais", "colombo"];
for (const e of EQUIPMENT_HUBS) {
  PRERENDER_ROUTES.push(service(e.name, e.base, e.desc));
  for (const slug of EQUIPMENT_CITY_SLUGS) {
    const city = CITIES.find((x) => x.slug === slug)!;
    PRERENDER_ROUTES.push(
      service(e.name, `${e.base}-${slug}`, `${e.name} em ${city.name}: atendimento rápido com peças originais, orçamento sem compromisso e garantia escrita.`, city.name)
    );
  }
}

// ---- FAQ pages ----
// ---- Cluster de áudio (som, micro system, rádio, caixas, fontes de scooter) ----
const AUDIO_HUBS: { base: string; name: string; desc: string }[] = [
  { base: "/conserto-som-audio", name: "Conserto de som e áudio", desc: "Conserto de micro system, rádio, caixa de som, amplificador e fonte de scooter em Curitiba e região, com bancada, teste sob carga e mão de obra a partir de R$ 99,99." },
  { base: "/conserto-micro-system", name: "Conserto de micro system", desc: "Conserto de micro system e mini system em Curitiba: não liga, sem som, CD não lê, USB e Bluetooth sem função, com mão de obra a partir de R$ 99,99." },
  { base: "/conserto-radio", name: "Conserto de rádio e som automotivo", desc: "Conserto de rádio antigo, receiver, rádio-relógio e som automotivo em Curitiba: sem áudio, chiado, display apagado e reinício no volume alto." },
  { base: "/conserto-caixa-de-som", name: "Conserto de caixa de som", desc: "Conserto de caixa de som Bluetooth, ativa, amplificada e de festa em Curitiba: não carrega, sem som, chiado e alto-falante rasgado." },
  { base: "/conserto-fonte-scooter", name: "Conserto de fonte de scooter e patinete", desc: "Conserto de carregador e fonte de scooter, patinete e bike elétrica em Curitiba: LED apagado, fonte esquentando e carga que não completa." },
  { base: "/conserto-amplificador", name: "Conserto de amplificador e mesa de som", desc: "Conserto de amplificador, módulo de potência, receiver e mesa de som em Curitiba: proteção acionada, canal mudo, ruído e superaquecimento." },
];
for (const a of AUDIO_HUBS) {
  PRERENDER_ROUTES.push(service(a.name, a.base, a.desc));
}

const FAQ_HUBS: { path: string; service: string }[] = [
  { path: "/faq-eletrica", service: "Eletricista" },
  { path: "/faq-hidraulica", service: "Encanador" },
  { path: "/faq-pintura", service: "Pintura" },
  { path: "/faq-marido-de-aluguel", service: "Marido de aluguel" },
  { path: "/faq-informatica", service: "Informática" },
  { path: "/faq-cftv", service: "CFTV" },
  { path: "/faq-assistencia-tecnica", service: "Assistência técnica" },
  { path: "/faq-montagem-moveis", service: "Montagem de móveis" },
];
for (const f of FAQ_HUBS) {
  PRERENDER_ROUTES.push({
    path: f.path,
    title: `Perguntas frequentes - ${f.service} em Curitiba | Mestre dos Serviços`,
    description: `Tire dúvidas sobre ${f.service.toLowerCase()} em Curitiba e região: preços, prazo, garantia, atendimento e formas de pagamento.`,
    keywords: `dúvidas ${f.service.toLowerCase()}, faq ${f.service.toLowerCase()} curitiba`,
    schemas: [localBusiness],
  });
}

// ---- Bairros principais (Marido de aluguel) ----
const BAIRROS_PRINCIPAIS: { bairro: string; cityName: string; citySlug: string; path: string }[] = [
  { bairro: "Centro", cityName: "Curitiba", citySlug: "curitiba", path: "/bairro/centro-curitiba" },
  { bairro: "Batel", cityName: "Curitiba", citySlug: "curitiba", path: "/bairro/batel-curitiba" },
  { bairro: "Água Verde", cityName: "Curitiba", citySlug: "curitiba", path: "/bairro/agua-verde-curitiba" },
  { bairro: "Boa Vista", cityName: "Curitiba", citySlug: "curitiba", path: "/bairro/boa-vista-curitiba" },
  { bairro: "Boqueirão", cityName: "Curitiba", citySlug: "curitiba", path: "/bairro/boqueirao-curitiba" },
  { bairro: "Cajuru", cityName: "Curitiba", citySlug: "curitiba", path: "/bairro/cajuru-curitiba" },
  { bairro: "Portão", cityName: "Curitiba", citySlug: "curitiba", path: "/bairro/portao-curitiba" },
  { bairro: "Santa Felicidade", cityName: "Curitiba", citySlug: "curitiba", path: "/bairro/santa-felicidade-curitiba" },
  { bairro: "Xaxim", cityName: "Curitiba", citySlug: "curitiba", path: "/bairro/xaxim-curitiba" },
  { bairro: "Centro", cityName: "São José dos Pinhais", citySlug: "sao-jose-dos-pinhais", path: "/bairro/centro-sao-jose" },
  { bairro: "Afonso Pena", cityName: "São José dos Pinhais", citySlug: "sao-jose-dos-pinhais", path: "/bairro/afonso-pena-sao-jose" },
  { bairro: "Centro", cityName: "Pinhais", citySlug: "pinhais", path: "/bairro/centro-pinhais" },
  { bairro: "Centro", cityName: "Colombo", citySlug: "colombo", path: "/bairro/centro-colombo" },
  { bairro: "Centro", cityName: "Araucária", citySlug: "araucaria", path: "/bairro/centro-araucaria" },
  { bairro: "Centro", cityName: "Campo Largo", citySlug: "campo-largo", path: "/bairro/centro-campo-largo" },
];
for (const b of BAIRROS_PRINCIPAIS) {
  PRERENDER_ROUTES.push(
    bairroRoute({ serviceName: "Marido de aluguel", ...b })
  );
}

// ---- Facilities (B2B) + Garantias ----
PRERENDER_ROUTES.push(
  {
    path: "/facilities",
    title: "Facilities, Manutenção Predial e Gestão de Serviços em Curitiba | Mestre dos Serviços",
    description:
      "Empresa de facilities em Curitiba e RMC: manutenção predial, PMOC, zeladoria, plantão 24h e laudos para condomínios, imobiliárias e empresas. Hard + Soft Services com SLA, nota fiscal e garantia escrita.",
    keywords:
      "facilities curitiba, manutenção predial curitiba, empresa de facilities, gestão predial, zeladoria, PMOC",
    ogType: "website",
    schemas: [
      {
        ...serviceSchema(
          "Facilities, Manutenção Predial e Gestão de Serviços",
          "/facilities",
          "Facilities, manutenção predial e gestão de serviços em Curitiba e RMC para condomínios, imobiliárias e empresas. Hard + Soft Services, SLA, NFS-e e garantia escrita."
        ),
        serviceType: "Facility Management",
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Síndicos, administradoras, imobiliárias e empresas",
        },
      },
      localBusiness,
    ],
  },
  {
    path: "/facilities/condominios",
    title: "Facilities para Condomínios em Curitiba | PMOC, Plantão 24h e Manutenção",
    description:
      "Manutenção predial e facilities para condomínios em Curitiba e RMC: PMOC, elétrica, hidráulica, CFTV, plantão 24h, laudos NR-10 e SPDA. Contrato mensal flexível com NFS-e e SLA.",
    keywords:
      "facilities condomínio curitiba, PMOC curitiba, plantão 24h condomínio, manutenção predial",
    ogType: "website",
    schemas: [
      {
        ...serviceSchema(
          "Facilities para Condomínios",
          "/facilities/condominios",
          "Manutenção predial e facilities para condomínios em Curitiba e RMC com PMOC, plantão 24h, laudos NR-10/SPDA e SLA mensal."
        ),
        serviceType: "Facility Management para Condomínios",
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Síndicos e administradoras de condomínio",
        },
      },
      localBusiness,
    ],
  },
  {
    path: "/facilities/imobiliarias",
    title: "Facilities para Imobiliárias em Curitiba | Vistoria, Reparos e Chave em Mãos",
    description:
      "Vistoria de entrada/saída, reparos pré-locação, pintura de retorno e troca de fechadura para imobiliárias em Curitiba e RMC. Imóvel pronto para nova locação em até 3 dias úteis.",
    keywords:
      "vistoria imóvel curitiba, reparos pré-locação, manutenção imobiliária, laudo fotográfico imóvel",
    ogType: "website",
    schemas: [
      {
        ...serviceSchema(
          "Facilities para Imobiliárias",
          "/facilities/imobiliarias",
          "Vistoria, reparos pré-locação, pintura de retorno e chave em mãos para imobiliárias em Curitiba e RMC com NFS-e mensal consolidada."
        ),
        serviceType: "Property Maintenance",
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Imobiliárias e administradores de locação",
        },
      },
      localBusiness,
    ],
  },
  {
    path: "/facilities/alto-padrao",
    title: "Manutenção e Facilities Alto Padrão em Curitiba | Sigilo e Garantia Estendida",
    description:
      "Serviços alto padrão em Curitiba para residências e coberturas premium: elétrica, hidráulica, pintura e reformas com acabamento top-tier, sigilo, NDA e garantia estendida de 1 a 30 anos.",
    keywords:
      "reforma alto padrão curitiba, manutenção alto padrão, marido de aluguel premium",
    ogType: "website",
    schemas: [
      {
        ...serviceSchema(
          "Manutenção e Reformas Alto Padrão",
          "/facilities/alto-padrao",
          "Serviços alto padrão em Curitiba para residências e coberturas premium com sigilo, NDA, materiais top-tier e garantia estendida."
        ),
        serviceType: "Luxury Home Maintenance",
        audience: {
          "@type": "Audience",
          audienceType: "Residências e coberturas alto padrão",
        },
      },
      localBusiness,
    ],
  },
  {
    path: "/facilities/o-que-e-facilities",
    title: "O que é Facilities (Facility Management)? Guia 2026 | Mestre dos Serviços",
    description:
      "Entenda o que é facilities (facility management), diferença entre hard e soft services, vantagens para condomínios, imobiliárias e empresas em Curitiba e RMC, e como contratar.",
    keywords: "o que é facilities, facility management, hard services, soft services, manutenção predial curitiba",
    ogType: "website",
    schemas: [
      {
        ...serviceSchema(
          "O que é Facilities (Facility Management)",
          "/facilities/o-que-e-facilities",
          "Guia completo sobre facilities: definição, hard e soft services, contratos e garantias para Curitiba e RMC."
        ),
        serviceType: "Facility Management",
      },
      localBusiness,
    ],
  },
  {
    path: "/facilities/manutencao-predial-curitiba",
    title: "Manutenção Predial em Curitiba | Corretiva, Preventiva e Preditiva",
    description:
      "Manutenção predial em Curitiba e RMC para condomínios, imobiliárias e empresas. Elétrica, hidráulica, AC, CFTV, pintura e drywall com contrato mensal, NFS-e e garantia escrita.",
    keywords: "manutenção predial curitiba, manutenção predial preventiva, manutenção corretiva curitiba, empresa de manutenção predial",
    ogType: "website",
    schemas: [
      {
        ...serviceSchema(
          "Manutenção Predial em Curitiba",
          "/facilities/manutencao-predial-curitiba",
          "Manutenção predial corretiva, preventiva e preditiva em Curitiba e RMC com SLA, NFS-e e garantia escrita."
        ),
        serviceType: "Building Maintenance",
      },
      localBusiness,
    ],
  },
  {
    path: "/facilities/zeladoria-predial-curitiba",
    title: "Zeladoria Predial em Curitiba | Rotina, Pequenos Reparos e Relatório",
    description:
      "Zeladoria predial em Curitiba e RMC: inspeção diária, pequenos reparos, gestão de prestadores e relatório ao síndico. Pacotes flexíveis, NFS-e e SLA.",
    keywords: "zeladoria predial curitiba, zeladoria condomínio, zelador parceiro, gestão predial curitiba",
    ogType: "website",
    schemas: [
      {
        ...serviceSchema(
          "Zeladoria Predial em Curitiba",
          "/facilities/zeladoria-predial-curitiba",
          "Zeladoria predial em Curitiba e RMC com rotina operacional, pequenos reparos e relatório mensal ao síndico."
        ),
        serviceType: "Building Concierge and Caretaking",
      },
      localBusiness,
    ],
  },
  {
    path: "/garantias",
    title: "Garantias de 1, 3, 5, 10, 15 e 30 anos | Mestre dos Serviços Curitiba",
    description:
      "Tabela completa de garantias por categoria: reparos (1 ano), serviços técnicos (3 anos), instalações novas NBR 5410 (5 anos), revestimentos e climatização comercial (10 anos), impermeabilização NBR 15575 (15 anos) e estrutural com ART (30 anos). Inclui cláusula de manutenção preventiva.",
    keywords:
      "garantia de serviço, garantia eletricista curitiba, NBR 15575, garantia impermeabilização, garantia 10 anos comercial, manutenção preventiva obrigatória",
    ogType: "website",
    schemas: [localBusiness],
  },
);

// ---- Landing pública /cases-b2b (anonimizado por bairro + tipo) ----
PRERENDER_ROUTES.push({
  path: "/cases-b2b",
  title: "Cases B2B Anonimizados — Condomínios, Imobiliárias e Alto Padrão | Curitiba e SJP",
  description:
    "Cases B2B reais anonimizados por bairro e tipo de ativo: manutenção predial, PMOC, impermeabilização e reforma alto padrão em Curitiba e São José dos Pinhais. Filtre e abra chamado pré-preenchido.",
  keywords:
    "cases b2b curitiba, manutenção predial condomínio anonimizado, PMOC cases, imobiliária reforma",
  ogType: "website",
  schemas: [localBusiness],
});

// ---- Confirmação PMOC (noindex via manifest somente como rota conhecida) ----
PRERENDER_ROUTES.push({
  path: "/pmoc/verificar",
  title: "Confirmação do checklist PMOC | Mestre dos Serviços",
  description:
    "Confirme o opt-in (LGPD) e baixe o checklist PMOC completo (Lei 13.589/2018) para condomínios em Curitiba e RMC.",
  ogType: "website",
  schemas: [localBusiness],
});

// ---- Cases prediais (lista + páginas individuais) ----
PRERENDER_ROUTES.push({
  path: "/facilities/cases",
  title: "Cases de Manutenção Predial em Curitiba e São José dos Pinhais | Mestre dos Serviços",
  description:
    "Casos reais (antes/depois) de PMOC, impermeabilização, CFTV e reforma alto padrão em Curitiba e São José dos Pinhais. Escopo, prazo e garantia escrita.",
  keywords:
    "cases manutenção predial curitiba, antes e depois condomínio, PMOC sao jose dos pinhais",
  ogType: "website",
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE },
        { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
        { "@type": "ListItem", position: 3, name: "Cases prediais", item: `${SITE}/facilities/cases` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: CASES_PREDIAIS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE}/facilities/cases/${c.slug}`,
        name: c.titulo,
      })),
    },
    localBusiness,
  ],
});
for (const c of CASES_PREDIAIS) {
  const path = `/facilities/cases/${c.slug}`;
  PRERENDER_ROUTES.push({
    path,
    title: `${c.titulo} | Case Mestre dos Serviços`,
    description: c.resumo,
    keywords: `case ${c.cidade.toLowerCase()}, manutenção predial ${c.bairro.toLowerCase()}, ${c.segmento}`,
    ogType: "article",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE },
          { "@type": "ListItem", position: 2, name: "Facilities", item: `${SITE}/facilities` },
          { "@type": "ListItem", position: 3, name: "Cases", item: `${SITE}/facilities/cases` },
          { "@type": "ListItem", position: 4, name: c.titulo, item: `${SITE}${path}` },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: c.titulo,
        description: c.resumo,
        mainEntityOfPage: `${SITE}${path}`,
        image: DEFAULT_OG,
        datePublished: TODAY_ISO,
        dateModified: TODAY_ISO,
        author: { "@type": "Organization", name: "Mestre dos Serviços" },
        publisher: { "@id": `${SITE}/#organization` },
        locationCreated: { "@type": "Place", name: `${c.bairro}, ${c.cidade}` },
      },
      localBusiness,
    ],
  });
}

// ---- Garantias 15 / 30 anos + lead magnet PMOC ----
PRERENDER_ROUTES.push(
  {
    path: "/facilities/garantia-15-anos",
    title: "Garantia de 15 Anos (Impermeabilização NBR 15575) | Mestre dos Serviços Curitiba",
    description:
      "Garantia estendida de 15 anos para impermeabilização de lajes, terraços e revestimentos em Curitiba e RMC, conforme NBR 15575. Critérios, escopo por especialidade e FAQ — depende de contrato de manutenção preventiva.",
    keywords: "garantia 15 anos impermeabilização, NBR 15575, manutenção preventiva condomínio",
    schemas: [localBusiness],
  },
  {
    path: "/facilities/garantia-30-anos",
    title: "Garantia Estrutural de 30 Anos (NBR 15575) | Mestre dos Serviços Curitiba",
    description:
      "Garantia estrutural estendida de 30 anos via engenheiro civil parceiro (CREA-PR) com ART em Curitiba e RMC. Critérios, escopo e FAQ — exige contrato de manutenção preventiva ativo.",
    keywords: "garantia 30 anos estrutural, NBR 15575, ART engenheiro curitiba, reforço estrutural",
    schemas: [localBusiness],
  },
  {
    path: "/facilities/checklist-pmoc",
    title: "Checklist PMOC + Orçamento Rápido para Condomínios | Mestre dos Serviços",
    description:
      "Baixe o checklist de PMOC (Lei 13.589/2018) para condomínios em Curitiba e receba orçamento rápido de manutenção predial. Formulário com consentimento LGPD.",
    keywords: "checklist pmoc, lead magnet condomínio, pmoc curitiba, orçamento manutenção predial",
    schemas: [localBusiness],
  },
  {
    path: "/facilities/abrir-chamado",
    title: "Abrir Chamado B2B (Condomínio, Imobiliária, Empresa) | Mestre dos Serviços Curitiba",
    description:
      "Funil estruturado para abertura de chamado B2B em Curitiba e RMC: escopo, urgência, protocolo único e continuação no WhatsApp B2B dedicado. Para síndicos, imobiliárias, empresas e alto padrão.",
    keywords: "abrir chamado b2b, funil manutenção predial curitiba, ticket b2b condomínio, imobiliária facilities",
    schemas: [localBusiness],
  },
  {
    path: "/chamado/consulta",
    title: "Consultar Status do Chamado B2B | Mestre dos Serviços Curitiba",
    description:
      "Consulte o status do seu chamado B2B com o número de protocolo e o e-mail cadastrado. Atendimento de manutenção predial em Curitiba e RMC.",
    keywords: "consultar protocolo b2b, status chamado curitiba, suporte facilities",
    schemas: [localBusiness],
  },
);

// ---- Bairros de Montagem de Móveis (rotas /montagem-moveis-<bairro>-<cidade>) ----
const MONTAGEM_BAIRROS: { bairro: string; cityName: string; citySlug: string; slug: string }[] = [
  // Curitiba
  ...["Batel","Água Verde","Centro","Portão","Boqueirão","Santa Felicidade","Xaxim","Cajuru","Boa Vista","Bacacheri","Novo Mundo","Pinheirinho","Capão Raso","Sítio Cercado","CIC","Tatuquara","Uberaba","Bigorrilho","Cristo Rei","Mercês","Jardim Botânico","Cabral","Juvevê"].map((b) => ({
    bairro: b, cityName: "Curitiba", citySlug: "curitiba",
    slug: b.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  })).map((x) => ({ ...x, slug: x.slug === "cic" ? "cic" : x.slug })),
  // São José dos Pinhais
  ...[
    { bairro: "Centro", slug: "centro-sao-jose-dos-pinhais" },
    { bairro: "Afonso Pena", slug: "afonso-pena-sao-jose" },
    { bairro: "Guatupê", slug: "guatupe-sao-jose" },
    { bairro: "Cidade Jardim", slug: "cidade-jardim-sao-jose" },
    { bairro: "Boqueirão", slug: "boqueirao-sao-jose" },
    { bairro: "Cruzeiro", slug: "cruzeiro-sao-jose" },
    { bairro: "Pedro Moro", slug: "pedro-moro-sao-jose" },
    { bairro: "Ipê", slug: "ipe-sao-jose" },
    { bairro: "Colônia Rio Grande", slug: "colonia-rio-grande-sao-jose" },
    { bairro: "Aristocrata", slug: "aristocrata-sao-jose" },
  ].map((x) => ({ ...x, cityName: "São José dos Pinhais", citySlug: "sao-jose-dos-pinhais" })),
  // Colombo
  ...[
    { bairro: "Centro", slug: "centro-colombo" },
    { bairro: "Maracanã", slug: "maracana-colombo" },
    { bairro: "Atuba", slug: "atuba-colombo" },
    { bairro: "Roça Grande", slug: "roca-grande-colombo" },
    { bairro: "Osasco", slug: "osasco-colombo" },
    { bairro: "Palmital", slug: "palmital-colombo" },
    { bairro: "Guaraituba", slug: "guaraituba-colombo" },
    { bairro: "Alto Maracanã", slug: "alto-maracana-colombo" },
  ].map((x) => ({ ...x, cityName: "Colombo", citySlug: "colombo" })),
  // Pinhais
  ...[
    { bairro: "Centro", slug: "centro-pinhais" },
    { bairro: "Vargem Grande", slug: "vargem-grande-pinhais" },
    { bairro: "Weissópolis", slug: "weissopolis-pinhais" },
    { bairro: "Emiliano Perneta", slug: "emiliano-perneta-pinhais" },
    { bairro: "Estância Pinhais", slug: "estancia-pinhais" },
    { bairro: "Maria Antonieta", slug: "maria-antonieta-pinhais" },
    { bairro: "Vila Tarumã", slug: "vila-taruma-pinhais" },
  ].map((x) => ({ ...x, cityName: "Pinhais", citySlug: "pinhais" })),
  // Araucária
  ...[
    { bairro: "Centro", slug: "centro-araucaria" },
    { bairro: "Chapada", slug: "chapada-araucaria" },
    { bairro: "Iguaçu", slug: "iguacu-araucaria" },
    { bairro: "Costeira", slug: "costeira-araucaria" },
    { bairro: "Thomaz Coelho", slug: "thomaz-coelho-araucaria" },
    { bairro: "Cachoeira", slug: "cachoeira-araucaria" },
  ].map((x) => ({ ...x, cityName: "Araucária", citySlug: "araucaria" })),
  // Campo Largo
  ...[
    { bairro: "Centro", slug: "centro-campo-largo" },
    { bairro: "Ferraria", slug: "ferraria-campo-largo" },
    { bairro: "Rondinha", slug: "rondinha-campo-largo" },
    { bairro: "São Silvestre", slug: "sao-silvestre-campo-largo" },
    { bairro: "Jardim Bom Pastor", slug: "jardim-bom-pastor-campo-largo" },
  ].map((x) => ({ ...x, cityName: "Campo Largo", citySlug: "campo-largo" })),
];
for (const m of MONTAGEM_BAIRROS) {
  // Curitiba bairros: rota é /montagem-moveis-<slug>-curitiba; outros já incluem cidade no slug
  const fullPath =
    m.citySlug === "curitiba"
      ? `/montagem-moveis-${m.slug}-curitiba`
      : `/montagem-moveis-${m.slug}`;
  PRERENDER_ROUTES.push(
    bairroRoute({
      serviceName: "Montagem de móveis",
      bairro: m.bairro,
      cityName: m.cityName,
      citySlug: m.citySlug,
      path: fullPath,
    })
  );
}

// ---- Sobre serviços ----
const SOBRE_HUBS: { path: string; service: string }[] = [
  { path: "/sobre-eletrica", service: "Elétrica" },
  { path: "/sobre-hidraulica", service: "Hidráulica" },
  { path: "/sobre-pintura", service: "Pintura" },
  { path: "/sobre-marido-de-aluguel", service: "Marido de aluguel" },
  { path: "/sobre-informatica", service: "Informática" },
  { path: "/sobre-cftv", service: "CFTV" },
  { path: "/sobre-assistencia-tecnica", service: "Assistência técnica" },
];
for (const s of SOBRE_HUBS) {
  PRERENDER_ROUTES.push({
    path: s.path,
    title: `Sobre nosso serviço de ${s.service} em Curitiba | Mestre dos Serviços`,
    description: `Como funciona o serviço de ${s.service.toLowerCase()} da Mestre dos Serviços em Curitiba e região: equipe, garantia, prazos e diferenciais.`,
    schemas: [localBusiness],
  });
}

// ---- Hubs adicionais ----
PRERENDER_ROUTES.push(
  {
    path: "/locais",
    title: "Cidades e regiões atendidas | Mestre dos Serviços",
    description: "Veja todas as cidades e bairros atendidos por Mestre dos Serviços em Curitiba e região metropolitana.",
    schemas: [localBusiness],
  },
  {
    path: "/servicos",
    title: "Todos os serviços disponíveis | Mestre dos Serviços",
    description: "Lista completa de serviços técnicos: elétrica, hidráulica, pintura, informática, CFTV, montagem de móveis, assistência técnica e marido de aluguel.",
    schemas: [localBusiness],
  },
  {
    path: "/construcao",
    title: "Pequenas obras e reformas em Curitiba | Mestre dos Serviços",
    description: "Pedreiro, drywall, gesso, telhado e pequenas reformas em Curitiba e região metropolitana com orçamento sem compromisso.",
    schemas: [localBusiness],
  },
  {
    path: "/eletronicos",
    title: "Conserto de eletrônicos em Curitiba | Mestre dos Serviços",
    description: "Conserto de eletrônicos em Curitiba: TV, som, home theater, micro-ondas, cafeteira, aspirador, ferramentas e equipamentos diversos.",
    schemas: [localBusiness],
  },
  {
    path: "/termos-de-uso",
    title: "Termos de Uso | Mestre dos Serviços",
    description:
      "Termos de Uso do site Mestre dos Serviços: aceite, orçamento, propriedade intelectual e licença das fotos reais, publicidade identificada e limites de responsabilidade.",
    schemas: [localBusiness],
  },
  {
    path: "/sobre",
    title: "Sobre nós | Mestre dos Serviços — Curitiba e Região",
    description:
      "Conheça a Mestre dos Serviços: equipe técnica de Curitiba e Região Metropolitana, área de atuação, padrão editorial do conteúdo e regras de transparência comercial.",
    schemas: [localBusiness],
  },
  {
    path: "/politica-de-cookies-e-anuncios",
    title: "Política de Cookies e Anúncios | Mestre dos Serviços",
    description:
      "Quais cookies usamos, como funcionam os anúncios de terceiros (incluindo Google e cookie DART) e como recusar ou personalizar a publicidade exibida neste site.",
    schemas: [localBusiness],
  },
  {
    path: "/publicidade",
    title: "Publicidade e patrocínio | Mestre dos Serviços",
    description:
      "Anuncie no portal Mestre dos Serviços: formatos de anúncio, posições recomendadas, cobertura em Curitiba e RMC, regras editoriais e contato comercial.",
    schemas: [localBusiness],
  },
  {
    path: "/areas-atendidas",
    title: "Áreas atendidas: cidades e bairros | Mestre dos Serviços",
    description:
      "Mapa e lista completa das cidades e bairros atendidos em Curitiba e Região Metropolitana: elétrica, hidráulica, pintura, TI, CFTV e assistência técnica.",
    schemas: [localBusiness],
  },
  {
    path: "/termos-orcamento-pre-aprovado",
    title: "Termos de orçamento pré-aprovado | Mestre dos Serviços",
    description: "Termos da política de orçamento pré-aprovado, taxa de visita técnica e diagnóstico de eletrodomésticos. Conformidade com o CDC.",
    schemas: [localBusiness],
  },
);

// ---- Cidades e Bairros atendidos (SSG com BreadcrumbList + FAQPage + ItemList) ----
// Garante que Rich Results Test e crawlers que não executam JS leiam os schemas
// de cidades/bairros diretamente do HTML inicial.
PRERENDER_ROUTES.push(
  {
    path: "/cidades-atendidas",
    title: "Cidades atendidas em Curitiba e Região | Mestre dos Serviços",
    description:
      "Lista oficial das cidades atendidas por Mestre dos Serviços: Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara, com FAQ por região.",
    keywords:
      "cidades atendidas curitiba, região metropolitana, sao jose dos pinhais, pinhais, colombo, araucaria, campo largo",
    schemas: [
      localBusiness,
      buildCidadesBreadcrumb(),
      buildCidadesItemList(CIDADES_ATENDIDAS),
      buildCidadesFaqSchema(CIDADES_ATENDIDAS),
    ],
  },
  {
    path: "/bairros-atendidos",
    title: "Bairros atendidos em Curitiba e Região Metropolitana | Mestre dos Serviços",
    description:
      "Lista de bairros atendidos por Mestre dos Serviços em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara, com âncora única por bairro.",
    keywords:
      "bairros atendidos curitiba, bairros sao jose dos pinhais, bairros pinhais, bairros colombo",
    schemas: [
      localBusiness,
      buildBairrosBreadcrumb(),
      buildBairrosItemList(),
      buildBairrosFaqSchema(),
    ],
  },
);

// ---- Hub Nacional de Prestadores ----
PRERENDER_ROUTES.push({
  path: "/hub-prestadores",
  title: "Hub Nacional de Prestadores — serviços em todo o Brasil | Mestre dos Serviços",
  description:
    "Hub de prestadores credenciados para todo tipo de serviço, em todas as cidades do Brasil. Pessoa física ou empresa, com ou sem NF, à vista ou faturado. Orçamento pré-aprovado por WhatsApp.",
  keywords:
    "hub de prestadores, prestadores de serviços brasil, eletricista, encanador, mestre de obras, empreiteiro, manutenção predial, nota fiscal",
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Mestre dos Serviços — Hub Nacional de Prestadores",
      url: `${SITE}/hub-prestadores`,
      logo: `${SITE}/logo.jpg`,
      telephone: "+5541997452053",
      areaServed: { "@type": "Country", name: "Brasil" },
      contactPoint: [{
        "@type": "ContactPoint",
        telephone: "+5541997452053",
        contactType: "customer service",
        areaServed: "BR",
        availableLanguage: ["Portuguese"],
      }],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Hub Nacional de Prestadores",
      serviceType: ["Elétrica","Hidráulica","Pintura","Marido de Aluguel","Montagem de Móveis","Informática","CFTV","Assistência Técnica","Reformas","Empreitada","Projetos comerciais e industriais"],
      provider: { "@type": "Organization", name: "Mestre dos Serviços", url: SITE, telephone: "+5541997452053" },
      areaServed: { "@type": "Country", name: "Brasil" },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "BRL",
        lowPrice: "99.99",
        description: "A partir de R$ 99,99 por até 30 minutos. Atendimento via prestadores parceiros credenciados; valor varia conforme serviço, deslocamento, cidade, prestador e atividade.",
      },
      disambiguatingDescription: "Atendimento via prestadores parceiros credenciados em todo o Brasil. Pessoa física ou empresa, com ou sem NF, à vista ou faturado.",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Hub Nacional", item: `${SITE}/hub-prestadores` },
      ],
    },
  ],
});

// ---- Capitais BR (atendimento via parceiros) ----
for (const r of CAPITAIS_POR_REGIAO) {
  for (const c of r.capitais) {
    if (c.slug === "curitiba") continue; // já tem /curitiba próprio
    const path = `/capital/${c.slug}`;
    const url = `${SITE}${path}`;
    const description = `Eletricista, encanador, pintor, informática, montagem e CFTV em ${c.nome}/${c.uf} via prestadores parceiros credenciados. A partir de R$ 99,99 por até 30 minutos — valor varia por serviço, deslocamento, prestador e atividade.`;
    PRERENDER_ROUTES.push({
      path,
      title: `Serviços em ${c.nome} (${c.uf}) — Prestadores Parceiros | Mestre dos Serviços`,
      description,
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: `Mestre dos Serviços — ${c.nome}/${c.uf} (Parceiros)`,
          description,
          url,
          telephone: "+5541997452053",
          address: {
            "@type": "PostalAddress",
            addressLocality: c.nome,
            addressRegion: c.uf,
            addressCountry: "BR",
          },
          areaServed: { "@type": "City", name: c.nome, addressRegion: c.uf, addressCountry: "BR" },
          serviceType: ["Eletricista", "Encanador", "Pintor", "Marido de Aluguel", "Informática", "CFTV"],
          priceRange: NAP.priceRange,
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "99.99",
            description: "A partir de R$ 99,99 por até 30 minutos. Atendimento via prestadores parceiros credenciados; valor final depende de serviço, deslocamento, prestador e atividade.",
          },
          disambiguatingDescription: "Atendimento via prestadores parceiros credenciados. Valores podem variar conforme o parceiro local e a atividade.",
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Capitais", item: `${SITE}/locais` },
            { "@type": "ListItem", position: 3, name: c.nome, item: url },
          ],
        },
      ],
    });
  }
}

// Append blog articles automatically
for (const a of ARTICLES) {
  const url = `${SITE}/blog/${a.slug}`;
  const { published, modified } = getArticleDates(a);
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
        datePublished: published,
        dateModified: modified,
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

// ============================================================
// Auto-trim de meta titles (>70) e descriptions (>165)
// Reduz avisos do validador SEO sem perder palavras-chave.
// ============================================================
function smartTrim(text: string, max: number): string {
  if (!text || text.length <= max) return text;
  // Tenta cortar em separadores conhecidos, do mais à direita possível
  const seps = [" | ", " — ", " – ", " - "];
  for (const sep of seps) {
    const cut = text.lastIndexOf(sep, max);
    if (cut > Math.floor(max * 0.55)) return text.slice(0, cut).trim();
  }
  // Fallback: corte por palavra
  const slice = text.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(" ");
  return (lastSpace > Math.floor(max * 0.6) ? slice.slice(0, lastSpace) : slice).trim().replace(/[,;:.\-–—|]+$/, "") + "…";
}

for (const r of PRERENDER_ROUTES) {
  if (r.title && r.title.length > 70) r.title = smartTrim(r.title, 70);
  if (r.description && r.description.length > 165) r.description = smartTrim(r.description, 165);
}

export { SITE, DEFAULT_OG };

// ---- Hubs de blog programáticos: categoria × cidade ----
// Gera /blog/categoria/<slug> (já existente lógicamente) + /blog/categoria/<slug>/<cidade-slug>
// para indexação SEO com schema CollectionPage + LocalBusiness.
const BLOG_CITIES = ["curitiba", "sao-jose-dos-pinhais", "pinhais"];
const BLOG_CITIES_NAMES: Record<string, string> = {
  "curitiba": "Curitiba",
  "sao-jose-dos-pinhais": "São José dos Pinhais",
  "pinhais": "Pinhais",
};
for (const cat of getCategories()) {
  // Hub geral por categoria (sem cidade)
  PRERENDER_ROUTES.push({
    path: `/blog/categoria/${cat.slug}`,
    title: `${cat.name} — Artigos e dicas | Blog Mestre dos Serviços`,
    description: `Conteúdo especializado em ${cat.name.toLowerCase()} para Curitiba e região: ${cat.count} artigos com dicas práticas, preços e quando chamar um profissional.`,
    keywords: `${cat.name.toLowerCase()}, blog ${cat.name.toLowerCase()} curitiba, dicas ${cat.name.toLowerCase()}`,
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `${cat.name} — Blog Mestre dos Serviços`,
        url: `${SITE}/blog/categoria/${cat.slug}`,
        about: cat.name,
        inLanguage: "pt-BR",
      },
      localBusiness,
    ],
  });
  // Hubs por cidade (Curitiba, SJP, Pinhais)
  for (const citySlug of BLOG_CITIES) {
    const cityName = BLOG_CITIES_NAMES[citySlug];
    const city = CITIES.find((c) => c.slug === citySlug)!;
    PRERENDER_ROUTES.push({
      path: `/blog/categoria/${cat.slug}/${citySlug}`,
      title: `${cat.name} em ${cityName} — Dicas e profissionais | Mestre dos Serviços`,
      description: `Tudo sobre ${cat.name.toLowerCase()} em ${cityName}: artigos, preços de referência, sinais de alerta e quando chamar a Mestre dos Serviços. WhatsApp.`,
      keywords: `${cat.name.toLowerCase()} ${cityName.toLowerCase()}, dicas ${cat.name.toLowerCase()} ${cityName.toLowerCase()}, blog`,
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${cat.name} em ${cityName}`,
          url: `${SITE}/blog/categoria/${cat.slug}/${citySlug}`,
          about: { "@type": "Thing", name: `${cat.name} em ${cityName}` },
          inLanguage: "pt-BR",
          spatialCoverage: {
            "@type": "Place",
            name: cityName,
            geo: { "@type": "GeoCoordinates", latitude: city.lat, longitude: city.lng },
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: SITE },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
            { "@type": "ListItem", position: 3, name: cat.name, item: `${SITE}/blog/categoria/${cat.slug}` },
            { "@type": "ListItem", position: 4, name: cityName, item: `${SITE}/blog/categoria/${cat.slug}/${citySlug}` },
          ],
        },
        localBusiness,
      ],
    });
  }
}
// ---- 72 páginas locais bairro × serviço (manifesto SSG) ----
for (const bs of BAIRRO_SERVICOS) {
  const desc = `${bs.servicoLabel} no bairro ${bs.bairro}, ${bs.cidade}: atendimento rápido, orçamento sem compromisso e garantia escrita. WhatsApp. A partir de R$ 99,99.`;
  PRERENDER_ROUTES.push({
    path: bs.path,
    title: `${bs.servicoLabel} no ${bs.bairro} - ${bs.cidade} | Mestre dos Serviços`,
    description: desc.slice(0, 160),
    keywords: `${bs.servicoLabel.toLowerCase()} ${bs.bairro.toLowerCase()}, ${bs.servicoLabel.toLowerCase()} ${bs.cidade.toLowerCase()}, ${bs.servicoNome.toLowerCase()}`,
    ogType: "website",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
        "@id": `${SITE}${bs.path}#business`,
        name: `Mestre dos Serviços - ${bs.servicoLabel} ${bs.bairro}`,
        url: `${SITE}${bs.path}`,
        telephone: "+5541997452053",
        priceRange: NAP.priceRange,
        image: `${SITE}/og-image.jpg`,
        address: {
          "@type": "PostalAddress",
          addressLocality: bs.cidade,
          addressRegion: "PR",
          addressCountry: "BR",
          streetAddress: `Atendimento em domicílio - ${bs.bairro}`,
        },
        geo: { "@type": "GeoCoordinates", latitude: bs.cityLat, longitude: bs.cityLng },
        areaServed: { "@type": "Place", name: `${bs.bairro}, ${bs.cidade}` },
        openingHoursSpecification: [{
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
          opens: "07:00", closes: "22:00",
        }],
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "127" },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE },
          { "@type": "ListItem", position: 2, name: bs.cidade, item: `${SITE}/${bs.citySlug}` },
          { "@type": "ListItem", position: 3, name: `${bs.servicoLabel} - ${bs.bairro}`, item: `${SITE}${bs.path}` },
        ],
      },
    ],
  });
}

// ---- Combos /tecnicos/:servico/:bairro-cidade (espelha sitemap-tecnicos-bairros.xml) ----
const TECNICOS_COMBO_SERVICOS: { slug: string; label: string }[] = [
  { slug: "marido-de-aluguel", label: "Marido de aluguel" },
  { slug: "eletrica", label: "Eletricista" },
  { slug: "hidraulica", label: "Encanador" },
  { slug: "montagem-moveis", label: "Montagem de móveis" },
  { slug: "pintura", label: "Pintor" },
];
const TECNICOS_COMBO_BAIRROS: { slug: string; nome: string; citySlug: string; cityName: string }[] = [
  { slug: "centro", nome: "Centro", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "batel", nome: "Batel", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "agua-verde", nome: "Água Verde", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "bigorrilho", nome: "Bigorrilho", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "boa-vista", nome: "Boa Vista", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "cabral", nome: "Cabral", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "juveve", nome: "Juvevê", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "portao", nome: "Portão", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "santa-felicidade", nome: "Santa Felicidade", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "ecoville", nome: "Ecoville", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "alto-da-gloria", nome: "Alto da Glória", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "cristo-rei", nome: "Cristo Rei", citySlug: "curitiba", cityName: "Curitiba" },
];
for (const s of TECNICOS_COMBO_SERVICOS) {
  for (const b of TECNICOS_COMBO_BAIRROS) {
    const route = bairroRoute({
      serviceName: s.label,
      bairro: b.nome,
      cityName: b.cityName,
      citySlug: b.citySlug,
      path: `/tecnicos/${s.slug}/${b.slug}-${b.citySlug}`,
    });
    // Diferencia do hub /bairro e /local para evitar canibalização de title/description
    route.title = `${s.label} credenciado no ${b.nome} - ${b.cityName} | Agenda e orçamento`;
    route.description = `Encontre ${s.label.toLowerCase()} credenciado no ${b.nome}, ${b.cityName}: perfil do profissional, escopo do chamado, orçamento por WhatsApp antes da execução e garantia de 90 dias na mão de obra.`;
    PRERENDER_ROUTES.push(route);
  }
}

// ---- Ondas 3S–3U: rotas empresariais / técnicas (prerender + sitemap) ----
PRERENDER_ROUTES.push(
  service(
    "Montagem de PC sob medida",
    "/servicos/montagem-de-pc",
    "Montagem de PC em Curitiba com peças do cliente ou lista aprovada: checagem de compatibilidade, cable management, BIOS, drivers e testes de estabilidade.",
  ),
  service(
    "Suporte técnico de informática",
    "/suporte-tecnico",
    "Suporte técnico para computadores, notebooks e redes em Curitiba e região: diagnóstico, correção de falhas e atendimento presencial ou remoto.",
  ),
  service(
    "Rede e Wi-Fi",
    "/rede-wifi",
    "Projeto e correção de rede cabeada e Wi-Fi em Curitiba e região: cobertura, roteadores, pontos de rede, VLAN simples e testes de desempenho.",
  ),
  service(
    "Backup de dados",
    "/backup-dados",
    "Rotina de backup para computadores e servidores em Curitiba: cópia local e em nuvem, verificação periódica e testes de restauração documentados.",
  ),
  service(
    "Manutenção preventiva para empresas",
    "/servicos/manutencao-preventiva-empresas",
    "Manutenção preventiva de parque de TI em Curitiba e RMC: limpeza, atualização, inventário de equipamentos e relatório técnico por visita.",
  ),
  service(
    "Assistência técnica para empresas",
    "/assistencia-tecnica-empresas-curitiba",
    "Assistência técnica de TI para empresas em Curitiba: computadores, notebooks, redes e periféricos com atendimento presencial e escopo por chamado.",
    "Curitiba",
  ),
  service(
    "Atendimento técnico remoto",
    "/atendimento-remoto",
    "Atendimento remoto com autorização do cliente para falhas de software, configuração e suporte guiado. Quando o problema é físico, seguimos para o presencial.",
  ),
  {
    path: "/servicos/montagem-de-pc/como-funciona",
    title: "Como funciona a montagem de PC | Mestre dos Serviços",
    description:
      "Etapas da montagem de PC em Curitiba: conferência de peças, compatibilidade, montagem, BIOS e drivers, testes de estabilidade e entrega com garantias separadas.",
    keywords: "como funciona montagem de pc, montar computador curitiba, teste de estabilidade pc",
    ogType: "website",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Como funciona a montagem de PC",
        url: `${SITE}/servicos/montagem-de-pc/como-funciona`,
        isPartOf: { "@id": `${SITE}/#organization` },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE },
          { "@type": "ListItem", position: 2, name: "Montagem de PC", item: `${SITE}/servicos/montagem-de-pc` },
          { "@type": "ListItem", position: 3, name: "Como funciona", item: `${SITE}/servicos/montagem-de-pc/como-funciona` },
        ],
      },
      localBusiness,
    ],
  },
  {
    path: "/seguranca-dos-dados",
    title: "Segurança dos dados no atendimento técnico | Mestre dos Serviços",
    description:
      "Página institucional: como tratamos dados durante atendimentos técnicos em Curitiba — responsabilidades do cliente, do técnico e de fornecedores, senhas e acesso remoto.",
    keywords: "segurança dos dados atendimento técnico, acesso remoto seguro, responsabilidade dados curitiba",
    ogType: "website",
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Segurança dos dados",
        url: `${SITE}/seguranca-dos-dados`,
        isPartOf: { "@id": `${SITE}/#organization` },
      },
      localBusiness,
    ],
  },
);

// ---- Conserto de monitor (rota dedicada com FAQPage) ----
PRERENDER_ROUTES.push({
  path: "/servicos/conserto-monitor",
  title: "Conserto de Monitor em Curitiba | Diagnóstico R$ 99,99",
  description:
    "Conserto de monitor em Curitiba e região: não liga, sem imagem, piscando ou com manchas. Diagnóstico a partir de R$ 99,99, abatido no reparo aprovado.",
  keywords:
    "conserto de monitor curitiba, monitor não liga, monitor sem imagem, assistência monitor curitiba",
  ogType: "website",
  schemas: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Conserto de monitor",
      serviceType: "Conserto e manutenção de monitores",
      url: `${SITE}/servicos/conserto-monitor`,
      areaServed: "Curitiba e Região Metropolitana",
      provider: { "@id": `${SITE}/#organization` },
      offers: {
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          price: "99.99",
          priceCurrency: "BRL",
          valueAddedTaxIncluded: true,
          description: "Diagnóstico técnico de até 30 minutos, abatido no reparo aprovado.",
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE },
        { "@type": "ListItem", position: 2, name: "Serviços", item: `${SITE}/servicos` },
        {
          "@type": "ListItem",
          position: 3,
          name: "Conserto de monitor",
          item: `${SITE}/servicos/conserto-monitor`,
        },
      ],
    },
    localBusiness,
  ],
});

// Pós-processamento final: aplica auto-trim em TODAS as rotas (incluindo /local/*)
for (const r of PRERENDER_ROUTES) {
  if (r.title && r.title.length > 70) r.title = smartTrim(r.title, 70);
  if (r.description && r.description.length > 165) r.description = smartTrim(r.description, 165);
}

/**
 * Garantia de cobertura: toda rota (exceto a home) publica um BreadcrumbList.
 * Rotas que já declaram o próprio breadcrumb são preservadas; as demais
 * recebem uma trilha derivada do path.
 */
const hasBreadcrumb = (schemas: Array<Record<string, unknown>> = []): boolean =>
  JSON.stringify(schemas).includes('"BreadcrumbList"');

const titleCase = (segment: string) =>
  segment
    .split("-")
    .map((w) => (w.length > 2 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(" ");

for (const r of PRERENDER_ROUTES) {
  if (r.path === "/" || hasBreadcrumb(r.schemas)) continue;
  const segments = r.path.split("/").filter(Boolean);
  const itemListElement: Record<string, unknown>[] = [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
  ];
  let acc = "";
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    itemListElement.push({
      "@type": "ListItem",
      position: i + 2,
      name: titleCase(decodeURIComponent(seg)),
      item: `${SITE}${acc}`,
    });
  });
  r.schemas = [
    ...(r.schemas ?? []),
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement },
  ];
}
