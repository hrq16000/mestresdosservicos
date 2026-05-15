// Conteúdo único por cidade para enriquecer páginas /curitiba, /pinhais etc.
// Foco SEO: intro >220 palavras, FAQs específicas, depoimentos com nome do bairro,
// preços de referência e cross-link para serviços + cidades vizinhas.

export type CityProfile = {
  city: string;
  slug: string;
  state: string;
  uf: string;
  population?: string;
  introTitle: string;
  introBody: string[]; // parágrafos
  highlights: { label: string; value: string }[];
  topServices: { title: string; href: string; from: string; note: string }[];
  testimonials: { name: string; neighborhood: string; service: string; quote: string }[];
  faq: { q: string; a: string }[];
  nearby: { city: string; href: string }[];
};

const COMMON_SERVICES = (slug: string) => [
  { title: "Eletricista 24h", href: "/eletrica", from: "R$ 99,99", note: "diagnóstico, troca de disjuntor, fiação e tomadas" },
  { title: "Encanador / Hidráulica", href: "/hidraulica", from: "R$ 99,99", note: "vazamentos, desentupimento, troca de registros" },
  { title: "Marido de Aluguel", href: "/marido-de-aluguel", from: "R$ 99,99", note: "pequenos reparos, fixações, prateleiras, suportes" },
  { title: "Montagem de Móveis", href: `/montagem-moveis-${slug}`, from: "R$ 120,00", note: "guarda-roupas, cozinhas planejadas, escritório" },
  { title: "Pintura residencial", href: "/pintura", from: "Sob orçamento", note: "ambientes, fachadas, reparos finos" },
  { title: "TI & Informática", href: "/informatica", from: "R$ 120,00", note: "redes, formatação, backup e impressoras" },
  { title: "CFTV & Câmeras", href: "/cftv", from: "R$ 250,00 + equipamento", note: "instalação, manutenção e visualização remota" },
  { title: "Conserto de Eletrônicos", href: "/eletronicos", from: "R$ 90,00 (diagnóstico)", note: "TV, placas, fontes, áudio, vídeo" },
];

const NEARBY_ALL = [
  { city: "Curitiba", href: "/curitiba", slug: "curitiba" },
  { city: "São José dos Pinhais", href: "/sao-jose-dos-pinhais", slug: "sao-jose-dos-pinhais" },
  { city: "Pinhais", href: "/pinhais", slug: "pinhais" },
  { city: "Colombo", href: "/colombo", slug: "colombo" },
  { city: "Araucária", href: "/araucaria", slug: "araucaria" },
  { city: "Campo Largo", href: "/campo-largo", slug: "campo-largo" },
  { city: "Piraquara", href: "/piraquara", slug: "piraquara" },
];

const nearbyFor = (slug: string) => NEARBY_ALL.filter((n) => n.slug !== slug).slice(0, 6).map(({ city, href }) => ({ city, href }));

const baseFAQ = (city: string) => [
  {
    q: `Qual o preço de um marido de aluguel em ${city}?`,
    a: `O serviço começa em R$ 99,99 para reparos rápidos de até 30 minutos. Acima disso, calculamos por hora ou pacote, sempre com orçamento aprovado antes da execução. Em caso de visita técnica, o diagnóstico é R$ 90,00 — abatido do total se o serviço for aprovado.`,
  },
  {
    q: `Vocês atendem em ${city} no mesmo dia?`,
    a: `Sim, na maior parte dos bairros conseguimos agendar para o mesmo dia ou em até 24 horas, dependendo da demanda e da urgência. Atendimentos emergenciais (vazamento, queda de energia, porta travada) têm prioridade.`,
  },
  {
    q: `Trabalham com nota fiscal em ${city}?`,
    a: `Sim. Emitimos nota fiscal eletrônica para pessoa física ou jurídica, com possibilidade de faturamento corporativo mediante análise. Atendemos condomínios, imobiliárias, comércios e indústrias.`,
  },
  {
    q: `Qual a garantia dos serviços executados em ${city}?`,
    a: `Toda mão-de-obra tem garantia mínima de 90 dias contra defeito de execução, conforme o Código de Defesa do Consumidor. Peças e equipamentos seguem a garantia do fabricante.`,
  },
  {
    q: `Como funciona o pagamento?`,
    a: `Aceitamos PIX, cartão (à vista ou parcelado), dinheiro e boleto/faturado para empresas. O pagamento só é cobrado após a conclusão e aprovação do serviço.`,
  },
  {
    q: `Atendem condomínios e empresas em ${city}?`,
    a: `Sim. Temos rotina com síndicos, administradoras e gestores prediais — manutenção preventiva, plantão, contrato anual e atendimento sob demanda. Solicite um plano sob medida pelo WhatsApp.`,
  },
];

