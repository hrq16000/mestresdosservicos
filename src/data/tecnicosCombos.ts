// Top 5 serviços × top 12 bairros (Curitiba) = 60 combos enxutos para SEO local.
export interface ServicoInfo {
  slug: string;
  name: string;
  pillarHref: string;
  description: string;
  bullets: string[];
}

export const TECNICOS_SERVICOS: Record<string, ServicoInfo> = {
  "marido-de-aluguel": {
    slug: "marido-de-aluguel",
    name: "Marido de Aluguel",
    pillarHref: "/marido-de-aluguel",
    description: "Pequenos reparos sob demanda: prateleiras, suportes, vazamentos pontuais, instalação de luminárias, fixação de TV.",
    bullets: [
      "Fixação de TV, prateleiras e quadros",
      "Pequenos reparos elétricos e hidráulicos",
      "Instalação de luminárias e suportes",
      "Montagem de móveis simples e ajustes",
      "Vedação de silicone, troca de vedação e dobradiças",
    ],
  },
  eletrica: {
    slug: "eletrica",
    name: "Eletricista",
    pillarHref: "/eletrica",
    description: "Eletricista profissional para instalação e reparo: tomadas, disjuntores, fiação, quadros e iluminação.",
    bullets: [
      "Instalação de tomadas, interruptores e luminárias",
      "Troca de disjuntores e quadro de distribuição",
      "Reparo de curto-circuito e fiação queimada",
      "Instalação de chuveiro e ar-condicionado",
      "Manutenção elétrica preventiva",
    ],
  },
  hidraulica: {
    slug: "hidraulica",
    name: "Encanador",
    pillarHref: "/hidraulica",
    description: "Encanador para vazamentos, desentupimento, troca de louças, registros e reparos hidráulicos no geral.",
    bullets: [
      "Conserto de vazamentos visíveis e ocultos",
      "Desentupimento de pia, ralo e vaso",
      "Instalação de torneiras, registros e válvulas",
      "Troca de louças sanitárias e duchas",
      "Reparo de coluna, sifão e caixa acoplada",
    ],
  },
  "montagem-moveis": {
    slug: "montagem-moveis",
    name: "Montagem de Móveis",
    pillarHref: "/montagem-moveis",
    description: "Montador profissional para móveis Tok&Stok, Mobly, MadeiraMadeira, IKEA e planejados.",
    bullets: [
      "Montagem de guarda-roupa, cama e cômoda",
      "Montagem de mesa, escrivaninha e estante",
      "Móveis Tok&Stok, Mobly, MadeiraMadeira e IKEA",
      "Planejados sob medida",
      "Desmontagem para mudança",
    ],
  },
  pintura: {
    slug: "pintura",
    name: "Pintor",
    pillarHref: "/pintura",
    description: "Pintor residencial para interiores, fachadas, retoques e textura. Suvinil, Coral, Sherwin-Williams.",
    bullets: [
      "Pintura interna e externa residencial",
      "Pintura de fachada e muro",
      "Massa corrida, gesso e textura",
      "Retoque pontual e troca de cor",
      "Preparação de superfície e lixamento",
    ],
  },
};

export interface BairroInfo {
  slug: string;
  name: string;
  citySlug: string;
  cityName: string;
}

export const TECNICOS_BAIRROS: BairroInfo[] = [
  { slug: "centro", name: "Centro", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "batel", name: "Batel", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "agua-verde", name: "Água Verde", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "bigorrilho", name: "Bigorrilho", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "boa-vista", name: "Boa Vista", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "cabral", name: "Cabral", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "juveve", name: "Juvevê", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "portao", name: "Portão", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "santa-felicidade", name: "Santa Felicidade", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "ecoville", name: "Ecoville", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "alto-da-gloria", name: "Alto da Glória", citySlug: "curitiba", cityName: "Curitiba" },
  { slug: "cristo-rei", name: "Cristo Rei", citySlug: "curitiba", cityName: "Curitiba" },
];

export const tecnicosCombos = (): { servicoSlug: string; bairroSlug: string }[] => {
  const out: { servicoSlug: string; bairroSlug: string }[] = [];
  for (const s of Object.values(TECNICOS_SERVICOS)) {
    for (const b of TECNICOS_BAIRROS) {
      out.push({ servicoSlug: s.slug, bairroSlug: `${b.slug}-${b.citySlug}` });
    }
  }
  return out;
};
