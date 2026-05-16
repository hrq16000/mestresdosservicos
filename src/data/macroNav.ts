// Estrutura "macro x subcategorias" usada no Header (barra superior + sub-bar).
export interface SubItem {
  label: string;
  href: string;
  description?: string;
}

export interface MacroCategory {
  key: string;
  label: string;
  href?: string; // rota da macro (opcional)
  items: SubItem[];
}

export const MACRO_NAV: MacroCategory[] = [
  {
    key: "reparos",
    label: "Reparos",
    href: "/servicos",
    items: [
      { label: "Elétrica", href: "/eletrica", description: "Tomadas, disjuntores, fiação, quadros" },
      { label: "Hidráulica", href: "/hidraulica", description: "Vazamentos, desentupimento, louças" },
      { label: "Marido de Aluguel", href: "/marido-de-aluguel", description: "Pequenos reparos sob demanda" },
      { label: "Pintura", href: "/pintura", description: "Residencial, comercial, retoques" },
      { label: "Drywall", href: "/drywall", description: "Reparos, sancas, divisórias, forros" },
      { label: "Assistência Técnica", href: "/assistencia-tecnica", description: "Eletrodomésticos e linha branca" },
    ],
  },
  {
    key: "instalacoes",
    label: "Instalações",
    items: [
      { label: "Montagem de Móveis", href: "/montagem-moveis", description: "Tok&Stok, Mobly, planejados" },
      { label: "Ar-condicionado", href: "/ar-condicionado", description: "Split, instalação, higienização" },
      { label: "Fechaduras", href: "/fechaduras", description: "Mecânicas, digitais, biométricas" },
      { label: "Interfones", href: "/interfones", description: "Convencional, vídeo, IP, condomínio" },
      { label: "Drywall", href: "/drywall", description: "Divisórias, forros, sancas" },
    ],
  },
  {
    key: "seguranca",
    label: "Segurança",
    href: "/alarmes-pilar",
    items: [
      { label: "CFTV / Câmeras", href: "/cftv", description: "Intelbras, Hikvision, Dahua, IP" },
      { label: "Alarmes", href: "/alarmes-pilar", description: "Monitoramento, sensores, sirenes" },
      { label: "Fechaduras", href: "/fechaduras", description: "Eletrônicas e biométricas" },
      { label: "Interfones", href: "/interfones", description: "Videoporteiro, IP com app" },
      { label: "Cerca elétrica", href: "/alarmes-pilar", description: "Integração com central de alarme" },
    ],
  },
  {
    key: "eletronicos",
    label: "Eletrônicos & TI",
    href: "/eletronicos",
    items: [
      { label: "TI & Informática", href: "/informatica", description: "Notebooks, redes, formatação" },
      { label: "Eletrônicos", href: "/eletronicos", description: "TV, áudio, vídeo, consoles" },
      { label: "Assistência Premium", href: "/assistencia-premium", description: "MacBook, iPhone, GPU" },
      { label: "Pasta térmica", href: "/pasta-termica", description: "Notebooks e desktops" },
    ],
  },
  {
    key: "regioes",
    label: "Regiões",
    href: "/locais",
    items: [
      { label: "Curitiba", href: "/curitiba" },
      { label: "São José dos Pinhais", href: "/sao-jose-dos-pinhais" },
      { label: "Pinhais", href: "/pinhais" },
      { label: "Colombo", href: "/colombo" },
      { label: "Araucária", href: "/araucaria" },
      { label: "Campo Largo", href: "/campo-largo" },
      { label: "Piraquara", href: "/piraquara" },
      { label: "Hub Nacional", href: "/hub-prestadores" },
    ],
  },
  {
    key: "empresa",
    label: "Mais",
    items: [
      { label: "Blog", href: "/blog" },
      { label: "Orçamento", href: "/orcamento-quiz" },
      { label: "Preços", href: "/precos" },
      { label: "Contato", href: "/contato" },
      { label: "Para prestadores", href: "/cadastro-prestador" },
    ],
  },
];
