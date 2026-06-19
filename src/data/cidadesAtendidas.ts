/**
 * Dados estruturais das cidades atendidas — fonte única usada por
 * `src/pages/CidadesAtendidas.tsx` (render) e por `src/seo/routesManifest.ts`
 * (prerender SSG dos schemas BreadcrumbList / FAQPage / ItemList).
 * Evita drift entre o conteúdo exibido e o JSON-LD servido no HTML inicial.
 */
export type CidadeAtendida = {
  name: string;
  slug: string;
  href: string;
  state: string;
  population: string;
  seo: string;
  highlights: string[];
  topNeighborhoods: string[];
  faq?: { q: string; a: string }[];
};

export const CIDADES_ATENDIDAS: CidadeAtendida[] = [
  {
    name: "Curitiba",
    slug: "curitiba",
    href: "/curitiba",
    state: "PR",
    population: "~1,8 milhão de habitantes",
    seo:
      "Atendimento técnico em Curitiba desde 1999: eletricista, encanador, marido de aluguel, pintor, TI e CFTV nos 75 bairros oficiais, do Centro ao Tatuquara, do Batel ao CIC, da Santa Felicidade ao Boqueirão. Equipe própria com nota fiscal, garantia de 90 dias e atendimento no mesmo dia para emergências (vazamento, queda de energia, porta travada).",
    highlights: ["75 bairros oficiais", "Plantão 24h em emergências", "Convênio com condomínios"],
    topNeighborhoods: ["Batel", "Água Verde", "Centro", "Boqueirão", "Santa Felicidade", "Portão", "Cajuru", "Bigorrilho"],
    faq: [
      { q: "Vocês atendem em quais bairros de Curitiba?", a: "Atendemos todos os 75 bairros oficiais de Curitiba, com prioridade para Batel, Água Verde, Centro, Boqueirão, Santa Felicidade, Portão e CIC." },
      { q: "Qual o tempo de atendimento em Curitiba?", a: "Para emergências (vazamento, queda de energia) atendemos no mesmo dia. Para serviços agendados, normalmente em até 24 horas." },
    ],
  },
  {
    name: "São José dos Pinhais",
    slug: "sao-jose-dos-pinhais",
    href: "/sao-jose-dos-pinhais",
    state: "PR",
    population: "~330 mil habitantes",
    seo:
      "Serviços técnicos em São José dos Pinhais (SJP) com atendimento rápido no Centro, Afonso Pena, Guatupê, Cidade Jardim, Borda do Campo, Aeroporto e bairros próximos ao Contorno Sul. Eletricista, encanador, marido de aluguel, pintor, suporte de TI e instalação de CFTV com orçamento sem custo pelo WhatsApp e visita técnica abatida 100% se o serviço for aprovado.",
    highlights: ["Cobertura SJP + região do Aeroporto", "Atendimento empresarial e residencial", "Rota integrada com Curitiba"],
    topNeighborhoods: ["Centro SJP", "Afonso Pena", "Guatupê", "Cidade Jardim", "Borda do Campo", "Boqueirão SJP"],
    faq: [
      { q: "Atendem o entorno do Aeroporto Afonso Pena?", a: "Sim. Cobrimos Afonso Pena, Cidade Jardim, Borda do Campo e bairros próximos ao Contorno Sul e ao Aeroporto." },
    ],
  },
  {
    name: "Pinhais",
    slug: "pinhais",
    href: "/pinhais",
    state: "PR",
    population: "~135 mil habitantes",
    seo:
      "Em Pinhais atendemos Centro, Weissópolis, Atuba, Jardim Karla, Maria Antonieta e Vila Amélia com a mesma equipe que cobre Curitiba e Colombo. Reparos elétricos, hidráulica, instalação de chuveiros, troca de disjuntores, CFTV e pequenos serviços residenciais (marido de aluguel) para casas, sobrados e condomínios, com garantia de 90 dias.",
    highlights: ["Resposta em até 24h", "Equipe que cobre toda a região", "Pacotes para condomínios"],
    topNeighborhoods: ["Centro Pinhais", "Weissópolis", "Atuba", "Jardim Karla", "Maria Antonieta"],
    faq: [
      { q: "O atendimento em Pinhais é o mesmo de Curitiba?", a: "Sim, a mesma equipe atende Curitiba, Pinhais e Colombo — sem cobrança adicional de deslocamento para os bairros centrais." },
    ],
  },
  {
    name: "Colombo",
    slug: "colombo",
    href: "/colombo",
    state: "PR",
    population: "~245 mil habitantes",
    seo:
      "Atendemos Colombo (Centro, Maracanã, Atuba, Osasco, Guaraituba e São Gabriel) com técnicos que já atuam diariamente na divisa com Curitiba. Serviços de eletricista, encanador, pintor, marido de aluguel, montagem de móveis e suporte de TI com orçamento gratuito pelo WhatsApp e visita técnica de R$ 99,99 — totalmente abatida se o serviço for aprovado.",
    highlights: ["Cobertura Centro e Maracanã", "Atendimento rápido na divisa com Curitiba"],
    topNeighborhoods: ["Centro", "Maracanã", "Atuba", "Osasco", "Guaraituba"],
  },
  {
    name: "Araucária",
    slug: "araucaria",
    href: "/araucaria",
    state: "PR",
    population: "~140 mil habitantes",
    seo:
      "Em Araucária atendemos Centro, Iguaçu, Capela Velha, Costeira e Tindiquera, com foco em residencial, indústria leve e comércio. Manutenção elétrica, hidráulica, CFTV, suporte de TI e marido de aluguel com nota fiscal e atendimento no mesmo dia para urgências.",
    highlights: ["Atendimento industrial e residencial", "Rota próxima ao CIC"],
    topNeighborhoods: ["Centro", "Iguaçu", "Capela Velha", "Costeira", "Tindiquera"],
  },
  {
    name: "Campo Largo",
    slug: "campo-largo",
    href: "/campo-largo",
    state: "PR",
    population: "~135 mil habitantes",
    seo:
      "Campo Largo conta com atendimento de eletricista, encanador, pintor e técnico de informática nos bairros Centro, Cercadinho, Cohapar, Jardim Alvorada e Rondinha. Ideal para casas, chácaras e pequenos comércios — orçamento gratuito pelo WhatsApp e visita técnica R$ 99,99 abatida do serviço.",
    highlights: ["Atendimento em chácaras e residências", "Equipe integrada à Curitiba"],
    topNeighborhoods: ["Centro", "Cercadinho", "Cohapar", "Jardim Alvorada"],
  },
  {
    name: "Piraquara",
    slug: "piraquara",
    href: "/piraquara",
    state: "PR",
    population: "~115 mil habitantes",
    seo:
      "Piraquara é atendida em rotas conjuntas com Pinhais e São José dos Pinhais — Centro, Vila Macedo, Guarituba e Roça Velha — para serviços de elétrica, hidráulica, marido de aluguel e instalação de câmeras CFTV.",
    highlights: ["Rota integrada com Pinhais e SJP", "Atendimento residencial e condomínios"],
    topNeighborhoods: ["Centro", "Vila Macedo", "Guarituba", "Roça Velha"],
  },
];