export const CITY_PROFILES: Record<string, CityProfile> = {
  curitiba: {
    city: "Curitiba",
    slug: "curitiba",
    state: "Paraná",
    uf: "PR",
    population: "~1,8 milhão",
    introTitle: "Marido de Aluguel e técnicos profissionais em Curitiba — atendimento desde 1999",
    introBody: [
      "Curitiba é a capital onde tudo começou para o Mestre dos Serviços. Há mais de duas décadas atendemos famílias, condomínios, comércios e indústrias da capital paranaense — do Centro ao Tatuquara, do Batel ao CIC, da Santa Felicidade ao Boqueirão. Nossa equipe própria conhece o trânsito, a topografia, os padrões construtivos dos bairros e as exigências da Copel, da Sanepar e da Prefeitura.",
      "Resolvemos pequenos reparos do dia a dia (a clássica torneira pingando, a tomada que parou, a porta que travou) e também serviços técnicos avançados: instalação de quadros elétricos, projeto e instalação de CFTV em condomínios, montagem de cozinhas planejadas, manutenção de ar-condicionado, suporte de TI corporativo e conserto de eletrônicos premium. Tudo com orçamento prévio, garantia mínima de 90 dias e nota fiscal.",
      "Bairros nobres como Batel, Ecoville, Champagnat, Bigorrilho, Juvevê e Cabral exigem acabamento impecável e respeito a regras de condomínio — algo que treinamos diariamente. Já em bairros de alta densidade como Sítio Cercado, CIC, Pinheirinho, Cajuru e Boqueirão, focamos em rapidez no diagnóstico e custo justo. Onde o cliente estiver em Curitiba, o Mestre dos Serviços chega.",
    ],
    highlights: [
      { label: "Atendimento desde", value: "1999" },
      { label: "Bairros cobertos", value: "75 bairros oficiais" },
      { label: "Tempo médio de chegada", value: "60–120 min em emergências" },
      { label: "Garantia mão-de-obra", value: "90 dias (CDC)" },
    ],
    topServices: COMMON_SERVICES("curitiba"),
    testimonials: [
      { name: "Ana C.", neighborhood: "Batel", service: "Marido de aluguel", quote: "Chegaram no horário, instalaram 4 prateleiras e ainda revisaram a fiação do escritório. Pagamento por PIX e nota fiscal na hora." },
      { name: "Roberto M.", neighborhood: "Santa Felicidade", service: "Eletricista", quote: "Quadro elétrico antigo, disjuntores desarmando todo dia. Trocaram tudo, organizaram e me explicaram como evitar sobrecarga. Profissionalismo." },
      { name: "Síndico — Cond. Champagnat", neighborhood: "Bigorrilho", service: "CFTV", quote: "Instalação de 12 câmeras com acesso remoto e plano de manutenção. Atendem chamados em até 24h." },
    ],
    faq: [
      ...baseFAQ("Curitiba"),
      { q: "Atendem o Centro de Curitiba e região comercial?", a: "Sim. Temos rotina com lojas, escritórios e prédios comerciais do Centro, Rebouças, São Francisco, Alto da XV e Batel. Plantão noturno mediante agendamento." },
      { q: "Fazem instalação de ar-condicionado split em apartamentos no Ecoville e Bigorrilho?", a: "Sim, com infraestrutura, suporte, vácuo e PMOC para condomínios. Trabalhamos com as principais marcas (LG, Samsung, Midea, Daikin, Fujitsu)." },
    ],
    nearby: nearbyFor("curitiba"),
  },
  "sao-jose-dos-pinhais": {
    city: "São José dos Pinhais",
    slug: "sao-jose-dos-pinhais",
    state: "Paraná",
    uf: "PR",
    population: "~330 mil",
    introTitle: "Mestre dos Serviços em São José dos Pinhais (SJP) — equipe própria na RM de Curitiba",
    introBody: [
      "São José dos Pinhais é a segunda maior cidade da Região Metropolitana de Curitiba e uma das que mais cresce em loteamentos residenciais, condomínios horizontais e parques industriais. Atendemos a cidade inteira — do Centro à Afonso Pena, do Aristocrata ao Boneca do Iguaçu, passando por Pedro Moro, Cidade Jardim, Cruzeiro e os bairros próximos ao Aeroporto Afonso Pena.",
      "Em SJP, o nosso forte é a velocidade de chegada e a rotina com condomínios e empresas das áreas industriais (Renault, Audi, BRF e fornecedores). Para o público residencial, somos referência em marido de aluguel, instalação elétrica nova (loteamentos), troca de chuveiros, instalação de cozinhas planejadas e segurança eletrônica — câmeras, alarmes e cercas elétricas.",
      "A cidade tem características próprias: muito imóvel novo (acabamentos delicados), bairros consolidados com fiação antiga (atenção redobrada à NBR 5410) e regiões industriais com demandas específicas (energia trifásica, automação básica, manutenção predial). Adaptamos nosso atendimento para cada perfil.",
    ],
    highlights: [
      { label: "Cobertura", value: "Centro, Afonso Pena, Aristocrata, Pedro Moro, Boneca do Iguaçu +28" },
      { label: "Especialidade local", value: "Condomínios, indústria leve e novos loteamentos" },
      { label: "Tempo médio de chegada", value: "60–90 min em bairros centrais" },
      { label: "Garantia mão-de-obra", value: "90 dias (CDC)" },
    ],
    topServices: COMMON_SERVICES("sao-jose-dos-pinhais"),
    testimonials: [
      { name: "Carla S.", neighborhood: "Afonso Pena", service: "Hidráulica", quote: "Vazamento atrás da pia da cozinha, vieram no mesmo dia. Resolveram em 40 minutos e trocaram um registro que estava ruim. Cobrança justa." },
      { name: "Marcos T.", neighborhood: "Aristocrata", service: "Marido de aluguel", quote: "Lista grande de pendências do apartamento novo. Combinaram tudo por WhatsApp, vieram com as ferramentas certas e fizeram em uma manhã." },
      { name: "Eduardo P.", neighborhood: "Pedro Moro", service: "CFTV", quote: "4 câmeras instaladas com acesso pelo celular. Explicaram tudo direitinho." },
    ],
    faq: [
      ...baseFAQ("São José dos Pinhais"),
      { q: "Atendem na região do Aeroporto Afonso Pena e bairros próximos?", a: "Sim. Trabalhamos em Águas Belas, Costeira, Cidade Jardim e bairros vizinhos ao aeroporto, incluindo hotéis e empresas do entorno." },
      { q: "Fazem manutenção predial em condomínios de SJP?", a: "Sim. Manutenção elétrica, hidráulica, pintura de áreas comuns, CFTV e interfonia, com plano mensal ou sob demanda. Solicite um orçamento personalizado." },
    ],
    nearby: nearbyFor("sao-jose-dos-pinhais"),
  },
  pinhais: {
    city: "Pinhais",
    slug: "pinhais",
    state: "Paraná",
    uf: "PR",
    population: "~135 mil",
    introTitle: "Marido de Aluguel e técnicos em Pinhais — RM de Curitiba",
    introBody: [
      "Pinhais é a menor cidade em extensão do Paraná, mas uma das mais densas — o que torna o atendimento rápido e eficiente. Cobrimos todo o município: Centro, Estância Pinhais, Vargem Grande, Emiliano Perneta, Weissópolis, Maria Antonieta e Vila Tarumã. Para o cliente, isso significa profissional disponível em poucos minutos para emergências de elétrica e hidráulica.",
      "A cidade combina um perfil residencial consolidado (casas e sobrados das décadas de 80/90 que pedem revisão de fiação, troca de quadros e atualização hidráulica) com edifícios novos no Centro e na Estância. Nossa equipe está acostumada com os dois mundos: troca segura em padrões antigos e acabamento fino em apartamentos novos.",
      "Atendemos também o comércio e pequenas indústrias da região da BR-116 e da Rodovia João Leopoldo Jacomel. Plano de manutenção mensal disponível para condomínios, escolas, comércios e clínicas.",
    ],
    highlights: [
      { label: "Cobertura", value: "100% do município" },
      { label: "Tempo médio de chegada", value: "30–60 min em emergências" },
      { label: "Especialidade local", value: "Atualização elétrica em casas antigas + obras novas" },
      { label: "Garantia mão-de-obra", value: "90 dias (CDC)" },
    ],
    topServices: COMMON_SERVICES("pinhais"),
    testimonials: [
      { name: "Patrícia L.", neighborhood: "Estância Pinhais", service: "Eletricista", quote: "Quadro novo, fiação revisada e tomadas trocadas. Tudo organizado, identificado e com garantia. Recomendo." },
      { name: "João V.", neighborhood: "Centro", service: "Marido de aluguel", quote: "Instalação de TV, suporte, prateleiras e ajuste em portas. Em 2 horas resolveram tudo." },
    ],
    faq: [
      ...baseFAQ("Pinhais"),
      { q: "Vocês atendem casas antigas em Pinhais que precisam reformar a parte elétrica?", a: "Sim. Fazemos vistoria, projeto, troca de quadro de distribuição, redimensionamento de circuitos e atualização para a NBR 5410, com ART quando necessário." },
    ],
    nearby: nearbyFor("pinhais"),
  },
  colombo: {
    city: "Colombo",
    slug: "colombo",
    state: "Paraná",
    uf: "PR",
    population: "~250 mil",
    introTitle: "Mestre dos Serviços em Colombo — atendimento em todos os bairros",
    introBody: [
      "Colombo está colada à divisa norte de Curitiba e tem uma característica única: é a 4ª cidade mais populosa do Paraná, com bairros muito heterogêneos — do Centro tradicional aos loteamentos novos do Maracanã, Roça Grande, Atuba, Osasco e Palmital. Atendemos toda a cidade, incluindo o Alto Maracanã e Guaraituba.",
      "Em Colombo, demanda alta de marido de aluguel para acabamentos em casas novas (montagem de móveis, fixação de prateleiras, instalação de chuveiros e suportes). Também há rotina forte de elétrica predial em ruas que ainda têm padrões antigos da Copel — fazemos a atualização completa, segura e dentro da norma.",
      "Para o público comercial, atendemos pequenos comércios da Avenida Paraná e da Rua XV de Novembro, com instalação e manutenção de iluminação, tomadas e CFTV.",
    ],
    highlights: [
      { label: "Cobertura", value: "Centro, Maracanã, Roça Grande, Atuba, Osasco +" },
      { label: "Especialidade local", value: "Acabamentos residenciais e atualização elétrica" },
      { label: "Tempo médio de chegada", value: "60–90 min" },
      { label: "Garantia mão-de-obra", value: "90 dias (CDC)" },
    ],
    topServices: COMMON_SERVICES("colombo"),
    testimonials: [
      { name: "Sandra M.", neighborhood: "Maracanã", service: "Montagem de móveis", quote: "Cozinha planejada montada em uma tarde, sem deixar arranhão. Excelente." },
      { name: "Felipe R.", neighborhood: "Atuba", service: "Marido de aluguel", quote: "Fizeram tudo o que pedi e ainda apontaram um problema na descarga que eu nem tinha notado. Honesto." },
    ],
    faq: [
      ...baseFAQ("Colombo"),
      { q: "Atendem em loteamentos novos de Colombo (Roça Grande, Maracanã)?", a: "Sim. Temos rotina com casas novas, incluindo instalação de pontos elétricos extras, suportes, persianas, iluminação decorativa e câmeras." },
    ],
    nearby: nearbyFor("colombo"),
  },
  araucaria: {
    city: "Araucária",
    slug: "araucaria",
    state: "Paraná",
    uf: "PR",
    population: "~145 mil",
    introTitle: "Marido de Aluguel e elétrica industrial em Araucária",
    introBody: [
      "Araucária é o principal polo industrial da Região Metropolitana de Curitiba, com refinaria, parques industriais e dezenas de empresas químicas e metalúrgicas. Isso impacta o tipo de serviço que mais nos pedem: além das demandas residenciais clássicas (Centro, Costeira, Chapada, Iguaçu, Thomaz Coelho), temos forte rotina com manutenção predial corporativa.",
      "Para o público residencial, marido de aluguel, eletricista, encanador e montagem de móveis estão entre os mais procurados. As casas mais antigas da Costeira e Chapada costumam pedir atualização hidráulica e elétrica; as novas, no Iguaçu e Thomaz Coelho, pedem acabamento e instalação de equipamentos.",
      "Para empresas, oferecemos manutenção elétrica preventiva, CFTV industrial, alarmes, cercas elétricas e atendimento sob contrato.",
    ],
    highlights: [
      { label: "Cobertura", value: "Centro, Costeira, Chapada, Iguaçu, Thomaz Coelho +" },
      { label: "Especialidade local", value: "Residencial + manutenção predial industrial leve" },
      { label: "Tempo médio de chegada", value: "60–120 min" },
      { label: "Garantia mão-de-obra", value: "90 dias (CDC)" },
    ],
    topServices: COMMON_SERVICES("araucaria"),
    testimonials: [
      { name: "Luciana B.", neighborhood: "Iguaçu", service: "Eletricista", quote: "Atendimento rápido, identificaram o disjuntor que estava aquecendo e trocaram. Sem enrolação." },
      { name: "Empresa do CIA-Sul", neighborhood: "Centro Industrial", service: "Manutenção predial", quote: "Plano mensal com elétrica, hidráulica e câmeras. Atendem chamado em até 4 horas úteis." },
    ],
    faq: [
      ...baseFAQ("Araucária"),
      { q: "Atendem empresas no CIA-Sul e parques industriais de Araucária?", a: "Sim. Temos contratos de manutenção preventiva e corretiva para empresas, com plantão acordado em SLA (Acordo de Nível de Serviço)." },
    ],
    nearby: nearbyFor("araucaria"),
  },
  "campo-largo": {
    city: "Campo Largo",
    slug: "campo-largo",
    state: "Paraná",
    uf: "PR",
    population: "~130 mil",
    introTitle: "Mestre dos Serviços em Campo Largo — atendimento na RM oeste",
    introBody: [
      "Campo Largo é a porta de entrada da Região Metropolitana oeste de Curitiba, conhecida pela tradição da cerâmica e da erva-mate. Atendemos toda a cidade: Centro, Ferraria, Rondinha, São Silvestre, Jardim Bom Pastor e Vila Solene. A cidade tem perfil residencial misto, com bairros consolidados, condomínios horizontais novos e o setor industrial ao longo da BR-277.",
      "As demandas mais frequentes são marido de aluguel, eletricista, encanador, montagem de móveis e instalação de chuveiro/aquecedor. Em casas mais antigas, fazemos a revisão completa de elétrica e hidráulica, com troca de quadros, tomadas e registros.",
      "Plano de manutenção mensal disponível para comércios, condomínios e pequenas indústrias.",
    ],
    highlights: [
      { label: "Cobertura", value: "Centro, Ferraria, Rondinha, São Silvestre +" },
      { label: "Especialidade local", value: "Residencial e pequenos comércios na BR-277" },
      { label: "Tempo médio de chegada", value: "90–120 min (cidade extensa)" },
      { label: "Garantia mão-de-obra", value: "90 dias (CDC)" },
    ],
    topServices: COMMON_SERVICES("campo-largo"),
    testimonials: [
      { name: "Diego S.", neighborhood: "Ferraria", service: "Marido de aluguel", quote: "Pendências de uma reforma. Vieram com tudo, fizeram numa tarde, deixaram limpo." },
      { name: "Mariana O.", neighborhood: "Centro", service: "Hidráulica", quote: "Vazamento no banheiro identificado sem quebrar o piso. Excelente diagnóstico." },
    ],
    faq: [
      ...baseFAQ("Campo Largo"),
      { q: "Atendem distritos de Campo Largo (São Silvestre, Bateias)?", a: "Sim, atendemos distritos rurais com agendamento e taxa de deslocamento informada antes." },
    ],
    nearby: nearbyFor("campo-largo"),
  },
  piraquara: {
    city: "Piraquara",
    slug: "piraquara",
    state: "Paraná",
    uf: "PR",
    population: "~115 mil",
    introTitle: "Marido de Aluguel e técnicos em Piraquara",
    introBody: [
      "Piraquara fica no leste da Região Metropolitana de Curitiba, em região de mananciais — o que dá à cidade um perfil residencial mais espalhado, com muitas casas e chácaras. Atendemos do Centro às áreas mais afastadas, com agendamento prévio e taxa de deslocamento clara.",
      "As demandas mais comuns são marido de aluguel, instalação e troca de chuveiros/aquecedores, manutenção elétrica em casas e instalação de poços/bombas (parceria). Também atendemos condomínios horizontais que cresceram na cidade.",
      "Para reduzir custo de deslocamento, oferecemos pacote 'visita única' com várias pendências resolvidas no mesmo atendimento.",
    ],
    highlights: [
      { label: "Cobertura", value: "Centro e bairros consolidados + agendado em áreas afastadas" },
      { label: "Especialidade local", value: "Residencial, casas e condomínios horizontais" },
      { label: "Tempo médio de chegada", value: "Agendado (cidade extensa)" },
      { label: "Garantia mão-de-obra", value: "90 dias (CDC)" },
    ],
    topServices: COMMON_SERVICES("piraquara"),
    testimonials: [
      { name: "Renato F.", neighborhood: "Centro", service: "Eletricista", quote: "Padrão antigo trocado e quadro novo organizado. Recomendo." },
    ],
    faq: [
      ...baseFAQ("Piraquara"),
      { q: "Vocês cobram taxa de deslocamento em Piraquara?", a: "Em bairros consolidados, não. Em chácaras e áreas afastadas, informamos a taxa antes do agendamento." },
    ],
    nearby: nearbyFor("piraquara"),
  },
};

export const getCityProfile = (city: string): CityProfile | null => {
  const slug = city
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return CITY_PROFILES[slug] || null;
};
