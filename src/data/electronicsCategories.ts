export interface ElectronicsCategory {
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

export const electronicsCategories: ElectronicsCategory[] = [
  {
    slug: "conserto-de-celular",
    serviceName: "Conserto de Celular",
    title: "Conserto de Celular em Curitiba | Tela, Bateria e Placa",
    h1: "Conserto de Celular em Curitiba e Região",
    subtitle: "Troca de tela, bateria, conector de carga e reparo de placa",
    description:
      "Assistência técnica em celulares Android e iPhone: troca de tela original e compatível, bateria, conector de carga, câmeras e microsoldagem em placa.",
    metaDescription:
      "Conserto de celular em Curitiba: troca de tela, bateria, conector de carga, alto-falante e reparo de placa. Diagnóstico rápido e garantia.",
    heroImage: u("photo-1512054502232-10a0a035d672"),
    galleryImages: [
      { src: u("photo-1512054502232-10a0a035d672", 800), alt: "Técnico consertando celular" },
      { src: u("photo-1592434134753-a70baf7979d5", 800), alt: "Tela de celular sendo trocada" },
      { src: u("photo-1580910051070-bb1d39d59faf", 800), alt: "Microsoldagem em placa de celular" },
      { src: u("photo-1605236453806-6ff36851218e", 800), alt: "Bateria de celular nova" },
      { src: u("photo-1601784551446-20c9e07cdbdb", 800), alt: "Smartphone aberto para reparo" },
      { src: u("photo-1574944985070-8f3ebc6b79d2", 800), alt: "Bancada com ferramentas de assistência" },
    ],
    services: [
      "Troca de tela (LCD/OLED) original e compatível",
      "Substituição de bateria",
      "Reparo de conector de carga",
      "Troca de câmera frontal e traseira",
      "Conserto de alto-falante e microfone",
      "Reparo de placa (microsoldagem)",
      "Recuperação após queda na água",
      "Desbloqueio de senha (com comprovação)",
    ],
    faqs: [
      { q: "Quanto tempo leva o conserto?", a: "Trocas simples (tela/bateria) ficam prontas em 1 a 3 horas. Reparos de placa podem levar de 1 a 5 dias úteis." },
      { q: "Tem garantia?", a: "Sim, garantia de 90 dias em peça e mão de obra para defeitos relacionados ao serviço executado." },
      { q: "Conseguem recuperar dados?", a: "Em muitos casos sim, especialmente em equipamentos que ainda ligam. Avaliamos antes de cobrar." },
    ],
  },
  {
    slug: "conserto-de-notebook",
    serviceName: "Conserto de Notebook",
    title: "Conserto de Notebook em Curitiba | Placa, Tela e Teclado",
    h1: "Conserto de Notebook em Curitiba e Região",
    subtitle: "Reparo de placa, troca de tela, teclado, dobradiças e SSD",
    description:
      "Assistência técnica completa em notebooks Acer, Lenovo, Dell, HP, Samsung, Asus e MacBook: placa, fonte, dobradiça, teclado, tela, SSD e limpeza interna.",
    metaDescription:
      "Conserto de notebook em Curitiba: reparo de placa-mãe, troca de tela, teclado, dobradiça, SSD e limpeza. Acer, Lenovo, Dell, HP, MacBook.",
    heroImage: u("photo-1517336714731-489689fd1ca8"),
    galleryImages: [
      { src: u("photo-1517336714731-489689fd1ca8", 800), alt: "Notebook aberto na bancada" },
      { src: u("photo-1581090700227-1e8c4bdcd6f7", 800), alt: "Reparo de placa de notebook" },
      { src: u("photo-1591488320449-011701bb6704", 800), alt: "Troca de SSD em notebook" },
      { src: u("photo-1593642632559-0c6d3fc62b89", 800), alt: "Notebook em manutenção" },
      { src: u("photo-1601784551446-20c9e07cdbdb", 800), alt: "Ferramentas para conserto" },
      { src: u("photo-1587202372775-e229f172b9d7", 800), alt: "Teclado de notebook" },
    ],
    services: [
      "Reparo de placa-mãe (BGA/microsoldagem)",
      "Troca de tela LCD/LED",
      "Substituição de teclado",
      "Reparo e troca de dobradiça",
      "Upgrade para SSD e memória RAM",
      "Limpeza interna e troca de pasta térmica",
      "Reparo de fonte e conector de carga",
      "Recuperação de dados",
    ],
    faqs: [
      { q: "Vocês atendem MacBook?", a: "Sim, MacBook Air e Pro com troca de tela, bateria, teclado e reparos de placa." },
      { q: "Compensa consertar notebook antigo?", a: "Avaliamos custo do reparo vs. valor de mercado. Em muitos casos um upgrade de SSD e limpeza renova totalmente o equipamento." },
      { q: "Tem garantia?", a: "Sim, 90 dias em peça e mão de obra." },
    ],
  },
  {
    slug: "conserto-de-tv",
    serviceName: "Conserto de TV",
    title: "Conserto de TV em Curitiba | LED, Smart e 4K",
    h1: "Conserto de TV em Curitiba e Região",
    subtitle: "Tela, fonte, T-CON, backlight e placas em TVs LED/Smart/4K",
    description:
      "Assistência técnica em TVs Samsung, LG, Sony, TCL, Philco e AOC: troca de fonte, T-CON, backlight, conserto de placa principal e atendimento a domicílio.",
    metaDescription:
      "Conserto de TV em Curitiba: LED, Smart, 4K. Troca de fonte, T-CON, backlight e placa. Samsung, LG, Sony, TCL. Atendimento a domicílio.",
    heroImage: u("photo-1593359677879-a4bb92f829d1"),
    galleryImages: [
      { src: u("photo-1593359677879-a4bb92f829d1", 800), alt: "Smart TV moderna" },
      { src: u("photo-1461151304267-38535e780c79", 800), alt: "TV instalada na sala" },
      { src: u("photo-1601944179066-29786cb9d32a", 800), alt: "Reparo eletrônico em placa" },
      { src: u("photo-1593305841991-05c297ba4575", 800), alt: "Smart TV em ambiente moderno" },
      { src: u("photo-1567690187548-f07b1d7bf5a9", 800), alt: "Sala com televisão" },
      { src: u("photo-1486846553210-4124a3a05c46", 800), alt: "TV LED frontal" },
    ],
    services: [
      "Diagnóstico técnico em domicílio",
      "Troca de fonte de alimentação",
      "Reparo e troca de placa T-CON",
      "Substituição de backlight (barras de LED)",
      "Reparo de placa principal",
      "Conserto de tela trincada (avaliação)",
      "Atualização de firmware Smart TV",
      "Configuração e instalação na parede",
    ],
    faqs: [
      { q: "Vale a pena consertar TV com tela trincada?", a: "Em telas grandes (50\"+), normalmente não compensa pelo custo da peça. Avaliamos sem compromisso." },
      { q: "Vocês atendem em casa?", a: "Sim, fazemos diagnóstico no local e levamos para bancada apenas se necessário." },
      { q: "Demora quanto?", a: "Trocas de fonte/T-CON em 2 a 5 dias úteis, dependendo da peça." },
    ],
  },
  {
    slug: "conserto-de-tablet-e-ipad",
    serviceName: "Conserto de Tablet e iPad",
    title: "Conserto de Tablet e iPad em Curitiba | Tela, Bateria, Placa",
    h1: "Conserto de Tablet e iPad em Curitiba",
    subtitle: "Troca de tela, bateria, conector de carga e reparo de placa",
    description:
      "Assistência técnica em tablets Samsung, Lenovo, Multilaser e iPad: troca de tela com touch, bateria, conector de carga e reparo de placa lógica.",
    metaDescription:
      "Conserto de tablet e iPad em Curitiba: troca de tela, bateria, conector de carga e placa. Samsung, Lenovo, iPad. Garantia escrita.",
    heroImage: u("photo-1561154464-82e9adf32764"),
    galleryImages: [
      { src: u("photo-1561154464-82e9adf32764", 800), alt: "Tablet em uso" },
      { src: u("photo-1585789575658-e44c7e0021c8", 800), alt: "iPad em mesa de trabalho" },
      { src: u("photo-1542751110-97427bbecf20", 800), alt: "Tablet aberto para conserto" },
      { src: u("photo-1554866585-cd94860890b7", 800), alt: "Bancada com tablet em reparo" },
      { src: u("photo-1592434134753-a70baf7979d5", 800), alt: "Troca de tela em dispositivo" },
      { src: u("photo-1574944985070-8f3ebc6b79d2", 800), alt: "Ferramentas de assistência técnica" },
    ],
    services: [
      "Troca de tela touch e LCD",
      "Substituição de bateria",
      "Reparo de conector de carga",
      "Conserto de botões físicos",
      "Reparo de placa lógica (iPad)",
      "Recuperação após queda na água",
      "Atualização e desbloqueio de iCloud (com comprovação)",
    ],
    faqs: [
      { q: "Tela de iPad tem original?", a: "Trabalhamos com tela original e linha premium compatível, com diferença de preço transparente." },
      { q: "Quanto tempo demora?", a: "Troca de tela/bateria em 1 a 3 dias úteis. Placa pode levar até 7 dias." },
      { q: "Tem garantia?", a: "Sim, 90 dias em peça e serviço." },
    ],
  },
  {
    slug: "conserto-de-console-de-videogame",
    serviceName: "Conserto de Console de Videogame",
    title: "Conserto de PS4, PS5, Xbox e Nintendo em Curitiba",
    h1: "Conserto de PS4, PS5, Xbox e Nintendo Switch em Curitiba",
    subtitle: "HDMI, leitor, controle, fonte e reparo de placa",
    description:
      "Assistência técnica em consoles PlayStation 4/5, Xbox One/Series e Nintendo Switch: HDMI, leitor de disco, fonte, controle e reparo de placa.",
    metaDescription:
      "Conserto de PS4, PS5, Xbox e Nintendo Switch em Curitiba: HDMI, leitor, fonte, joystick analógico e reparo de placa. Garantia.",
    heroImage: u("photo-1606144042614-b2417e99c4e3"),
    galleryImages: [
      { src: u("photo-1606144042614-b2417e99c4e3", 800), alt: "Console de videogame" },
      { src: u("photo-1486572788966-cfd3df1f5b42", 800), alt: "Setup de gamer com console" },
      { src: u("photo-1605901309584-818e25960a8f", 800), alt: "Controle de videogame" },
      { src: u("photo-1592155931584-901ac15763e3", 800), alt: "Console aberto para manutenção" },
      { src: u("photo-1551103782-8ab07afd45c1", 800), alt: "PS5 em destaque" },
      { src: u("photo-1612287230202-1ff1d85d1bdf", 800), alt: "Xbox em uso" },
    ],
    services: [
      "Troca de porta HDMI (PS4/PS5/Xbox)",
      "Reparo de leitor de disco (Blu-ray)",
      "Limpeza interna e troca de pasta térmica",
      "Conserto de fonte de alimentação",
      "Reparo de drift em joystick analógico",
      "Reparo de Joy-Con (Nintendo Switch)",
      "Reparo de placa (BGA/reflow)",
      "Atualização de firmware",
    ],
    faqs: [
      { q: "Meu PS5 está com tela preta no HDMI, dá pra consertar?", a: "Sim, fazemos troca da porta HDMI com microsoldagem em PS5, PS4 e Xbox." },
      { q: "Drift no joystick tem solução?", a: "Sim, trocamos o módulo analógico ou aplicamos limpeza/calibração conforme o caso." },
      { q: "Garantia?", a: "90 dias em peça e mão de obra." },
    ],
  },
  {
    slug: "conserto-de-monitor",
    serviceName: "Conserto de Monitor",
    title: "Conserto de Monitor em Curitiba | LCD, LED e Gamer",
    h1: "Conserto de Monitor em Curitiba e Região",
    subtitle: "Fonte, T-CON, backlight e placa em monitores LCD/LED/Gamer",
    description:
      "Reparo de monitores Samsung, LG, AOC, Dell, Acer e gamer (144Hz/240Hz): troca de fonte, T-CON, backlight, conector de vídeo e reparo de placa.",
    metaDescription:
      "Conserto de monitor em Curitiba: LCD, LED e gamer. Troca de fonte, T-CON, backlight e reparo de placa. Samsung, LG, AOC, Dell.",
    heroImage: u("photo-1527443224154-c4a3942d3acf"),
    galleryImages: [
      { src: u("photo-1527443224154-c4a3942d3acf", 800), alt: "Monitor moderno em mesa" },
      { src: u("photo-1547119957-637f8679db1e", 800), alt: "Setup com monitor gamer" },
      { src: u("photo-1593642634524-b40b5baae6bb", 800), alt: "Monitor curvo gamer" },
      { src: u("photo-1611078489935-0cb964de46d6", 800), alt: "Bancada com monitor em reparo" },
      { src: u("photo-1587614382346-4ec70e388b28", 800), alt: "Monitor LED grande" },
      { src: u("photo-1593305841991-05c297ba4575", 800), alt: "Display em escritório" },
    ],
    services: [
      "Troca de fonte interna e externa",
      "Reparo de placa T-CON",
      "Substituição de backlight",
      "Conserto de conector HDMI/DisplayPort",
      "Reparo de placa principal",
      "Configuração de cores e calibração",
      "Diagnóstico em bancada",
    ],
    faqs: [
      { q: "Monitor não liga, é fonte?", a: "Na maioria dos casos sim, principalmente em monitores com fonte interna queimada por surto." },
      { q: "Atendem monitores ultrawide e gamer?", a: "Sim, inclusive 144Hz, 240Hz e ultrawide." },
      { q: "Garantia?", a: "90 dias em peça e mão de obra." },
    ],
  },
  {
    slug: "conserto-de-impressora",
    serviceName: "Conserto de Impressora",
    title: "Conserto de Impressora em Curitiba | Jato de Tinta e Laser",
    h1: "Conserto de Impressora em Curitiba e Região",
    subtitle: "Manutenção em jato de tinta, ecotank, laser e multifuncionais",
    description:
      "Assistência técnica em impressoras Epson, HP, Brother, Canon e Samsung: limpeza de cabeça, troca de roletes, manutenção de fusor e configuração de rede.",
    metaDescription:
      "Conserto de impressora em Curitiba: ecotank, jato de tinta, laser e multifuncional. Epson, HP, Brother, Canon. Limpeza, fusor e configuração.",
    heroImage: u("photo-1612815154858-60aa4c59eaa6"),
    galleryImages: [
      { src: u("photo-1612815154858-60aa4c59eaa6", 800), alt: "Impressora em escritório" },
      { src: u("photo-1583912267550-d44b71b1e83a", 800), alt: "Impressora em uso" },
      { src: u("photo-1586281380349-632531db7ed4", 800), alt: "Impressora multifuncional" },
      { src: u("photo-1574170609232-e8b01e58a05e", 800), alt: "Manutenção de impressora" },
      { src: u("photo-1626218174358-7769486c4b79", 800), alt: "Detalhe de cartucho" },
      { src: u("photo-1551836022-d5d88e9218df", 800), alt: "Cabos e impressora" },
    ],
    services: [
      "Limpeza de cabeça de impressão (ecotank/jato)",
      "Reparo de tracionamento de papel",
      "Troca de roletes e fusor (laser)",
      "Manutenção preventiva",
      "Instalação e configuração em rede/Wi-Fi",
      "Reparo de placa lógica",
      "Atualização de firmware",
      "Atendimento em domicílio/empresa",
    ],
    faqs: [
      { q: "Minha Epson está borrando, é a cabeça?", a: "Geralmente sim. Fazemos limpeza profunda manual e ultrassônica antes de indicar troca." },
      { q: "Atendem laser corporativa?", a: "Sim, HP, Samsung, Brother e Lexmark, incluindo manutenção de fusor e roletes." },
      { q: "Atendem em empresa?", a: "Sim, atendimento em domicílio e contratos para empresas." },
    ],
  },
  {
    slug: "conserto-placa-de-video-gpu",
    serviceName: "Conserto de Placa de Vídeo (GPU)",
    title: "Conserto de Placa de Vídeo em Curitiba | RTX, RX, GTX",
    h1: "Conserto de Placa de Vídeo (GPU) em Curitiba",
    subtitle: "Reballing, troca de capacitores e manutenção em GPUs Nvidia/AMD",
    description:
      "Reparo de GPUs Nvidia (RTX/GTX) e AMD (RX): reballing de chip, troca de capacitores e mosfets, troca de pasta térmica e thermal pads, conserto de fan.",
    metaDescription:
      "Conserto de placa de vídeo em Curitiba: reballing, capacitores, troca de pasta e pads térmicos. RTX, RX, GTX. Diagnóstico em bancada.",
    heroImage: u("photo-1591488320449-011701bb6704"),
    galleryImages: [
      { src: u("photo-1591488320449-011701bb6704", 800), alt: "Placa de vídeo na bancada" },
      { src: u("photo-1587202372775-e229f172b9d7", 800), alt: "Componentes eletrônicos" },
      { src: u("photo-1592155931584-901ac15763e3", 800), alt: "Reparo de placa eletrônica" },
      { src: u("photo-1547082299-de196ea013d6", 800), alt: "PC gamer com GPU" },
      { src: u("photo-1587202372562-fe3ad9c61e87", 800), alt: "GPU instalada em PC" },
      { src: u("photo-1593305841991-05c297ba4575", 800), alt: "Setup gamer" },
    ],
    services: [
      "Diagnóstico de artefatos e travamentos",
      "Reballing de chip GPU",
      "Troca de capacitores e mosfets",
      "Troca de pasta térmica e thermal pads",
      "Reparo e troca de fans (coolers)",
      "Análise de VRAM",
      "Recuperação de BIOS",
      "Limpeza profunda",
    ],
    faqs: [
      { q: "Reballing realmente resolve?", a: "Em casos de mau contato no chip por temperatura, sim — usamos perfil térmico controlado e estação BGA profissional." },
      { q: "Vocês trabalham com RTX 30/40?", a: "Sim, RTX 20/30/40 e linhas equivalentes da AMD." },
      { q: "Garantia?", a: "90 dias em peça e mão de obra." },
    ],
  },
];
