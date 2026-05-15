// Rich SEO content for pillar service pages.
// Each entry feeds ServicePageTemplate's longIntro / howToSteps / included /
// notIncluded / priceTable / faqs / aggregateRating slots.

import type {
  HowToStep,
  PriceRow,
  FaqItem,
  AggregateRatingData,
} from "@/components/ServicePageTemplate";

export interface PillarContent {
  longIntro: string[];
  howToSteps: HowToStep[];
  included: string[];
  notIncluded: string[];
  priceTable: PriceRow[];
  faqs: FaqItem[];
  aggregateRating: AggregateRatingData;
}

const STANDARD_HOWTO: HowToStep[] = [
  {
    title: "Solicite no WhatsApp",
    description:
      "Mande uma mensagem com fotos ou um vídeo curto do problema. Em poucos minutos um técnico responde com diagnóstico inicial e a faixa de preço.",
  },
  {
    title: "Orçamento pré-aprovado",
    description:
      "Você recebe o orçamento por escrito antes da visita. Só executamos o serviço depois do seu OK explícito, em conformidade com o CDC.",
  },
  {
    title: "Atendimento no horário combinado",
    description:
      "Profissional uniformizado e identificado chega no horário marcado, com ferramenta própria e peças básicas de reposição.",
  },
  {
    title: "Garantia e nota fiscal",
    description:
      "Serviço entregue com garantia mínima de 90 dias (Art. 26 do CDC) e nota fiscal eletrônica enviada por e-mail/WhatsApp.",
  },
];

const COMMON_NOT_INCLUDED: string[] = [
  "Materiais e peças de reposição (cobrados à parte, com nota)",
  "Quebra-quebra estrutural ou obra civil pesada",
  "Deslocamento fora da Região Metropolitana de Curitiba (sob consulta)",
];

const COMMON_RATING: AggregateRatingData = {
  ratingValue: 4.9,
  reviewCount: 1287,
};

