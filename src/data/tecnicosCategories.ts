export interface TecnicoCategory {
  slug: string;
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

export const tecnicosCategories: TecnicoCategory[] = [
  {
    slug: "tecnico-em-eletrica",
    serviceName: "Técnico em Elétrica",
    title: "Técnico em Elétrica em Curitiba | Instalações e Reparos",
    h1: "Técnico em Elétrica em Curitiba e Região",
    subtitle: "Instalações, reparos, quadros, tomadas e troca de fiação",
    description:
      "Eletricistas técnicos para instalações residenciais e comerciais, troca de quadros, fiação, tomadas, disjuntores, DPS, aterramento e laudos.",
    metaDescription:
      "Técnico em elétrica em Curitiba: instalações, quadros, fiação, tomadas, DPS e aterramento. Atendimento rápido e garantia escrita.",
    heroImage: u("photo-1558002038-1055907df827"),
    galleryImages: [
      { src: u("photo-1558002038-1055907df827", 800), alt: "Técnico instalando quadro elétrico" },
      { src: u("photo-1581094288338-2314dddb7ece", 800), alt: "Disjuntores em quadro de distribuição" },
      { src: u("photo-1621905251918-48416bd8575a", 800), alt: "Eletricista trabalhando em fiação" },
      { src: u("photo-1473341304170-971dccb5ac1e", 800), alt: "Tomada e ferramenta de instalação" },
      { src: u("photo-1605152276897-4f618f831968", 800), alt: "Multímetro medindo tensão" },
      { src: u("photo-1581092580497-e0d23cbdf1dc", 800), alt: "Cabos elétricos organizados" },
    ],
    services: [
      "Instalação de quadros e disjuntores",
      "Troca de fiação e cabos",
      "Instalação de tomadas e interruptores",
      "Aterramento e DPS",
      "Iluminação interna e externa",
      "Diagnóstico de curtos e quedas de energia",
      "Padrão de entrada (Copel)",
      "Laudos elétricos",
    ],
    faqs: [
      { q: "Vocês emitem laudo?", a: "Sim, com profissional habilitado quando o serviço exige (NR-10, padrão Copel, perícia)." },
      { q: "Atendem em emergência?", a: "Sim, atendemos quedas totais de energia, curtos e disjuntores que não rearmam em regime de urgência." },
      { q: "Garantia?", a: "Sim, garantia escrita de execução e em peças instaladas." },
    ],
  },
  {
    slug: "tecnico-em-refrigeracao",
    serviceName: "Técnico em Refrigeração",
    title: "Técnico em Refrigeração em Curitiba | Ar Condicionado e Geladeira",
    h1: "Técnico em Refrigeração em Curitiba e Região",
    subtitle: "Ar-condicionado split, geladeiras, freezers e câmaras",
    description:
      "Instalação, manutenção e conserto de ar-condicionado split (residencial e comercial), geladeiras, freezers, frigobares, câmaras frias e bebedouros.",
    metaDescription:
      "Técnico em refrigeração em Curitiba: ar-condicionado split, geladeira, freezer, câmara fria. Instalação, carga de gás e manutenção.",
    heroImage: u("photo-1631545806609-6b29bef0a09a"),
    galleryImages: [
      { src: u("photo-1631545806609-6b29bef0a09a", 800), alt: "Técnico instalando ar-condicionado" },
      { src: u("photo-1581093588401-fbb62a02f120", 800), alt: "Manômetro de gás refrigerante" },
      { src: u("photo-1599447421416-3414500d18a5", 800), alt: "Ar-condicionado split residencial" },
      { src: u("photo-1604754742629-3e5728249d73", 800), alt: "Manutenção em ar-condicionado" },
      { src: u("photo-1556909114-f6e7ad7d3136", 800), alt: "Cozinha com geladeira moderna" },
      { src: u("photo-1571175443880-49e1d25b2bc5", 800), alt: "Geladeira inox em ambiente moderno" },
    ],
    services: [
      "Instalação de ar-condicionado split",
      "Higienização e limpeza profunda",
      "Carga e troca de gás (R-410A, R-32)",
      "Conserto de geladeira (compressor, sensor, placa)",
      "Manutenção de freezer e frigobar",
      "Câmara fria comercial",
      "Drenagem e tubulação de cobre",
      "Suporte para PMOC empresarial",
    ],
    faqs: [
      { q: "Quanto custa instalar um split?", a: "Depende da BTU, distância e infraestrutura. Avaliamos pelo WhatsApp e enviamos orçamento sem compromisso." },
      { q: "Geladeira não gela, é o gás?", a: "Pode ser gás, compressor, ventoinha ou placa. Diagnosticamos antes de cobrar reparo." },
      { q: "Atendem comércio?", a: "Sim, ar comercial, câmaras frias e contratos PMOC." },
    ],
  },
  {
    slug: "tecnico-em-informatica",
    serviceName: "Técnico em Informática",
    title: "Técnico em Informática em Curitiba | Computador, Rede e Suporte",
    h1: "Técnico em Informática em Curitiba e Região",
    subtitle: "Manutenção de PC, formatação, rede, backup e suporte",
    description:
      "Suporte técnico para residências e empresas: formatação, manutenção, instalação de SSD/RAM, configuração de rede e Wi-Fi, backup e remoção de vírus.",
    metaDescription:
      "Técnico em informática em Curitiba: formatação, manutenção de PC, instalação de SSD, rede Wi-Fi, backup e suporte para empresas.",
    heroImage: u("photo-1518770660439-4636190af475"),
    galleryImages: [
      { src: u("photo-1518770660439-4636190af475", 800), alt: "Componentes de computador" },
      { src: u("photo-1547082299-de196ea013d6", 800), alt: "PC montado com iluminação RGB" },
      { src: u("photo-1573164574572-cb89e39749b4", 800), alt: "Técnico montando PC" },
      { src: u("photo-1551739440-5dd934d3a94a", 800), alt: "Roteador Wi-Fi" },
      { src: u("photo-1517336714731-489689fd1ca8", 800), alt: "Notebook em mesa de trabalho" },
      { src: u("photo-1591488320449-011701bb6704", 800), alt: "Manutenção em hardware" },
    ],
    services: [
      "Formatação e instalação de Windows/macOS/Linux",
      "Upgrade de SSD e memória RAM",
      "Manutenção preventiva e limpeza",
      "Configuração de rede Wi-Fi e cabeada",
      "Backup e recuperação de dados",
      "Remoção de vírus e malware",
      "Instalação de programas e licenciamento",
      "Suporte remoto e em domicílio",
    ],
    faqs: [
      { q: "Vocês atendem suporte remoto?", a: "Sim, fazemos suporte remoto seguro com AnyDesk/TeamViewer e também em domicílio." },
      { q: "Conseguem recuperar arquivos?", a: "Em muitos casos sim. Avaliamos o HD/SSD em bancada antes de cobrar a recuperação." },
      { q: "Atendem empresas?", a: "Sim, contratos de suporte mensal para escritórios e comércios." },
    ],
  },
  {
    slug: "tecnico-em-cftv-e-camera",
    serviceName: "Técnico em CFTV e Câmeras",
    title: "Técnico em CFTV e Câmeras em Curitiba | Instalação e Reparo",
    h1: "Técnico em CFTV e Câmeras de Segurança em Curitiba",
    subtitle: "Instalação, configuração remota e manutenção de câmeras",
    description:
      "Projeto, instalação e manutenção de câmeras Intelbras, Hikvision e Tecvoz, com DVR/NVR, acesso remoto pelo celular e configuração de alertas.",
    metaDescription:
      "Técnico em CFTV em Curitiba: instalação de câmeras Intelbras, Hikvision, DVR, NVR e acesso remoto. Manutenção e configuração.",
    heroImage: u("photo-1557597774-9d273605dfa9"),
    galleryImages: [
      { src: u("photo-1557597774-9d273605dfa9", 800), alt: "Câmera de segurança em fachada" },
      { src: u("photo-1558618666-fcd25c85cd64", 800), alt: "Câmera de monitoramento residencial" },
      { src: u("photo-1573497019418-b400bb3ab074", 800), alt: "Sistema de monitoramento de câmeras" },
      { src: u("photo-1586281380349-632531db7ed4", 800), alt: "Equipamento de rede e DVR" },
      { src: u("photo-1551836022-d5d88e9218df", 800), alt: "Cabos e conectores" },
      { src: u("photo-1517248135467-4c7edcad34c4", 800), alt: "Casa com câmeras instaladas" },
    ],
    services: [
      "Projeto e instalação de CFTV",
      "Câmeras IP e analógicas",
      "DVR/NVR com HD dedicado",
      "Acesso remoto pelo celular",
      "Manutenção e troca de câmeras",
      "Configuração de alertas e detecção",
      "Cabeamento estruturado e PoE",
      "Atendimento residencial e comercial",
    ],
    faqs: [
      { q: "Consigo ver a câmera no celular?", a: "Sim, configuramos acesso remoto seguro pelos apps oficiais (iSIC, Hik-Connect)." },
      { q: "Quantas câmeras consigo no DVR?", a: "Depende do equipamento. Indicamos a melhor configuração após avaliação no local." },
      { q: "Garantia?", a: "Sim, garantia em equipamentos (do fabricante) e em mão de obra." },
    ],
  },
  {
    slug: "tecnico-em-antena-e-tv",
    serviceName: "Técnico em Antena e TV",
    title: "Técnico em Antena e TV em Curitiba | Digital, Parabólica, Smart",
    h1: "Técnico em Antena e TV em Curitiba",
    subtitle: "Antena digital, parabólica banda Ku e instalação de TV",
    description:
      "Instalação e manutenção de antenas digitais, parabólicas banda Ku, distribuição de sinal para múltiplas TVs e fixação de TVs em paredes.",
    metaDescription:
      "Técnico em antena em Curitiba: antena digital, parabólica banda Ku, distribuição para várias TVs e fixação de TV em parede.",
    heroImage: u("photo-1593359677879-a4bb92f829d1"),
    galleryImages: [
      { src: u("photo-1593359677879-a4bb92f829d1", 800), alt: "Smart TV moderna instalada na parede" },
      { src: u("photo-1461151304267-38535e780c79", 800), alt: "TV em sala de estar" },
      { src: u("photo-1567690187548-f07b1d7bf5a9", 800), alt: "Sala com televisão grande" },
      { src: u("photo-1486846553210-4124a3a05c46", 800), alt: "TV LED ligada" },
      { src: u("photo-1593305841991-05c297ba4575", 800), alt: "TV instalada em ambiente moderno" },
      { src: u("photo-1587202372562-fe3ad9c61e87", 800), alt: "Detalhe de TV em painel" },
    ],
    services: [
      "Instalação de antena digital UHF",
      "Antena parabólica banda Ku",
      "Distribuição de sinal para várias TVs",
      "Fixação de TV em parede (suporte fixo, articulado)",
      "Configuração de Smart TV",
      "Sintonia e ajuste de canais",
      "Cabeamento RG6 e conectores",
      "Manutenção e troca de antenas",
    ],
    faqs: [
      { q: "Funciona em qualquer apartamento?", a: "Em condomínios usamos a antena coletiva ou instalamos individual conforme regras. Avaliamos antes." },
      { q: "Banda Ku ainda funciona?", a: "Sim, com a parabólica digital homologada Anatel para o sinal de banda Ku." },
      { q: "Vocês fixam TV na parede?", a: "Sim, com suporte fixo, articulado ou inclinável, conforme a parede e o tamanho da TV." },
    ],
  },
  {
    slug: "tecnico-em-eletrodomesticos",
    serviceName: "Técnico em Eletrodomésticos",
    title: "Técnico em Eletrodomésticos em Curitiba | Máquina, Fogão, Micro-ondas",
    h1: "Técnico em Eletrodomésticos em Curitiba",
    subtitle: "Máquina de lavar, fogão, micro-ondas, lava-louças e secadora",
    description:
      "Conserto e manutenção de máquinas de lavar, secadoras, lava-louças, fogões, cooktops, fornos, micro-ondas e coifas das principais marcas.",
    metaDescription:
      "Técnico em eletrodomésticos em Curitiba: máquina de lavar, secadora, lava-louças, fogão, cooktop, micro-ondas e coifa. Atendimento em domicílio.",
    heroImage: u("photo-1626806787461-102c1bfaaea1"),
    galleryImages: [
      { src: u("photo-1626806787461-102c1bfaaea1", 800), alt: "Máquina de lavar moderna" },
      { src: u("photo-1610557892470-55d9e80c0bce", 800), alt: "Lavanderia com máquina e secadora" },
      { src: u("photo-1556911220-bff31c812dba", 800), alt: "Cozinha com forno embutido" },
      { src: u("photo-1556909212-d5b604d0c90d", 800), alt: "Cozinha moderna" },
      { src: u("photo-1574170609232-e8b01e58a05e", 800), alt: "Reparo em eletrodoméstico" },
      { src: u("photo-1571175443880-49e1d25b2bc5", 800), alt: "Geladeira em cozinha planejada" },
    ],
    services: [
      "Máquina de lavar (motor, placa, válvula, drenagem)",
      "Secadora (resistência, sensor, correia)",
      "Lava-louças (bomba, sensor, eletroválvula)",
      "Fogão e cooktop (acendedor, registro, válvula)",
      "Micro-ondas (magnetron, placa, fusível)",
      "Forno elétrico e embutido",
      "Coifa e exaustor",
      "Atendimento em domicílio",
    ],
    faqs: [
      { q: "Atendem em domicílio?", a: "Sim, na maioria dos casos o reparo é feito no local. Equipamentos pesados podem precisar de bancada." },
      { q: "Quais marcas?", a: "Brastemp, Consul, Electrolux, LG, Samsung, Midea, Philco, Mueller, entre outras." },
      { q: "Tem garantia?", a: "Sim, 90 dias em peça e mão de obra." },
    ],
  },
  {
    slug: "tecnico-em-som-automotivo",
    serviceName: "Técnico em Som Automotivo",
    title: "Técnico em Som Automotivo em Curitiba | Multimídia, Alto-falantes e Insulfilm",
    h1: "Técnico em Som Automotivo em Curitiba e Região",
    subtitle: "Instalação de multimídia, alto-falantes, módulos, subwoofer e câmera de ré",
    description:
      "Instalação e configuração de centrais multimídia, alto-falantes, módulos amplificadores, subwoofer, câmera de ré, sensores de estacionamento e iluminação automotiva.",
    metaDescription:
      "Técnico em som automotivo em Curitiba: multimídia, alto-falantes, módulo, subwoofer, câmera de ré e sensor. Instalação com garantia.",
    heroImage: u("photo-1494976388531-d1058494cdd8"),
    galleryImages: [
      { src: u("photo-1494976388531-d1058494cdd8", 800), alt: "Painel de carro com multimídia instalada" },
      { src: u("photo-1605559424843-9e4c228bf1c2", 800), alt: "Central multimídia com tela touch" },
      { src: u("photo-1601944179066-29786cb9d32a", 800), alt: "Subwoofer no porta-malas" },
      { src: u("photo-1492144534655-ae79c964c9d7", 800), alt: "Interior automotivo iluminado" },
      { src: u("photo-1542362567-b07e54358753", 800), alt: "Painel automotivo de alta tecnologia" },
      { src: u("photo-1503376780353-7e6692767b70", 800), alt: "Detalhe interno de veículo esportivo" },
    ],
    services: [
      "Instalação de central multimídia (Android/CarPlay)",
      "Troca de alto-falantes e tweeters",
      "Módulo amplificador e subwoofer",
      "Câmera de ré e sensor de estacionamento",
      "Insulfilm e iluminação interna LED",
      "Alarme automotivo e travas elétricas",
      "Rastreador veicular",
      "Isolamento acústico de portas",
    ],
    faqs: [
      { q: "Mantém garantia de fábrica?", a: "Sim, fazemos chicotes plug-and-play sem cortar fios originais sempre que possível." },
      { q: "Quanto tempo leva?", a: "Multimídia simples: 1h a 2h. Projetos com módulo e subwoofer: meio período a 1 dia." },
      { q: "Vocês vão até o cliente?", a: "Sim, em Curitiba e região. Projetos maiores são feitos em oficina parceira." },
    ],
  },
  {
    slug: "tecnico-em-portoes-eletronicos",
    serviceName: "Técnico em Portões Eletrônicos",
    title: "Técnico em Portões Eletrônicos em Curitiba | Motor, Placa e Controle",
    h1: "Técnico em Portões Eletrônicos em Curitiba e Região",
    subtitle: "Motor de portão, placa central, controle remoto e interfone",
    description:
      "Instalação, manutenção e conserto de portões eletrônicos basculantes, deslizantes e pivotantes. Troca de motor, placa central, capacitor, controle remoto e interfone.",
    metaDescription:
      "Técnico em portões eletrônicos em Curitiba: motor, placa, controle, capacitor e interfone. Atendimento em condomínios e residências.",
    heroImage: u("photo-1558618666-fcd25c85cd64"),
    galleryImages: [
      { src: u("photo-1558618666-fcd25c85cd64", 800), alt: "Fachada com portão eletrônico" },
      { src: u("photo-1592595896616-c37162298647", 800), alt: "Garagem residencial com portão automático" },
      { src: u("photo-1600585154340-be6161a56a0c", 800), alt: "Casa moderna com portão deslizante" },
      { src: u("photo-1571055107559-3e67626fa8be", 800), alt: "Portão de entrada de condomínio" },
      { src: u("photo-1583847268964-b28dc8f51f92", 800), alt: "Controle remoto de portão" },
      { src: u("photo-1505691938895-1758d7feb511", 800), alt: "Entrada residencial moderna" },
    ],
    services: [
      "Instalação de motor (basculante, deslizante, pivotante)",
      "Troca de placa central e capacitor",
      "Programação e cópia de controle remoto",
      "Manutenção preventiva e lubrificação",
      "Trilho, cremalheira e roldanas",
      "Interfone e fechadura elétrica",
      "Bateria backup (no-break para portão)",
      "Atendimento em condomínios",
    ],
    faqs: [
      { q: "Atendem emergência (portão não abre)?", a: "Sim, atendimento prioritário para condomínios e comércios. Avalie pelo WhatsApp." },
      { q: "Trabalham com quais marcas?", a: "PPA, Garen, Rossi, Peccinin, RCG, Seg, entre outras." },
      { q: "Cópia de controle?", a: "Sim, fazemos cópia/programação de controles 433MHz e Code Learning na hora." },
    ],
  },
  {
    slug: "tecnico-em-fechaduras-e-chaveiro",
    serviceName: "Técnico em Fechaduras",
    title: "Técnico em Fechaduras em Curitiba | Instalação de Fechadura Eletrônica",
    h1: "Técnico em Fechaduras em Curitiba e Região",
    subtitle: "Instalação e troca de fechadura simples, tetra, digital e biométrica",
    description:
      "Serviço técnico de fechaduras em Curitiba: instalação e troca de fechaduras simples, tetra, multiponto, digital, biométrica e Wi-Fi. Não fazemos chave nem abertura de porta — para isso encaminhamos a parceiros chaveiros.",
    metaDescription:
      "Técnico em fechaduras em Curitiba: instalação de fechadura eletrônica a partir de R$ 300 (mão de obra), digital, biométrica, tetra e multiponto. Chave e abertura com parceiros chaveiros.",
    heroImage: u("photo-1558002038-1055907df827"),
    galleryImages: [
      { src: u("photo-1558002038-1055907df827", 800), alt: "Técnico instalando fechadura digital" },
      { src: u("photo-1505691938895-1758d7feb511", 800), alt: "Porta de entrada com fechadura moderna" },
      { src: u("photo-1600585154340-be6161a56a0c", 800), alt: "Casa moderna com fechadura eletrônica" },
      { src: u("photo-1556909114-f6e7ad7d3136", 800), alt: "Detalhe de fechadura cromada" },
      { src: u("photo-1571055107559-3e67626fa8be", 800), alt: "Entrada residencial com porta blindada" },
      { src: u("photo-1592595896616-c37162298647", 800), alt: "Fechadura digital biométrica" },
    ],
    services: [
      "Abertura de porta sem dano (residencial e comercial)",
      "Abertura de veículo sem quebra de vidro",
      "Troca de segredo de fechadura (após perda de chaves)",
      "Instalação de fechadura digital e biométrica",
      "Fechaduras tetra, multiponto e de alta segurança",
      "Cópia de chaves codificadas e tetra",
      "Manutenção de fechaduras eletrônicas e Wi-Fi",
      "Atendimento 24h emergencial em Curitiba e região",
    ],
    faqs: [
      { q: "Vocês atendem 24 horas?", a: "Sim, atendimento emergencial 24h em Curitiba e região metropolitana. Confirme disponibilidade pelo WhatsApp." },
      { q: "A abertura danifica a fechadura?", a: "Na maioria dos casos não — usamos técnicas de impressionamento e ferramentas específicas. Em fechaduras travadas por defeito grave, avaliamos antes e informamos o cliente." },
      { q: "Instalam fechadura digital comprada por mim?", a: "Sim, instalamos fechaduras digitais e biométricas adquiridas pelo cliente, com garantia de mão de obra." },
      { q: "Fazem troca de segredo?", a: "Sim, fazemos troca de segredo (rekey) preservando a fechadura original, ideal após perda de chaves ou saída de inquilino." },
    ],
  },
];
