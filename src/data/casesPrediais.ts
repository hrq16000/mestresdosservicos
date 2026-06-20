/**
 * Casos B2B (antes/depois) — usados para SEO de alta intenção
 * em Curitiba e São José dos Pinhais. Cada caso vira uma página
 * própria com BreadcrumbList + Article schema e links internos
 * para os serviços envolvidos.
 */
export interface CasoPredial {
  slug: string;
  titulo: string;
  resumo: string;
  segmento: "condominio" | "imobiliaria" | "empresa" | "alto_padrao";
  segmentoLabel: string;
  cidade: "Curitiba" | "São José dos Pinhais";
  citySlug: "curitiba" | "sao-jose-dos-pinhais";
  bairro: string;
  duracaoDias: number;
  /** Lista do que estava errado (situação inicial). */
  antes: string[];
  /** Solução aplicada. */
  depois: string[];
  /** Links internos para hubs/páginas de serviço relacionados. */
  servicosRelacionados: { label: string; to: string }[];
  garantiaAnos: 1 | 3 | 5 | 15 | 30;
  /** Observações reais usadas no orçamento (sem dados sensíveis). */
  observacoes: string;
}

export const CASES_PREDIAIS: CasoPredial[] = [
  {
    slug: "infiltracao-laje-condominio-batel-curitiba",
    titulo: "Infiltração em laje de cobertura de condomínio no Batel (Curitiba)",
    resumo:
      "Tratamento completo de infiltração em laje de garagem de condomínio de 18 unidades, com impermeabilização NBR 15575 e garantia escrita de 15 anos atrelada ao contrato de manutenção preventiva.",
    segmento: "condominio",
    segmentoLabel: "Condomínio (18 unidades)",
    cidade: "Curitiba",
    citySlug: "curitiba",
    bairro: "Batel",
    duracaoDias: 6,
    antes: [
      "Manchas escuras na laje da garagem e gotejamento contínuo",
      "Pintura descolando e mofo nas paredes adjacentes",
      "Risco de curto-circuito em luminárias da garagem",
      "Síndico já tinha contratado dois reparos pontuais sem sucesso",
    ],
    depois: [
      "Remoção do contrapiso danificado e teste de carga hidrostática",
      "Aplicação de manta asfáltica + argamassa polimérica conforme NBR 15575",
      "Reposição do contrapiso com caimento corrigido e ralos novos",
      "Termo de garantia de 15 anos entregue ao síndico (com contrato preventivo anual)",
    ],
    servicosRelacionados: [
      { label: "Facilities para condomínios", to: "/facilities/condominios" },
      { label: "Hidráulica predial", to: "/hidraulica" },
      { label: "Garantias por categoria", to: "/garantias" },
      { label: "Garantia de 15 anos", to: "/facilities/garantia-15-anos" },
    ],
    garantiaAnos: 15,
    observacoes:
      "Garantia estendida de 15 anos só é válida com contrato de manutenção preventiva anual (inspeção fotográfica + limpeza de ralos).",
  },
  {
    slug: "modernizacao-quadro-eletrico-condominio-portao-curitiba",
    titulo:
      "Modernização de quadro elétrico predial no Portão (Curitiba) — NBR 5410",
    resumo:
      "Troca completa de quadro de distribuição de áreas comuns, instalação de DR e DPS conforme NBR 5410, ART de eletricista e laudo entregue à seguradora.",
    segmento: "condominio",
    segmentoLabel: "Condomínio comercial",
    cidade: "Curitiba",
    citySlug: "curitiba",
    bairro: "Portão",
    duracaoDias: 2,
    antes: [
      "Disjuntores antigos sem identificação e sem DR",
      "Quadro superaquecendo durante o pico noturno",
      "Seguradora exigiu adequação para renovar apólice",
    ],
    depois: [
      "Projeto elétrico atualizado conforme NBR 5410",
      "Quadro novo com barramento, DR e DPS dimensionados",
      "Identificação de todos os circuitos e teste de fuga à terra",
      "ART e laudo técnico entregues ao síndico e à seguradora",
    ],
    servicosRelacionados: [
      { label: "Eletricista profissional", to: "/eletrica" },
      { label: "Facilities para condomínios", to: "/facilities/condominios" },
      { label: "Garantia de 5 anos (instalações novas)", to: "/garantias" },
    ],
    garantiaAnos: 5,
    observacoes:
      "Garantia de 5 anos exige manutenção preventiva anual com termografia (medição infravermelha).",
  },
  {
    slug: "pmoc-condominio-afonso-pena-sao-jose-dos-pinhais",
    titulo:
      "PMOC e revisão de splits do condomínio no Afonso Pena (São José dos Pinhais)",
    resumo:
      "Implantação do Plano de Manutenção, Operação e Controle (Lei 13.589/2018) para 14 splits e ventilação mecânica do salão de festas com responsável técnico.",
    segmento: "condominio",
    segmentoLabel: "Condomínio (24 unidades)",
    cidade: "São José dos Pinhais",
    citySlug: "sao-jose-dos-pinhais",
    bairro: "Afonso Pena",
    duracaoDias: 3,
    antes: [
      "Splits sem manutenção há mais de 2 anos, com cheiro e baixa eficiência",
      "Condomínio recebeu notificação sobre falta de PMOC",
      "Salão de festas sem renovação de ar adequada",
    ],
    depois: [
      "Higienização técnica de 14 splits com produto registrado na Anvisa",
      "Recarga de gás e ajuste de capacidade nominal",
      "Plano PMOC documentado com responsável técnico",
      "Cronograma trimestral de inspeções + relatório anual ao síndico",
    ],
    servicosRelacionados: [
      { label: "Ar-condicionado e PMOC", to: "/ar-condicionado" },
      { label: "Facilities para condomínios", to: "/facilities/condominios" },
      { label: "São José dos Pinhais", to: "/sao-jose-dos-pinhais" },
    ],
    garantiaAnos: 1,
    observacoes:
      "PMOC válido por 12 meses, com inspeção trimestral obrigatória.",
  },
  {
    slug: "vistoria-reparos-pre-locacao-imobiliaria-agua-verde-curitiba",
    titulo:
      "Vistoria + chave-em-mãos para imobiliária no Água Verde (Curitiba)",
    resumo:
      "Pacote completo de vistoria fotográfica, pequenos reparos e entrega de imóvel pronto para locação em até 48 horas para uma imobiliária parceira.",
    segmento: "imobiliaria",
    segmentoLabel: "Imobiliária",
    cidade: "Curitiba",
    citySlug: "curitiba",
    bairro: "Água Verde",
    duracaoDias: 2,
    antes: [
      "Apartamento com tomadas soltas, vazamento em pia e furos nas paredes",
      "Imobiliária precisava do imóvel pronto para entrega em 48h",
      "Pintura precisava ser tocada em pontos específicos",
    ],
    depois: [
      "Vistoria fotográfica georreferenciada entregue por PDF",
      "Reparos de elétrica, hidráulica e marido de aluguel no mesmo dia",
      "Pintura de retoque e limpeza fina pós-obra",
      "Imóvel entregue 12 horas antes do prazo combinado",
    ],
    servicosRelacionados: [
      { label: "Facilities para imobiliárias", to: "/facilities/imobiliarias" },
      { label: "Marido de aluguel", to: "/marido-de-aluguel" },
      { label: "Pintura residencial", to: "/pintura" },
      { label: "Eletricista", to: "/eletrica" },
    ],
    garantiaAnos: 1,
    observacoes:
      "Garantia de 1 ano nos reparos pontuais. Pacotes mensais incluem prioridade na agenda.",
  },
  {
    slug: "cftv-portaria-remota-condominio-centro-sao-jose-dos-pinhais",
    titulo:
      "CFTV e portaria remota em condomínio no Centro de São José dos Pinhais",
    resumo:
      "Substituição de 12 câmeras analógicas por sistema IP 4K, NVR com 30 dias de gravação e integração com portaria remota — economia de 38% na conta da portaria.",
    segmento: "condominio",
    segmentoLabel: "Condomínio (62 unidades)",
    cidade: "São José dos Pinhais",
    citySlug: "sao-jose-dos-pinhais",
    bairro: "Centro",
    duracaoDias: 4,
    antes: [
      "Sistema analógico com pontos cegos e gravação de apenas 7 dias",
      "Custo alto de porteiro presencial 24h",
      "Interfones com falhas recorrentes",
    ],
    depois: [
      "12 câmeras IP 4K com visão noturna e PoE",
      "NVR com 30 dias de gravação e acesso remoto criptografado",
      "Integração com portaria remota e visor IP nas unidades",
      "Treinamento do zelador e contrato de suporte mensal",
    ],
    servicosRelacionados: [
      { label: "CFTV e câmeras", to: "/cftv" },
      { label: "Interfones", to: "/interfones" },
      { label: "Facilities para condomínios", to: "/facilities/condominios" },
    ],
    garantiaAnos: 3,
    observacoes:
      "Garantia de 3 anos no sistema com contrato mensal de monitoramento e atualização de firmware.",
  },
  {
    slug: "reforma-cobertura-alto-padrao-ecoville-curitiba",
    titulo:
      "Reforma de cobertura alto padrão no Ecoville (Curitiba) — drywall, gesso e pintura",
    resumo:
      "Reforma sigilosa de cobertura de 380 m² com forro de gesso acartonado, sanca de iluminação, pintura premium e tratamento acústico em quarto principal.",
    segmento: "alto_padrao",
    segmentoLabel: "Cobertura alto padrão",
    cidade: "Curitiba",
    citySlug: "curitiba",
    bairro: "Ecoville",
    duracaoDias: 22,
    antes: [
      "Forro antigo trincado e sem isolamento acústico",
      "Iluminação fluorescente datada",
      "Pintura amarelada e descascando em pontos do teto",
    ],
    depois: [
      "Forro novo em drywall com sanca em LED dimerizável",
      "Tratamento acústico em quarto principal (lã de rocha + drywall duplo)",
      "Pintura premium 3 demãos com massa nivelada",
      "Termo de confidencialidade assinado e equipe fixa do início ao fim",
    ],
    servicosRelacionados: [
      { label: "Alto padrão", to: "/facilities/alto-padrao" },
      { label: "Drywall e forros", to: "/drywall" },
      { label: "Pintura premium", to: "/pintura" },
      { label: "Garantia de 15 anos", to: "/facilities/garantia-15-anos" },
    ],
    garantiaAnos: 15,
    observacoes:
      "Garantia estendida de 15 anos atrelada a contrato de manutenção preventiva anual (revisão de pintura, sanca e tratamento acústico).",
  },
];

export const getCasoBySlug = (slug: string) =>
  CASES_PREDIAIS.find((c) => c.slug === slug);