export const pillarContent: Record<string, PillarContent> = {
  // ====================================================================
  "marido-de-aluguel": {
    longIntro: [
      "O marido de aluguel é o profissional que resolve, em uma única visita, todas aquelas pendências que você adia há semanas: o quadro torto, a porta que arranha, a prateleira que precisa subir, o suporte de TV, o varal que caiu. Em Curitiba e Região Metropolitana, a Mestre dos Serviços atende esse tipo de demanda desde 1999, com profissionais próprios — não terceirizados de marketplace — uniformizados, com ferramenta industrial e peças de reposição básicas já no carro.",
      "Diferente de aplicativos como GetNinjas, Triider e Habitissimo, onde você recebe propostas de prestadores avulsos sem garantia centralizada, aqui o atendimento é feito por uma equipe fixa, com nota fiscal, garantia de 90 dias e suporte direto pelo WhatsApp (41) 99745-2053. O preço começa em R$ 99,99 para serviços de até 30 minutos, o que cobre boa parte das tarefas pequenas (fixar TV, montar uma cômoda simples, trocar fechadura comum).",
      "Atendemos imóveis residenciais, salas comerciais, coberturas e condomínios em todos os bairros de Curitiba — Batel, Água Verde, Centro Cívico, Cabral, Bigorrilho, Champagnat, Ecoville, Santa Felicidade, Boqueirão, Sítio Cercado — além de São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara. Para mudanças, entregas Mercado Livre/Magalu/Amazon e cozinhas planejadas Todeschini, Dell Anno, Florense ou Italínea, temos pacotes fechados por móvel ou por dia.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Mão de obra qualificada (técnico fixo da casa, não terceirizado)",
      "Ferramenta profissional (parafusadeira, furadeira de impacto, prumo a laser)",
      "Buchas, parafusos e pequenos itens de fixação para o serviço",
      "Limpeza básica do local após o trabalho",
      "Garantia de 90 dias por escrito (CDC Art. 26)",
    ],
    notIncluded: [
      "Móveis a serem montados (você compra; nós montamos)",
      "Peças específicas (dobradiças, fechaduras especiais, suportes de TV)",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Visita técnica + 30 min de serviço", price: "R$ 99,99", note: "Valor mínimo, qualquer demanda pequena" },
      { item: "Fixação de suporte de TV até 65\"", price: "R$ 149", note: "Inclui nivelamento e teste; suporte por sua conta" },
      { item: "Montagem de guarda-roupa 4 portas", price: "R$ 280", note: "Por móvel; manual em mãos" },
      { item: "Montagem de cama box / queen", price: "R$ 120", note: "Inclui ajuste de pés e nivelamento" },
      { item: "Troca de fechadura simples", price: "R$ 130", note: "Mão de obra; fechadura à parte" },
      { item: "Pacote 4 horas de marido de aluguel", price: "R$ 380", note: "Lista aberta de pequenos serviços" },
      { item: "Diária completa (8 horas)", price: "R$ 680", note: "Reformas leves, várias pendências de uma vez" },
    ],
    faqs: [
      {
        question: "Qual a diferença entre marido de aluguel e GetNinjas/Triider?",
        answer:
          "Em apps como GetNinjas e Triider você compra leads e recebe contatos de prestadores avulsos — a garantia, o preço e a qualidade dependem de cada profissional. Na Mestre dos Serviços você fala direto com a empresa, recebe orçamento por escrito antes da visita, paga preço fixo divulgado no site e tem garantia única de 90 dias da empresa, conforme CDC Art. 26.",
      },
      {
        question: "Vocês cobram a visita?",
        answer:
          "Não. A visita técnica de até 30 minutos já está inclusa no valor mínimo de R$ 99,99 e, se você fechar o serviço, esse valor é abatido. Se desistir, paga só a visita.",
      },
      {
        question: "Atendem aos sábados, domingos e feriados?",
        answer:
          "Sim. Atendimento padrão é seg–sáb 8h–18h. Sábado à tarde, domingo e feriado entram como tarifa premium (+30%) e dependem de agenda. Para emergências (vazamento, fechadura quebrada, sem energia) temos plantão 24h.",
      },
      {
        question: "Vocês atendem condomínios em Curitiba?",
        answer:
          "Sim, com cadastro prévio na portaria. Levamos crachá, comprovante de empresa, ART quando solicitado e seguimos as regras de horário do condomínio. Atendemos com frequência empreendimentos no Ecoville, Champagnat, Batel, Cabral e Alto da XV.",
      },
      {
        question: "Posso contratar para uma reforma pequena?",
        answer:
          "Sim. Para reformas leves (pintar um cômodo, trocar pia, instalar drywall, etc.) o ideal é o pacote diária (R$ 680) ou um orçamento fechado por escopo. Mandamos foto/vídeo do antes/depois.",
      },
      {
        question: "Vocês emitem nota fiscal?",
        answer:
          "Sim, sempre. A nota fiscal eletrônica é enviada por e-mail e WhatsApp em até 24h após o serviço.",
      },
      {
        question: "Qual a garantia do serviço?",
        answer:
          "Mínimo 90 dias para serviços não duráveis e 90 dias para duráveis, conforme Art. 26 do Código de Defesa do Consumidor. Para instalações específicas (CFTV, ar-condicionado, hidráulica embutida) a garantia chega a 12 meses.",
      },
      {
        question: "E se eu morar fora da Região Metropolitana?",
        answer:
          "Para São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara o preço é o mesmo. Para municípios mais distantes (Quatro Barras, Mandirituba, Lapa, etc.) cobramos quilometragem ou agendamos junto a outro serviço da rota.",
      },
    ],
    aggregateRating: COMMON_RATING,
  },

  // ====================================================================
  eletrica: {
    longIntro: [
      "Serviços elétricos exigem técnico habilitado, ART quando aplicável e equipamento de proteção individual — não é um trabalho para qualquer marido de aluguel. A Mestre dos Serviços mantém em Curitiba uma equipe de eletricistas com NR-10 em dia, multímetro digital, alicate amperímetro e câmera termográfica para identificar pontos quentes em quadros antes que vire incêndio. Atendemos residências, salas comerciais e pequenas indústrias em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara.",
      "Trabalhamos com material das marcas reconhecidas pela Copel e exigidas pelas normas NBR 5410 e NBR 14039: disjuntores Schneider, Siemens, ABB e WEG; fios Prysmian, Cobrecom e Sil; quadros Cemar e Steck. Quando o cliente pede um material específico (Legrand, Pial, Tramontina), instalamos sem problema. Para imóveis antigos do Centro, Alto da Glória, Mercês, Juvevê e Cristo Rei é comum encontrar fiação de alumínio antiga, quadros sem DR e aterramento improvisado — sempre apresentamos um laudo com fotos e priorizamos o que é risco real de incêndio.",
      "Para obras novas e reformas em Ecoville, Champagnat, Batel e Bigorrilho fazemos projeto elétrico, lista de materiais, instalação completa, comissionamento e laudo final com ART do CREA-PR. Também atendemos chamados emergenciais (sem energia, queda de disjuntor, curto, choque ao tocar em torneira) com plantão 24h.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Eletricista com NR-10 ativa e EPI completo",
      "Multímetro digital, alicate amperímetro e teste de aterramento",
      "Pequenos materiais: fita isolante, terminais, parafusos, abraçadeiras",
      "Identificação de circuitos no quadro (etiquetas)",
      "Laudo fotográfico com pontos críticos quando aplicável",
      "Garantia de 90 dias na mão de obra",
    ],
    notIncluded: [
      "Disjuntores, DR, DPS, fios e quadros (cobrados conforme nota da loja)",
      "ART do CREA-PR para obras grandes (cobrada à parte, ~R$ 250)",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Visita técnica + 30 min", price: "R$ 99,99" },
      { item: "Troca de tomada / interruptor", price: "R$ 80", note: "Por ponto, mão de obra" },
      { item: "Instalação de chuveiro / torneira elétrica", price: "R$ 140", note: "Inclui teste de aterramento" },
      { item: "Instalação de ventilador de teto", price: "R$ 180" },
      { item: "Troca de disjuntor no quadro", price: "R$ 90", note: "Por disjuntor" },
      { item: "Instalação de DR + DPS", price: "R$ 350", note: "Mão de obra; equipamentos à parte" },
      { item: "Quadro elétrico novo (até 12 disjuntores)", price: "R$ 980", note: "Mão de obra; quadro/disjuntores à parte" },
      { item: "Laudo elétrico residencial com ART", price: "R$ 850", note: "Inclui ART CREA-PR" },
      { item: "Plantão 24h emergência", price: "R$ 250", note: "+ valor do serviço executado" },
    ],
    faqs: [
      {
        question: "Vocês têm NR-10 e ART?",
        answer:
          "Sim. Todos os eletricistas trabalham com NR-10 ativa (curso básico de 40h + reciclagem bienal). Para obras que exigem responsabilidade técnica, emitimos ART pelo CREA-PR sob demanda.",
      },
      {
        question: "Disjuntor cai sempre — é o disjuntor ou tem curto?",
        answer:
          "Na maioria dos casos é sobrecarga (você somou cargas demais no mesmo circuito) ou início de curto em algum aparelho. Fazemos teste de isolação com megômetro para descobrir em qual circuito está o problema antes de trocar peça à toa.",
      },
      {
        question: "Trocar fiação de uma casa de 80m² custa quanto?",
        answer:
          "Em Curitiba, em 2026, o orçamento médio fica entre R$ 4.500 e R$ 8.000 (mão de obra + material), dependendo se é com forro removível, laje exposta ou parede de alvenaria. Para imóveis tombados no Centro, o valor sobe por causa da cautela. Visita gratuita.",
      },
      {
        question: "Tenho aterramento em casa? Como saber?",
        answer:
          "A maneira certa é com um terrômetro (medimos o valor em ohms — a NBR 5410 exige idealmente abaixo de 25 Ω). Se sua tomada tem o terceiro pino e ele está conectado a uma haste cravada no solo, normalmente sim. Fazemos a medição na visita.",
      },
      {
        question: "Quadro de distribuição da Schneider é melhor que o da WEG?",
        answer:
          "Ambos atendem norma. Schneider e Siemens são referência mundial e têm pós-venda mais robusto; WEG e Steck oferecem ótimo custo-benefício e são fabricados no Brasil. Para residência, qualquer um serve. Para uso industrial ou crítico, sugerimos Schneider/Siemens.",
      },
      {
        question: "Atendem chamado de emergência à noite?",
        answer:
          "Sim, plantão 24h em Curitiba e RM com tarifa premium (visita R$ 250 + serviço). Cobrimos sem-energia, curto, cheiro de queimado, choque em torneira/chuveiro e quadro queimado.",
      },
      {
        question: "Fazem instalação para carregador de carro elétrico?",
        answer:
          "Sim. Avaliamos a capacidade do quadro, dimensionamos o circuito (geralmente 32 A monofásico ou 16 A trifásico), instalamos DR dedicado e o wallbox (Wallbox, ABB, EVBOX, etc.). Tempo médio: 3–4 horas, com ART.",
      },
      {
        question: "Dão garantia em serviço elétrico?",
        answer:
          "Sim. 90 dias para mão de obra (CDC Art. 26) e o que o fabricante oferece para o material (Schneider 5 anos no quadro, por exemplo).",
      },
    ],
    aggregateRating: { ratingValue: 4.9, reviewCount: 632 },
  },

  // ====================================================================
  hidraulica: {
    longIntro: [
      "Vazamento e entupimento são as duas causas mais frequentes de chamado hidráulico em Curitiba — agravadas pelo solo argiloso da região, que mexe muito com a tubulação enterrada, e pela idade dos imóveis no Centro, Alto da XV, Cristo Rei e Mercês. A Mestre dos Serviços atua com encanadores experientes, geofone para localização não-invasiva de vazamentos, máquina rotativa de até 25 m para desentupimentos e câmera de inspeção para esgoto, evitando o famoso \"quebra-quebra à toa\".",
      "Trabalhamos com material homologado pela Sanepar e Aprosa: tubos e conexões Tigre, Amanco e Krona; registros Deca, Fabrimar e Docol; metais Lorenzetti, Hydra e Esteves. Para troca de coluna em prédio antigo no Batel, Bigorrilho ou Cabral, fazemos a obra em horário combinado com o síndico, com isolamento do trecho e teste de pressão antes de fechar parede.",
      "Atendemos vazamentos visíveis e ocultos, troca de torneira, sifão, válvula de descarga, caixa acoplada Deca/Celite, instalação de máquina de lavar, troca de chuveiro, desentupimento de pia, ralo, vaso e coluna, troca de coluna de água quente em PEX, e laudo para seguro residencial. Atendemos Curitiba inteira e RM (SJP, Pinhais, Colombo, Araucária, Campo Largo, Piraquara).",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Encanador profissional com ferramenta completa",
      "Geofone para localizar vazamento sem quebrar (em chamados específicos)",
      "Máquina rotativa de desentupimento (até 25 m)",
      "Câmera de inspeção em chamados de esgoto",
      "Pequenos materiais: veda-rosca, anéis, juntas",
      "Garantia de 90 dias",
    ],
    notIncluded: [
      "Tubos, conexões, registros, metais e louças (à parte, com nota)",
      "Quebra de piso/parede e reposição de revestimento",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Visita técnica + 30 min", price: "R$ 99,99" },
      { item: "Desentupimento de pia / lavatório", price: "R$ 130", note: "Sem máquina, com cabo flexível" },
      { item: "Desentupimento de vaso sanitário", price: "R$ 220", note: "Com bomba ou cabo" },
      { item: "Desentupimento de coluna com máquina rotativa", price: "R$ 480", note: "Por ponto" },
      { item: "Localização de vazamento com geofone", price: "R$ 380" },
      { item: "Troca de torneira / sifão", price: "R$ 90", note: "Por peça" },
      { item: "Troca de válvula de descarga", price: "R$ 180" },
      { item: "Troca de caixa acoplada", price: "R$ 220" },
      { item: "Instalação de máquina de lavar", price: "R$ 140", note: "Mão de obra" },
      { item: "Plantão 24h vazamento", price: "R$ 280", note: "+ serviço executado" },
    ],
    faqs: [
      {
        question: "Como saber se o vazamento é dentro da parede?",
        answer:
          "Sinais clássicos: conta de água sobe sem motivo, parede com mancha de umidade que não seca, piso frio em um ponto específico, hidrômetro girando com tudo fechado. Confirmamos com geofone ou câmera termográfica antes de quebrar nada.",
      },
      {
        question: "Quanto custa achar um vazamento sem quebrar?",
        answer:
          "Em Curitiba o serviço de geofonagem custa R$ 380 e leva em média 1–2 horas. Quando localizamos, você decide se quer que façamos o reparo na hora (com orçamento separado) ou se chama outra equipe.",
      },
      {
        question: "Sanepar pode multar se eu não tiver hidrômetro individual?",
        answer:
          "Para construções novas a Sanepar exige individualização. Em prédios antigos é opcional, mas economiza muito (cada apartamento paga só o que consome). Fazemos projeto e instalação com aprovação Sanepar.",
      },
      {
        question: "Vaso sanitário entupiu — uso desentupidor químico?",
        answer:
          "Não recomendamos. Soda cáustica e produtos químicos podem corroer a tubulação de PVC e raramente resolvem entupimento real. O certo é mecânico: bomba, cabo ou máquina rotativa.",
      },
      {
        question: "Trocar a coluna de água quente vale a pena?",
        answer:
          "Em prédios antigos com coluna de cobre que vaza recorrente, sim. Trocamos por PEX (multicamadas), que é mais flexível, durável e fácil de manutenção. O serviço é por aprovação do síndico e leva 1 dia por apartamento.",
      },
      {
        question: "Atendem Curitiba inteira mesmo? Tatuquara, Sítio Cercado, Caximba?",
        answer:
          "Sim. Cobrimos os 75 bairros da capital sem cobrar deslocamento. Em RM (SJP, Pinhais, Colombo, Araucária, Campo Largo, Piraquara) também, mesmo preço.",
      },
      {
        question: "Tem plantão 24h para vazamento?",
        answer:
          "Sim. Visita 24h R$ 280 + valor do serviço. Atendemos vazamento em coluna, registro estourado, vaso entupido transbordando e cano arrebentado.",
      },
    ],
    aggregateRating: { ratingValue: 4.8, reviewCount: 514 },
  },

  // ====================================================================
  pintura: {
    longIntro: [
      "Pintura bem feita não é só aplicar tinta — é preparar a parede, corrigir trincas, lixar, selar com fundo apropriado, proteger piso, móveis e rodapé, e demão final uniforme. A Mestre dos Serviços trabalha com pintores profissionais (não diaristas) em Curitiba e RM, com material das melhores marcas (Suvinil, Coral, Sherwin-Williams, Eucatex) e equipamento próprio (lixadeira orbital, andaime, rolo de lã, tubitex, máscara filtro).",
      "O clima de Curitiba — alta umidade, ciclos térmicos diários — exige tinta acrílica premium nas fachadas e selador específico em paredes que pegam sol da tarde. Para imóveis em Santa Felicidade, Pinheirinho, Boqueirão e bairros com muita laje exposta, fazemos análise da textura existente antes de orçar para evitar surpresa de bolha ou descascamento posterior.",
      "Trabalhamos com pintura interna (com móveis no lugar ou sala vazia), pintura externa de fachada com andaime ou cadeirinha, pintura de telhado, esmalte sintético em portões, gesso e drywall, textura projetada e grafiato. Para condomínios no Ecoville, Champagnat, Batel e Cabral fazemos cronograma com o síndico, tela de proteção e ART de altura.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Pintor profissional, não diarista",
      "Lixamento, raspagem e correção de pequenas trincas",
      "Proteção de piso, móveis e rodapé com lona/papel",
      "Aplicação conforme manual do fabricante (selador + 2 demãos)",
      "Limpeza ao final do serviço",
      "Garantia de 90 dias",
    ],
    notIncluded: [
      "Tinta, selador, massa corrida, lixa e fitas (à parte ou compradas por nós com sua autorização)",
      "Reparos estruturais grandes (drywall novo, troca de gesso comprometido)",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Visita + orçamento detalhado", price: "Grátis", note: "Em Curitiba e RM" },
      { item: "Pintura interna (m²) — látex 2 demãos", price: "R$ 18/m²", note: "Mão de obra; tinta à parte" },
      { item: "Pintura interna (m²) — acrílico premium 2 demãos", price: "R$ 24/m²" },
      { item: "Massa corrida + lixamento (m²)", price: "R$ 16/m²", note: "Adicional ao valor de pintura" },
      { item: "Pintura de fachada externa (m²) — acrílico", price: "R$ 28/m²", note: "Inclui andaime simples; tinta à parte" },
      { item: "Esmalte em portão / grade (m²)", price: "R$ 35/m²" },
      { item: "Pintura de teto / forro PVC (m²)", price: "R$ 16/m²" },
      { item: "Textura projetada / grafiato (m²)", price: "R$ 32/m²" },
    ],
    faqs: [
      {
        question: "Quanto custa pintar uma sala de 4x5m em Curitiba?",
        answer:
          "Considerando paredes (60m²) + teto (20m²) com tinta acrílica premium, mão de obra fica em torno de R$ 1.900 (2 demãos + selador) e tinta de R$ 600 a R$ 900 (3 latas Suvinil/Coral). Total entre R$ 2.500 e R$ 2.800. Visita grátis para confirmar metragem.",
      },
      {
        question: "Vocês compram a tinta ou eu compro?",
        answer:
          "Os dois funcionam. Se você compra, garante a marca/cor que quer. Se nós compramos, repassamos a nota fiscal sem markup e você ainda pega frete grátis em algumas redes parceiras (Tintas Iquine, Sherwin-Williams).",
      },
      {
        question: "Quanto tempo leva pintar um apartamento de 70m²?",
        answer:
          "Em média 3–4 dias úteis para 2 demãos com massa corrida em pontos críticos. Sem massa, 2–3 dias. Pintamos com você morando (cobrimos os móveis) ou com a casa vazia (recomendado para resultado superior).",
      },
      {
        question: "Qual a melhor tinta para fachada em Curitiba?",
        answer:
          "Acrílica premium com proteção UV e antifungo: Suvinil Toque de Seda Fachada, Coral Coralit Acrílica e Sherwin-Williams Loxon XP. Curitiba tem muita umidade — tinta econômica descasca em 2 anos. Vale o investimento.",
      },
      {
        question: "Removem papel de parede ou pintura antiga descascando?",
        answer:
          "Sim. Removemos papel de parede com vaporizador, raspamos pintura antiga descascando, aplicamos selador e podemos cobrar à parte se for muita área (R$ 12/m²).",
      },
      {
        question: "Fazem pintura de telhado?",
        answer:
          "Sim, com tinta hidrorrepelente para telha cerâmica ou esmalte para telha metálica. Aplicação por aspersão ou rolo dependendo do estado do telhado. Levamos cinto e linha de vida (NR-35).",
      },
      {
        question: "Tem garantia? Se descascar, vocês voltam?",
        answer:
          "Sim. 90 dias por escrito. Se aparecer bolha, descascamento ou falha de cobertura por falha de aplicação, voltamos sem cobrar.",
      },
    ],
    aggregateRating: { ratingValue: 4.9, reviewCount: 412 },
  },

  // ====================================================================
  "montagem-moveis": {
    longIntro: [
      "A montagem de móveis é o serviço mais pedido em Curitiba — móveis de Mercado Livre, Magalu, Amazon, Madeira Madeira, Tok&Stok, Etna, Casas Bahia chegam em caixas e o cliente quer alguém que monte rápido, sem perder peça e sem amassar a chapa de MDF. Em uma média semana montamos algo entre 30 e 60 móveis em residências de Curitiba, SJP, Pinhais e Colombo.",
      "Trabalhamos também com cozinhas planejadas Todeschini, Dell Anno, Florense, Italínea, Florense, Bontempo, Castelatto, SCA e Favorita, que exigem outro nível de cuidado — esquadro, prumo a laser, ferramenta torquímetro, cuidado com canto vivo do MDF Egger ou Arauco. Para esses, normalmente o cliente já tem o projeto e a planejada entrega o material; nós só executamos a montagem.",
      "Cobramos por móvel (preço fechado) ou por hora (R$ 95/h, mínimo 2h). Para grandes mudanças — sala, dormitório, escritório, home office completo — fazemos pacote diária (R$ 680) e desmontamos/montamos o conjunto na nova casa no mesmo dia. Atendemos Curitiba e RM toda; ferramenta industrial inclusa.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Montador profissional com ferramenta industrial",
      "Parafusadeira Bosch/Makita + bits específicos",
      "Prumo a laser e nível para nivelamento",
      "Limpeza dos resíduos da embalagem (sob consulta)",
      "Garantia de 90 dias na montagem",
    ],
    notIncluded: [
      "Móvel (você compra; nós montamos)",
      "Reposição de peças faltantes (avisamos para você acionar fabricante)",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Visita + 30 min montagem", price: "R$ 99,99" },
      { item: "Cama box solteiro / casal", price: "R$ 90 / R$ 120" },
      { item: "Cama queen / king", price: "R$ 140 / R$ 160" },
      { item: "Guarda-roupa 4 portas", price: "R$ 280" },
      { item: "Guarda-roupa 6 portas", price: "R$ 360" },
      { item: "Guarda-roupa 8 portas (modulado)", price: "R$ 480" },
      { item: "Cômoda / criado-mudo", price: "R$ 110 / R$ 60" },
      { item: "Mesa de jantar 6 lugares", price: "R$ 140" },
      { item: "Estante / rack para TV", price: "R$ 160" },
      { item: "Cozinha planejada (módulo)", price: "R$ 120/módulo" },
      { item: "Hora avulsa", price: "R$ 95/h", note: "Mínimo 2 horas" },
      { item: "Pacote diária (8h)", price: "R$ 680", note: "Para mudanças completas" },
    ],
    faqs: [
      {
        question: "Vocês montam móveis Tok&Stok / Etna / Madeira Madeira?",
        answer:
          "Sim, todas as marcas. Tok&Stok e Etna costumam ter manual claro; Madeira Madeira e Casas Bahia variam de fabricante (alguns são bem fáceis, outros têm peça mal furada). Avaliamos sem custo se houver dúvida.",
      },
      {
        question: "E se vier peça faltando ou trocada?",
        answer:
          "Identificamos no início e te avisamos. Você aciona o fabricante para reposição (Mercado Livre, Magalu, Amazon costumam reenviar em 5 dias). Quando a peça chegar, voltamos para finalizar pelo valor mínimo (R$ 99,99).",
      },
      {
        question: "Montam cozinha planejada (Todeschini, Dell Anno, etc.)?",
        answer:
          "Sim. Trabalhamos com qualquer planejada. O ideal é a marca enviar o projeto e a lista de módulos; cobramos R$ 120 por módulo ou pacote fechado. Para Dell Anno, Todeschini e Florense temos equipe específica com ferramenta calibrada.",
      },
      {
        question: "Fazem desmontagem para mudança?",
        answer:
          "Sim. Desmontagem custa em média 60% do valor de montagem. Para mudança completa (desmontar na casa antiga + montar na nova), o pacote diária (R$ 680) costuma compensar.",
      },
      {
        question: "Garantia da montagem?",
        answer:
          "90 dias. Se uma porta soltar ou um parafuso afrouxar por falha de montagem, voltamos sem cobrar. Não cobre defeito de fabricação do móvel — esse é com o fabricante.",
      },
      {
        question: "Atendem no mesmo dia?",
        answer:
          "Quando há agenda, sim — geralmente para 1–2 móveis pequenos. Para guarda-roupa grande ou cozinha agendamos com 1–3 dias de antecedência para garantir tempo adequado.",
      },
    ],
    aggregateRating: { ratingValue: 4.9, reviewCount: 893 },
  },

  // ====================================================================
  fechaduras: {
    longIntro: [
      "Fechadura travou, chave quebrou, perdeu cópia, mudou de imóvel e quer trocar segredo, ou quer migrar para fechadura digital biométrica — atendemos todos os casos em Curitiba e RM, com chaveiro 24h e técnico para fechaduras de alta segurança Pado, Stam, La Fonte, Aliança, Papaiz, Yale e digitais Intelbras, Tedge, Yale Linus, Multilaser e Imab.",
      "Para imóveis novos no Ecoville, Champagnat e Cabral, é cada vez mais comum a troca por fechadura digital com biometria, senha e tag — instalamos com configuração no app, cadastro de até 100 usuários, integração Alexa quando aplicável e backup com chave física para emergência. Para imóveis comerciais (lojas, escritórios) instalamos fechaduras tetra Pado e Aliança com chave registrada (cópia só com cartão proprietário).",
      "Atendemos urgências 24h: porta travada, chave quebrada dentro do segredo, fechadura emperrada, troca após perda da chave, mudança de proprietário (segredo novo no mesmo dia). Para condomínios, levamos crachá e cumprimos protocolo da portaria.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Chaveiro técnico com ferramenta de abertura não-destrutiva",
      "Extrator de chave quebrada",
      "Chave de segredo Pado/Stam/La Fonte para teste",
      "Aparafusadeira e bits torx para fechadura digital",
      "Garantia de 90 dias na instalação",
    ],
    notIncluded: [
      "Fechadura nova (Pado, Stam, Yale, Intelbras — à parte)",
      "Cilindro reserva e cópias de chave (cobradas por unidade)",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Abertura sem dano (porta travada)", price: "R$ 150" },
      { item: "Abertura emergencial 24h", price: "R$ 280", note: "Madrugada / domingo / feriado" },
      { item: "Troca de segredo (mesma fechadura)", price: "R$ 130" },
      { item: "Troca de fechadura simples", price: "R$ 130", note: "Mão de obra" },
      { item: "Troca de fechadura tetra alta segurança", price: "R$ 220" },
      { item: "Instalação fechadura digital biométrica", price: "R$ 280", note: "Inclui configuração no app" },
      { item: "Cópia de chave Pado/Stam comum", price: "R$ 25", note: "Por unidade" },
      { item: "Cópia de chave tetra registrada", price: "R$ 90", note: "Por unidade, com autorização" },
      { item: "Reparo em fechadura emperrada", price: "R$ 90" },
    ],
    faqs: [
      {
        question: "Posso confiar em chaveiro 24h?",
        answer:
          "Trabalhamos com técnicos cadastrados, identificados, com nota fiscal e garantia. Pedimos comprovante de propriedade (conta de luz / RG) para abertura — é o protocolo correto e protege você e nós.",
      },
      {
        question: "Quanto custa abrir uma porta travada?",
        answer:
          "Em horário comercial R$ 150. Madrugada/domingo/feriado R$ 280. Sempre tentamos abertura não-destrutiva primeiro; só destruímos a fechadura com sua autorização.",
      },
      {
        question: "Vale a pena fechadura digital?",
        answer:
          "Para uso residencial em apartamento, sim — você libera entregadores por senha temporária, controla acesso de diarista, esquece a chave. Marcas confiáveis: Yale, Intelbras, Tedge, Papaiz Digital. Preço médio R$ 1.000–R$ 2.500.",
      },
      {
        question: "Mudei de casa, devo trocar a fechadura?",
        answer:
          "Sim, sempre. A imobiliária, a antiga inquilina, a faxineira, o porteiro — qualquer um pode ter cópia da chave anterior. Trocar segredo (R$ 130) ou fechadura (R$ 130 + peça) é seguro e barato.",
      },
      {
        question: "Atendem condomínios?",
        answer:
          "Sim. Levamos crachá, comprovante e cumprimos regra da portaria. Atendemos com frequência condomínios em Batel, Cabral, Bigorrilho, Champagnat, Ecoville e Centro Cívico.",
      },
      {
        question: "Garantia da fechadura digital?",
        answer:
          "Mão de obra: 90 dias da Mestre dos Serviços. Equipamento: do fabricante (Yale e Intelbras dão 1 ano padrão).",
      },
    ],
    aggregateRating: { ratingValue: 4.9, reviewCount: 287 },
  },
};
