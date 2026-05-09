export interface ConstructionCategory {
  slug: string; // path segment after /construcao/
  serviceName: string;
  title: string;
  h1: string;
  subtitle: string;
  description: string;
  metaDescription: string;
  heroImage: string;
  galleryImages: { src: string; alt: string }[];
  services: string[];
  faqs: { q: string; a: string }[];
}

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const constructionCategories: ConstructionCategory[] = [
  {
    slug: "pedreiro",
    serviceName: "Pedreiro",
    title: "Pedreiro em Curitiba e Região | Mestre dos Serviços",
    h1: "Pedreiro Profissional em Curitiba",
    subtitle: "Alvenaria, contrapiso e pequenos reparos com qualidade",
    description:
      "Pedreiros experientes para obras pequenas e grandes em Curitiba e Região Metropolitana. Orçamento sem compromisso e execução com acabamento de verdade.",
    metaDescription:
      "Pedreiro em Curitiba e Região Metropolitana. Alvenaria, contrapiso, muros, reparos e pequenas obras. Orçamento rápido pelo WhatsApp.",
    heroImage: u("photo-1503387762-592deb58ef4e"),
    galleryImages: [
      { src: u("photo-1503387837-b154d5074bd2", 800), alt: "Pedreiro assentando tijolos" },
      { src: u("photo-1581094794329-c8112a89af12", 800), alt: "Obra de alvenaria estrutural" },
      { src: u("photo-1541888946425-d81bb19240f5", 800), alt: "Construção de muro de tijolos" },
      { src: u("photo-1504307651254-35680f356dfd", 800), alt: "Pedreiro trabalhando em parede" },
      { src: u("photo-1517089596392-fb9a9033e05b", 800), alt: "Mistura de cimento" },
      { src: u("photo-1504917595217-d4dc5ebe6122", 800), alt: "Reforma com pedreiro" },
    ],
    services: [
      "Levantamento de paredes em alvenaria",
      "Construção de muros e divisórias",
      "Contrapiso e regularização de piso",
      "Reboco interno e externo",
      "Pequenos reparos estruturais",
      "Demolição controlada",
      "Construção de churrasqueiras",
      "Assentamento de blocos cerâmicos e de concreto",
    ],
    faqs: [
      { q: "Vocês atendem obras pequenas?", a: "Sim. Atendemos desde pequenos reparos até obras médias com pedreiros experientes." },
      { q: "Como funciona o orçamento?", a: "Avaliamos a obra (presencial ou por fotos pelo WhatsApp) e enviamos um orçamento sem compromisso." },
      { q: "Vocês fornecem material?", a: "Podemos indicar a lista exata de materiais ou organizar a compra. O cliente decide o melhor formato." },
    ],
  },
  {
    slug: "drywall-gesso",
    serviceName: "Drywall e Gesso",
    title: "Drywall e Gesso em Curitiba | Forros, Sancas e Divisórias",
    h1: "Drywall, Forro e Gesso em Curitiba",
    subtitle: "Acabamento limpo, rápido e sem quebradeira",
    description:
      "Instalação de drywall, forros de gesso, sancas, nichos e divisórias com instalação rápida e acabamento perfeito para residências e escritórios.",
    metaDescription:
      "Instalação de drywall, gesso, forros, sancas e divisórias em Curitiba. Acabamento limpo, sem quebradeira. Orçamento pelo WhatsApp.",
    heroImage: u("photo-1600585154340-be6161a56a0c"),
    galleryImages: [
      { src: u("photo-1615873968403-89e068629265", 800), alt: "Forro de gesso instalado" },
      { src: u("photo-1600566753190-17f0baa2a6c3", 800), alt: "Sala com sanca de gesso" },
      { src: u("photo-1600573472556-e636c2acda88", 800), alt: "Parede de drywall" },
      { src: u("photo-1560448204-e02f11c3d0e2", 800), alt: "Sala moderna com forro de gesso" },
      { src: u("photo-1493809842364-78817add7ffb", 800), alt: "Divisória interna em drywall" },
      { src: u("photo-1556909212-d5b604d0c90d", 800), alt: "Iluminação embutida em sanca" },
    ],
    services: [
      "Forros de gesso acartonado e gesso liso",
      "Sancas abertas e fechadas com LED",
      "Divisórias de drywall acústicas",
      "Nichos e prateleiras embutidas",
      "Painéis decorativos em gesso 3D",
      "Reparo e acabamento de gesso existente",
    ],
    faqs: [
      { q: "Drywall é resistente?", a: "Sim. Quando bem instalado suporta TVs, prateleiras e quadros, sendo amplamente usado em hospitais, hotéis e escritórios." },
      { q: "Quanto tempo leva uma instalação?", a: "Forros simples ficam prontos em 1 a 2 dias. Sancas e divisórias variam conforme o projeto." },
      { q: "Pode passar fiação no drywall?", a: "Sim, drywall facilita instalações elétricas e hidráulicas embutidas." },
    ],
  },
  {
    slug: "telhado-e-coberturas",
    serviceName: "Telhado e Coberturas",
    title: "Reparo e Reforma de Telhados em Curitiba | Coberturas",
    h1: "Reparo e Construção de Telhados em Curitiba",
    subtitle: "Goteiras, troca de telhas, calhas e novas coberturas",
    description:
      "Identificamos a origem de goteiras e infiltrações, trocamos telhas quebradas, instalamos calhas e construímos coberturas novas em Curitiba e Região.",
    metaDescription:
      "Reparo de telhado, troca de telhas, conserto de goteiras, calhas e coberturas novas em Curitiba e Região Metropolitana. Orçamento rápido.",
    heroImage: u("photo-1632759145355-8b8f3f1b6b5e"),
    galleryImages: [
      { src: u("photo-1518780664697-55e3ad937233", 800), alt: "Casa com telhado bem acabado" },
      { src: u("photo-1572120360610-d971b9d7767c", 800), alt: "Telhado residencial novo" },
      { src: u("photo-1583608205776-bfd35f0d9f83", 800), alt: "Construção de cobertura" },
      { src: u("photo-1542621334-a254cf47733d", 800), alt: "Telhas cerâmicas alinhadas" },
      { src: u("photo-1580587771525-78b9dba3b914", 800), alt: "Casa com cobertura nova" },
      { src: u("photo-1416331108676-a22ccb276e35", 800), alt: "Detalhe de telhado" },
    ],
    services: [
      "Identificação e correção de goteiras",
      "Troca de telhas cerâmicas e fibrocimento",
      "Limpeza de telhado e calhas",
      "Instalação e reparo de calhas e rufos",
      "Construção de novas coberturas",
      "Estrutura de madeira e metálica",
      "Impermeabilização de telhado",
      "Manutenção preventiva anual",
    ],
    faqs: [
      { q: "Como descobrir de onde vem a goteira?", a: "Fazemos uma vistoria técnica em todo o telhado, calhas, rufos e pontos de emenda para identificar a causa real, que nem sempre fica acima da mancha." },
      { q: "Atendem telhados de fibrocimento?", a: "Sim, trabalhamos com cerâmico, fibrocimento, metálico e telha shingle." },
      { q: "Vocês emitem garantia?", a: "Sim. Todo serviço sai com garantia documentada." },
    ],
  },
  {
    slug: "reformas-residenciais",
    serviceName: "Reformas Residenciais",
    title: "Reformas Residenciais em Curitiba | Cozinha, Banheiro e Geral",
    h1: "Reformas Residenciais em Curitiba",
    subtitle: "Cozinha, banheiro, sala e reformas completas",
    description:
      "Coordenamos reformas residenciais completas: hidráulica, elétrica, alvenaria, gesso, pintura e acabamento. Tudo com uma equipe só, sem dor de cabeça.",
    metaDescription:
      "Reformas residenciais em Curitiba: cozinha, banheiro, sala e reforma completa. Equipe própria de pedreiro, eletricista, encanador e pintor.",
    heroImage: u("photo-1556909114-f6e7ad7d3136"),
    galleryImages: [
      { src: u("photo-1600585154526-990dced4db0d", 800), alt: "Cozinha reformada moderna" },
      { src: u("photo-1600566753086-00f18fe6ba68", 800), alt: "Sala de estar reformada" },
      { src: u("photo-1600210492486-724fe5c67fb0", 800), alt: "Banheiro reformado" },
      { src: u("photo-1505691938895-1758d7feb511", 800), alt: "Reforma em andamento" },
      { src: u("photo-1484154218962-a197022b5858", 800), alt: "Cozinha com bancada nova" },
      { src: u("photo-1600607687939-ce8a6c25118c", 800), alt: "Casa reformada com acabamento" },
    ],
    services: [
      "Reforma completa de cozinha",
      "Reforma de banheiro com troca de louças",
      "Reforma de sala e área de estar",
      "Reforma de área externa e churrasqueira",
      "Troca de pisos e azulejos",
      "Pintura interna e externa",
      "Atualização de instalações elétricas",
      "Atualização de instalações hidráulicas",
    ],
    faqs: [
      { q: "Vocês fazem projeto?", a: "Trabalhamos com projeto do cliente ou indicamos parceiros para projetar conforme o orçamento." },
      { q: "Quanto tempo leva uma reforma de cozinha?", a: "Em média 15 a 30 dias úteis, dependendo do escopo e prazos de entrega de bancada/marcenaria." },
      { q: "Tem garantia?", a: "Sim. Cada serviço (alvenaria, hidráulica, elétrica, pintura) tem garantia específica documentada." },
    ],
  },
  {
    slug: "pisos-e-azulejos",
    serviceName: "Pisos e Azulejos",
    title: "Assentamento de Piso e Azulejo em Curitiba | Porcelanato",
    h1: "Pisos, Azulejos e Porcelanato em Curitiba",
    subtitle: "Assentamento profissional com nivelamento e rejunte perfeitos",
    description:
      "Assentamento de porcelanato, cerâmica, azulejo e revestimentos especiais com nivelamento a laser, rejuntamento e acabamento de verdade.",
    metaDescription:
      "Assentamento de porcelanato, cerâmica, azulejo e revestimentos em Curitiba. Nivelamento a laser, rejunte perfeito e acabamento profissional.",
    heroImage: u("photo-1615873968403-89e068629265"),
    galleryImages: [
      { src: u("photo-1600585154340-be6161a56a0c", 800), alt: "Sala com porcelanato grande" },
      { src: u("photo-1600121848594-d8644e57abab", 800), alt: "Banheiro revestido" },
      { src: u("photo-1565538810643-b5bdb714032a", 800), alt: "Cozinha com revestimento" },
      { src: u("photo-1600210491892-03d54c0aaf87", 800), alt: "Detalhe de rejunte" },
      { src: u("photo-1556909114-44e3e9699e2b", 800), alt: "Cozinha com piso novo" },
      { src: u("photo-1593696140826-c58b021acf8b", 800), alt: "Porcelanato amadeirado" },
    ],
    services: [
      "Assentamento de porcelanato (até 1,20m)",
      "Assentamento de cerâmica e azulejo",
      "Revestimento 3D e mosaicos",
      "Nivelamento de contrapiso",
      "Rejuntamento epóxi e tradicional",
      "Demolição de piso antigo",
      "Aplicação de manta acústica",
      "Acabamento com perfis de alumínio",
    ],
    faqs: [
      { q: "Trabalham com porcelanato grande?", a: "Sim, incluindo placas grandes (90x90, 1,20x1,20) com nivelador profissional." },
      { q: "Precisa quebrar o piso antigo?", a: "Nem sempre. Em muitos casos é possível assentar sobre o piso existente, com avaliação técnica prévia." },
      { q: "Quanto tempo leva?", a: "Salas de até 30m² ficam prontas em 2 a 3 dias, somando assentamento + rejunte e cura." },
    ],
  },
  {
    slug: "impermeabilizacao",
    serviceName: "Impermeabilização",
    title: "Impermeabilização em Curitiba | Lajes, Banheiros e Caixas",
    h1: "Impermeabilização em Curitiba",
    subtitle: "Pare infiltrações, proteja sua obra de verdade",
    description:
      "Impermeabilização de lajes, terraços, banheiros, caixas d’água e baldrames com manta asfáltica, mantas líquidas e cimento polimérico.",
    metaDescription:
      "Impermeabilização de lajes, banheiros, caixas d'água e terraços em Curitiba. Manta asfáltica, manta líquida e cimento polimérico.",
    heroImage: u("photo-1581094794329-c8112a89af12"),
    galleryImages: [
      { src: u("photo-1503387837-b154d5074bd2", 800), alt: "Aplicação de impermeabilizante" },
      { src: u("photo-1572120360610-d971b9d7767c", 800), alt: "Laje impermeabilizada" },
      { src: u("photo-1530124566582-a618bc2615dc", 800), alt: "Manta asfáltica" },
      { src: u("photo-1504307651254-35680f356dfd", 800), alt: "Trabalho de impermeabilização" },
      { src: u("photo-1503594384566-461fe158e797", 800), alt: "Telhado e laje" },
      { src: u("photo-1517089596392-fb9a9033e05b", 800), alt: "Aplicação de produto" },
    ],
    services: [
      "Impermeabilização de laje exposta",
      "Impermeabilização de banheiros antes do revestimento",
      "Caixa d'água com tinta atóxica",
      "Calhas e rufos com manta líquida",
      "Baldrame e fundações",
      "Pisos frios e box",
      "Tratamento de infiltrações em paredes",
      "Garantia de até 5 anos conforme produto",
    ],
    faqs: [
      { q: "Qual a melhor impermeabilização para laje?", a: "Para lajes expostas, manta asfáltica geralmente entrega maior durabilidade. Para áreas internas (banheiros), produtos cimentícios e mantas líquidas funcionam muito bem." },
      { q: "Tem garantia?", a: "Sim, conforme o produto aplicado, com garantia formal por escrito." },
      { q: "Conseguem identificar a origem da infiltração?", a: "Sim, fazemos diagnóstico antes de qualquer aplicação para evitar refazer o serviço." },
    ],
  },
  {
    slug: "acabamento-e-pintura",
    serviceName: "Acabamento e Pintura de Obra",
    title: "Acabamento e Pintura de Obra em Curitiba | Massa, Textura e Tinta",
    h1: "Acabamento e Pintura de Obra em Curitiba",
    subtitle: "Massa corrida, textura, grafiato e pintura premium",
    description:
      "Equipe de acabamento que entrega a obra pronta para morar: massa corrida, lixamento, textura, grafiato e pintura interna/externa com tintas de qualidade.",
    metaDescription:
      "Acabamento de obra em Curitiba: massa corrida, textura, grafiato, pintura interna e externa. Equipe profissional, prazo e garantia.",
    heroImage: u("photo-1562259949-e8e7689d7828"),
    galleryImages: [
      { src: u("photo-1562259949-e8e7689d7828", 800), alt: "Pintor pintando parede" },
      { src: u("photo-1589939705384-5185137a7f0f", 800), alt: "Pintura interna" },
      { src: u("photo-1503594384566-461fe158e797", 800), alt: "Casa pintada" },
      { src: u("photo-1503602642458-232111445657", 800), alt: "Casa moderna pintada" },
      { src: u("photo-1572120360610-d971b9d7767c", 800), alt: "Fachada pintada" },
      { src: u("photo-1505691938895-1758d7feb511", 800), alt: "Acabamento em obra" },
    ],
    services: [
      "Aplicação de massa corrida e massa acrílica",
      "Lixamento e preparação de superfície",
      "Textura e grafiato",
      "Pintura interna premium",
      "Pintura externa e fachadas",
      "Pintura epóxi de pisos",
      "Pintura de portões e estruturas metálicas",
      "Verniz e stain em madeira",
    ],
    faqs: [
      { q: "Quantas demãos vocês aplicam?", a: "Padrão de 2 demãos com fundo selador quando necessário. Cores fortes podem exigir 3." },
      { q: "Vocês fornecem a tinta?", a: "Podemos cotar e fornecer ou usar tinta do cliente, conforme preferência." },
      { q: "Tem garantia?", a: "Sim, garantia escrita de execução." },
    ],
  },
  {
    slug: "construcao-de-muros-e-cercamento",
    serviceName: "Muros e Cercamento",
    title: "Construção de Muros e Cercamento em Curitiba | Alvenaria",
    h1: "Construção de Muros e Cercamento em Curitiba",
    subtitle: "Muros de divisa, arrimo e cercamento metálico",
    description:
      "Construção e reforma de muros de divisa, muros de arrimo, alambrados e cercamento metálico em Curitiba e Região Metropolitana.",
    metaDescription:
      "Construção de muros, muros de arrimo, alambrados e cercamento em Curitiba e Região. Estrutura segura e acabamento profissional.",
    heroImage: u("photo-1541888946425-d81bb19240f5"),
    galleryImages: [
      { src: u("photo-1503387837-b154d5074bd2", 800), alt: "Muro em construção" },
      { src: u("photo-1503387762-592deb58ef4e", 800), alt: "Pedreiro levantando muro" },
      { src: u("photo-1416331108676-a22ccb276e35", 800), alt: "Muro pronto" },
      { src: u("photo-1518780664697-55e3ad937233", 800), alt: "Casa com muro" },
      { src: u("photo-1583608205776-bfd35f0d9f83", 800), alt: "Estrutura em alvenaria" },
      { src: u("photo-1542621334-a254cf47733d", 800), alt: "Muro acabado" },
    ],
    services: [
      "Muros de divisa em alvenaria",
      "Muros de arrimo com cálculo estrutural",
      "Alambrado e cercamento metálico",
      "Portões pedonais e de garagem",
      "Reforma de muros antigos",
      "Pintura e textura para muros",
      "Concretagem de baldrame",
      "Acabamento com pingadeira",
    ],
    faqs: [
      { q: "Muros de arrimo precisam de projeto?", a: "Sim, recomendamos projeto e cálculo estrutural a partir de determinada altura para garantir segurança." },
      { q: "Vocês fazem cercamento de terreno baldio?", a: "Sim, alambrados e muros simples para terrenos baldios." },
      { q: "Quanto tempo leva um muro de 20 metros?", a: "Em média 7 a 12 dias dependendo da altura e do acabamento." },
    ],
  },
];