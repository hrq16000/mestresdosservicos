export interface VgBairro {
  slug: string;
  bairro: string;
  cidade: string;
  vibe: string; // 1-line local color used in copy
}

export const videogameBairros: VgBairro[] = [
  // Curitiba
  { slug: "batel-curitiba", bairro: "Batel", cidade: "Curitiba", vibe: "região central com muitos prédios — coleta agendada por interfone." },
  { slug: "agua-verde-curitiba", bairro: "Água Verde", cidade: "Curitiba", vibe: "bairro residencial com alta demanda por upgrade SSD em PS4 e Xbox." },
  { slug: "centro-curitiba", bairro: "Centro", cidade: "Curitiba", vibe: "atendimento rápido para escritórios e moradores do Centro." },
  { slug: "portao-curitiba", bairro: "Portão", cidade: "Curitiba", vibe: "famílias e gamers do Portão com PS5, Xbox Series e Switch." },
  { slug: "boqueirao-curitiba", bairro: "Boqueirão", cidade: "Curitiba", vibe: "muitos atendimentos de RROD em Xbox 360 e BLOD em PS4." },
  { slug: "santa-felicidade-curitiba", bairro: "Santa Felicidade", cidade: "Curitiba", vibe: "atendimento residencial com coleta em domicílio." },
  { slug: "xaxim-curitiba", bairro: "Xaxim", cidade: "Curitiba", vibe: "alta procura por troca de leitor de PS4 e Switch." },
  { slug: "cajuru-curitiba", bairro: "Cajuru", cidade: "Curitiba", vibe: "atendemos Cajuru e adjacências com coleta no mesmo dia." },
  { slug: "boa-vista-curitiba", bairro: "Boa Vista", cidade: "Curitiba", vibe: "manutenção preventiva e troca de pasta térmica para gamers da Boa Vista." },
  { slug: "bacacheri-curitiba", bairro: "Bacacheri", cidade: "Curitiba", vibe: "muitos pedidos de upgrade SSD para PS5 no Bacacheri." },
  { slug: "bigorrilho-curitiba", bairro: "Bigorrilho", cidade: "Curitiba", vibe: "coleta em prédios e cobertura para PS5 e Switch OLED." },
  { slug: "pinheirinho-curitiba", bairro: "Pinheirinho", cidade: "Curitiba", vibe: "consertos de Xbox One e PS4 no Pinheirinho com agilidade." },
  // São José dos Pinhais
  { slug: "centro-sao-jose-dos-pinhais", bairro: "Centro", cidade: "São José dos Pinhais", vibe: "atendimento rápido no centro de São José dos Pinhais." },
  { slug: "afonso-pena-sao-jose-dos-pinhais", bairro: "Afonso Pena", cidade: "São José dos Pinhais", vibe: "ampla cobertura para gamers do Afonso Pena." },
  { slug: "guatupe-sao-jose-dos-pinhais", bairro: "Guatupê", cidade: "São José dos Pinhais", vibe: "coleta em domicílio no Guatupê e bairros vizinhos." },
  { slug: "cidade-jardim-sao-jose-dos-pinhais", bairro: "Cidade Jardim", cidade: "São José dos Pinhais", vibe: "consertos de PS5, Xbox Series e Switch na Cidade Jardim." },
  { slug: "boqueirao-sao-jose-dos-pinhais", bairro: "Boqueirão", cidade: "São José dos Pinhais", vibe: "alta demanda por upgrade SSD no Boqueirão de SJP." },
  { slug: "cruzeiro-sao-jose-dos-pinhais", bairro: "Cruzeiro", cidade: "São José dos Pinhais", vibe: "atendemos o Cruzeiro com diagnóstico no mesmo dia." },
];