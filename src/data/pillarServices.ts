import { KITCHEN_PRICE_COPY } from "@/lib/kitchenQuote";
import { INFORMATICA_LOOSE_COPY, INFORMATICA_PACKAGE_COPY } from "@/config/informaticaPricing";
import { BENCH_DIAGNOSIS_NOTE } from "@/config/serviceMinimums";
import { INSTALLATION_PRICE_COPY, INSTALLATION_PRICING, formatInstallationCents } from "@/lib/installationQuote";
// Rich SEO content for pillar service pages.
// Each entry feeds ServicePageTemplate's longIntro / howToSteps / included /
// notIncluded / priceTable / faqs slots.

import type {
  HowToStep,
  PriceRow,
  FaqItem,
} from "@/components/ServicePageTemplate";

export interface PillarContent {
  longIntro: string[];
  howToSteps: HowToStep[];
  included: string[];
  notIncluded: string[];
  priceTable: PriceRow[];
  faqs: FaqItem[];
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

;

export const pillarContent: Record<string, PillarContent> = {
  // ====================================================================
  "marido-de-aluguel": {
    longIntro: [
      "O marido de aluguel é o profissional que resolve, em uma única visita, todas aquelas pendências que você adia há semanas: o quadro torto, a porta que arranha, a prateleira que precisa subir, o suporte de TV, o varal que caiu. Em Curitiba e Região Metropolitana, a Mestre dos Serviços atende esse tipo de demanda desde 1999, com profissionais próprios — não terceirizados de marketplace — uniformizados, com ferramenta industrial e peças de reposição básicas já no carro.",
      `Diferente de aplicativos como GetNinjas, Triider e Habitissimo, onde você recebe propostas de prestadores avulsos sem garantia centralizada, aqui o atendimento é feito por uma equipe fixa, com nota fiscal, garantia de 90 dias e suporte direto pelo WhatsApp. Para fixações, a referência é ${INSTALLATION_PRICE_COPY}; materiais, acesso e condições são confirmados antes da contratação.`,
      "Atendemos imóveis residenciais, salas comerciais, coberturas e condomínios em todos os bairros de Curitiba — Batel, Água Verde, Centro Cívico, Cabral, Bigorrilho, Champagnat, Ecoville, Santa Felicidade, Boqueirão, Sítio Cercado — além de São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara. Para mudanças, entregas Mercado Livre/Magalu/Amazon e cozinhas planejadas Todeschini, Dell Anno, Florense ou Italínea, temos pacotes fechados por móvel ou por dia.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Mão de obra qualificada (técnico fixo da casa, não terceirizado)",
      "Ferramenta profissional (parafusadeira, furadeira de impacto, prumo a laser)",
      "Medição, alinhamento e fixação de acordo com o escopo confirmado",
      "Limpeza básica do local após o trabalho",
      "Garantia de 90 dias por escrito (CDC Art. 26)",
    ],
    notIncluded: [
      "Móveis a serem montados (você compra; nós montamos)",
      "Peças específicas (dobradiças, fechaduras especiais, suportes de TV)",
      "Materiais e fixadores, conforme orçamento e disponibilidade",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Mínimo/visita (até 20 min)", price: "R$ 99,99", note: "Visita incluída no serviço; nunca somada por cima" },
      { item: "Fixação de quadro ou varão em alvenaria (por furo)", price: formatInstallationCents(INSTALLATION_PRICING.masonryHoleCents).replace(/\u00a0/g, " ") + "/furo", note: "Mão de obra; outras superfícies sob avaliação" },
      { item: "Mão de obra por tempo (cada bloco adicional de 20 min)", price: "+ " + formatInstallationCents(INSTALLATION_PRICING.timeBlockCents).replace(/\u00a0/g, " "), note: "Somado ao 1º bloco de R$ 99,99; 1h = R$ 299,99. Modalidade alternativa ao preço por furo" },
      { item: "Instalação do suporte de TV na parede", price: "R$ 149", note: "Serviço de fixação. Não inclui colocar a TV no suporte" },
      { item: "Colocar a TV no suporte", price: "A partir de R$ 100", note: "Até 43\": 10% do valor da TV; acima de 43\": 30% do valor da TV (exige 2 pessoas e inclui a responsabilidade pelo aparelho). Ex.: TV 32\" de R$ 800 → R$ 100; TV 50\" de R$ 3.000 → R$ 900. Você pode colocar a TV por conta própria: deixamos o suporte instalado e a fiação passada" },
      { item: "Montagem de guarda-roupa / armário — a cada 2 portas por vão", price: "R$ 200", note: "Porta de correr: R$ 200 por porta. Gaveta sem corrediça R$ 50; com corrediça R$ 100. Portas de espelho à parte" },
      { item: "Montagem de cama box / queen", price: "R$ 120", note: "Inclui ajuste de pés e nivelamento" },
      { item: "Troca de fechadura simples", price: "A partir de R$ 150", note: "Mão de obra; fechadura à parte. Não fazemos chave" },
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
          "Não. A visita já está inclusa no mínimo de R$ 99,99 (até 20 minutos, contados de quando o prestador estaciona até finalizar o atendimento) e, se você fechar o serviço, esse valor é abatido. Se desistir, paga só a visita.",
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
      { item: "Troca de chuveiro, tomada, interruptor ou lâmpada", price: "R$ 149,99", note: "Por ponto, mão de obra. Tomada de 20 A exige fiação de no mínimo 4 mm² (6 mm² é o ideal)" },
      { item: "Demais serviços elétricos — mínimo fora de emergência", price: "R$ 300", note: "Piso da visita técnica quando não é chuveiro, tomada, interruptor ou lâmpada. Varia com deslocamento, situação e testes" },
      { item: "Troca de disjuntor no quadro", price: "R$ 300", note: "Mínimo; inclui identificação do disjuntor e testes" },
      { item: "Instalação de ventilador de teto", price: "R$ 300", note: "Mínimo" },
      { item: "Emergência elétrica (sem luz / curto / cheiro de queimado)", price: "R$ 500", note: "Mínimo. Não atendemos emergência em Colombo e Piraquara; fora do horário comercial só com insumos no local" },
      { item: "Instalação de DR + DPS", price: "R$ 350", note: "Mão de obra; equipamentos à parte" },
      { item: "Quadro elétrico novo (até 12 disjuntores)", price: "R$ 980", note: "Mão de obra; quadro/disjuntores à parte" },
      { item: "Laudo elétrico residencial com ART", price: "R$ 850", note: "Inclui ART CREA-PR" },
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
          "Atendemos emergência elétrica com mínimo de R$ 500 (sem energia, curto, cheiro de queimado, choque em torneira/chuveiro e quadro queimado). Fora do horário comercial (segunda a sábado, das 08h às 20h) só é possível atender se houver insumos para resolver o problema no momento. Não atendemos emergência em Colombo e Piraquara — nessas cidades, somente com agendamento.",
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
      { item: "Visita técnica + 20 min", price: "R$ 99,99" },
      { item: "Desentupimento de pia / lavatório", price: "R$ 130", note: "Sem máquina, com cabo flexível" },
      { item: "Desentupimento de vaso sanitário", price: "R$ 220", note: "Com bomba ou cabo" },
      { item: "Desentupimento de coluna com máquina rotativa", price: "R$ 480", note: "Por ponto" },
      { item: "Localização de vazamento com geofone", price: "R$ 380" },
      { item: "Troca de torneira / sifão", price: "R$ 99,99", note: "Por peça" },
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
      { item: "Pintura lisa simples (m² por demão)", price: "R$ 19,99/m²", note: "Promocional — paredes em bom estado, sem massa, látex econômico" },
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
      { item: "Visita + 20 min montagem", price: "R$ 99,99" },
      { item: "Cama box solteiro / casal", price: "R$ 90 / R$ 120" },
      { item: "Cama queen / king", price: "R$ 140 / R$ 160" },
      { item: "Guarda-roupa 4 portas", price: "R$ 280" },
      { item: "Guarda-roupa 6 portas", price: "R$ 360" },
      { item: "Guarda-roupa 8 portas (modulado)", price: "R$ 480" },
      { item: "Cômoda / criado-mudo", price: "R$ 110 / R$ 60" },
      { item: "Mesa de jantar 6 lugares", price: "R$ 140" },
      { item: "Estante / rack para TV", price: "R$ 160" },
      { item: "Cozinha planejada", price: "Avaliação técnica por projeto" },
      { item: "Cozinha modulada", price: "A partir de R$ 250 por módulo térreo", note: KITCHEN_PRICE_COPY },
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
          "Sim. Trabalhamos com qualquer planejada. O ideal é a marca enviar o projeto e a lista de módulos; o orçamento é por projeto, não pela tabela da cozinha modulada. Para Dell Anno, Todeschini e Florense temos equipe específica com ferramenta calibrada.",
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
  },

  // ====================================================================
  fechaduras: {
    longIntro: [
      "Fechadura travou, você mudou de imóvel e quer trocar a fechadura, ou quer migrar para uma fechadura digital biométrica — instalamos e trocamos fechaduras simples, tetra de alta segurança e digitais das marcas Pado, Stam, La Fonte, Aliança, Papaiz, Yale, Intelbras, Tedge, Yale Linus, Multilaser e Imab em Curitiba e RM. Para fazer chave, copiar chave ou abrir porta travada, encaminhamos a parceiros chaveiros de confiança: não fazemos chave e não somos chaveiros.",
      "Para imóveis novos no Ecoville, Champagnat e Cabral, é cada vez mais comum a troca por fechadura digital com biometria, senha e tag — instalamos com configuração no app, cadastro de até 100 usuários, integração Alexa quando aplicável e backup com chave física para emergência. Para imóveis comerciais (lojas, escritórios) instalamos fechaduras tetra Pado e Aliança com chave registrada (cópia só com cartão proprietário).",
      "Não atendemos emergência em fechaduras: não há plantão 24h nem promessa de \"segredo novo no mesmo dia\" como atendimento de urgência. O serviço acontece conforme disponibilidade e agendamento, com valor fechado por escrito antes da execução. Para condomínios, levamos crachá e cumprimos o protocolo da portaria.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Instalação e troca de fechadura por técnico próprio",
      "Configuração de fechadura digital no app e cadastro de usuários",
      "Aparafusadeira e bits torx para fechadura digital",
      "Garantia de 90 dias na instalação",
    ],
    notIncluded: [
      "Fechadura nova (Pado, Stam, Yale, Intelbras — à parte)",
      "Fazer ou copiar chave — encaminhamos a parceiros chaveiros",
      "Abertura de porta travada — encaminhamos a parceiros chaveiros",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Instalação de fechadura eletrônica (mão de obra)", price: "R$ 300", note: "Equipamento à parte; sem atendimento emergencial" },
      { item: "Troca de fechadura simples (mão de obra)", price: "A partir de R$ 150", note: "Peça à parte" },
      { item: "Troca de fechadura tetra alta segurança (mão de obra)", price: "R$ 220", note: "Peça à parte" },
      { item: "Reparo em fechadura emperrada", price: "R$ 99,99", note: "Horário comercial" },
      { item: "Chave, cópia ou abertura de porta — via parceiro chaveiro", price: "R$ 500", note: "Valor de referência; não fazemos chave e não temos plantão 24h" },
    ],
    faqs: [
      {
        question: "Vocês são chaveiros? Fazem chave?",
        answer:
          "Não. Não fazemos chave, não copiamos chave e não abrimos porta travada. Para esses casos encaminhamos a parceiros chaveiros de confiança, com valor de referência de ~R$ 500 para quase qualquer tipo de serviço e sem atendimento 24h.",
      },
      {
        question: "Vocês atendem emergência em fechadura?",
        answer:
          "Não. Não há plantão 24h nem atendimento emergencial para fechaduras. O serviço é agendado conforme disponibilidade, e o valor é confirmado por escrito antes da execução.",
      },
      {
        question: "Quanto custa instalar uma fechadura eletrônica?",
        answer:
          "A partir de R$ 300, somente mão de obra — o equipamento é à parte. Inclui instalação, configuração no app e cadastro de usuários.",
      },
      {
        question: "Vale a pena fechadura digital?",
        answer:
          "Para uso residencial em apartamento, sim — você libera entregadores por senha temporária, controla acesso de diarista, esquece a chave. Marcas confiáveis: Yale, Intelbras, Tedge, Papaiz Digital. Preço médio R$ 1.000–R$ 2.500.",
      },
      {
        question: "Mudei de casa, devo trocar a fechadura?",
        answer:
          "Sim, sempre. A imobiliária, a antiga inquilina, a faxineira, o porteiro — qualquer um pode ter cópia da chave anterior. Trocar a fechadura é seguro e barato; a mão de obra parte de R$ 130 e o valor final é confirmado por escrito antes.",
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
  },

  // ====================================================================
  "ar-condicionado": {
    longIntro: [
      "Instalação, manutenção e conserto de ar-condicionado em Curitiba e Região Metropolitana com técnicos certificados pelo SENAI/CFTV refrigeração e equipamento próprio (vacuômetro, manifold, recolhedora de gás R-410A/R-32, detector de vazamento). Atendemos splits hi-wall, piso-teto, cassete, multi-split, inverter e ACJ janela das principais marcas: LG, Samsung, Electrolux, Midea, Daikin, Fujitsu, Gree, Elgin, Philco e Britânia.",
      "Em Curitiba o ar-condicionado é cada vez mais indispensável — verões mais quentes, apartamentos com varanda envidraçada e home offices que aquecem rápido em bairros como Ecoville, Champagnat, Batel, Cabral e Bigorrilho. Para residência, o ideal é instalar com infra (tubulação, dreno e ponto elétrico) bem-feita: economiza energia, evita gotejamento e dura o dobro. Para condomínios, fazemos infra externa pelo lado autorizado pelo síndico, com mascaramento estético.",
      "Trabalhamos com instalação completa (alvenaria, perfuração de viga com locação CREA quando necessário, vácuo na tubulação, teste de pressão, carga de gás, comissionamento), higienização química anual com nebulização (recomendada pela Anvisa RE-09/2003), recarga de gás R-32/R-410A, troca de placa, capacitor, motor ventilador e atendimento em garantia LG/Samsung/Midea quando autorizado. Atendemos urgência também — sem refrigerar, vazando água, fazendo barulho, código de erro piscando.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Técnico em refrigeração com curso SENAI ativo",
      "Vacuômetro, manifold digital, detector de vazamento",
      "Vácuo de 30 min na tubulação antes de liberar gás (norma ABNT)",
      "Teste de pressão com nitrogênio em instalações novas",
      "Mascaramento estético da tubulação externa",
      "Garantia de 90 dias na mão de obra (CDC) e 12 meses em instalação completa",
    ],
    notIncluded: [
      "Equipamento (split, condensadora, cabos elétricos, suporte, dreno)",
      "Tubulação de cobre, isolamento, fita PVC e canaleta (cobrados por metro)",
      "Recarga de gás (R$ 280–R$ 480 conforme modelo)",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Instalação split 9.000 BTU (até 4m de tubulação)", price: "R$ 480", note: "Mão de obra; tubulação adicional R$ 90/m" },
      { item: "Instalação split 12.000–18.000 BTU", price: "R$ 580" },
      { item: "Instalação split 22.000–30.000 BTU", price: "R$ 780" },
      { item: "Instalação multi-split (2 evaporadoras)", price: "R$ 1.480" },
      { item: "Higienização química completa (split residencial)", price: "R$ 280", note: "Recomendada anualmente" },
      { item: "Recarga de gás R-410A / R-32", price: "R$ 380", note: "Inclui detecção de vazamento" },
      { item: "Conserto de placa eletrônica", price: "R$ 320", note: "Mão de obra; placa à parte" },
      { item: "Diagnóstico em domicílio", price: "R$ 150", note: "Abatido se serviço for fechado" },
      { item: "Desinstalação para mudança", price: "R$ 280", note: "Por aparelho, com vácuo" },
    ],
    faqs: [
      {
        question: "Quanto custa instalar um ar-condicionado split em Curitiba?",
        answer:
          "Em 2026, instalação básica (até 4m de tubulação, parede simples, 9.000 BTU) sai por R$ 480 de mão de obra. Adicione R$ 90/m de tubulação extra, R$ 120 de suporte da condensadora e R$ 380 de carga de gás se o aparelho não veio carregado. Total típico: R$ 700–R$ 1.100 já com material.",
      },
      {
        question: "Preciso higienizar o ar-condicionado todo ano?",
        answer:
          "Sim. A Anvisa (RE-09/2003) recomenda higienização química completa a cada 6–12 meses para uso residencial e a cada 3 meses para comercial intensivo. Sem isso o aparelho acumula fungos, perde 20–30% da eficiência e pode causar rinite/asma. Custa R$ 280 e dura 2 horas.",
      },
      {
        question: "Meu split pinga água — é defeito?",
        answer:
          "Geralmente é dreno entupido ou caimento errado da tubulação. Higienizamos o dreno e ajustamos o caimento. Se for vazamento por baixa carga de gás (forma gelo na evaporadora e depois derrete), aí é recarga + checagem de vazamento.",
      },
      {
        question: "R-32 ou R-410A — qual é melhor?",
        answer:
          "R-32 é o gás mais novo, mais ecológico (menor GWP) e mais eficiente. Já é padrão nos modelos 2024+ da LG, Samsung e Midea. R-410A ainda é o mais comum no parque instalado. Trabalhamos com os dois e recolhemos o gás antigo quando há troca (norma IBAMA).",
      },
      {
        question: "Vocês fazem instalação dentro da garantia LG/Samsung?",
        answer:
          "A maioria dos fabricantes exige instalação por técnico autorizado para manter a garantia. Somos parceiros de várias autorizadas em Curitiba e podemos instalar dentro do padrão exigido (vácuo, teste, comissionamento, ART quando aplicável). Pedimos comprovante de NF do equipamento.",
      },
      {
        question: "Atendem condomínio com restrição de furo na fachada?",
        answer:
          "Sim. Avaliamos em visita gratuita, encaminhamos solicitação ao síndico se preciso, e instalamos pelo trajeto autorizado com mascaramento estético (canaleta cor da fachada). Atendemos com frequência condomínios no Ecoville, Champagnat, Cabral e Batel.",
      },
      {
        question: "Preciso instalar disjuntor exclusivo?",
        answer:
          "Sim. A NBR 5410 exige circuito dedicado com disjuntor próprio para ar-condicionado (geralmente 16A para 9–12k e 20–25A para 18–30k BTU). Nossa equipe elétrica já passa o circuito e instala o DR no quadro.",
      },
      {
        question: "Quanto tempo dura uma instalação?",
        answer:
          "Split 9k–12k em parede simples: 2–3 horas. Multi-split ou tubulação longa (10m+): 4–6 horas. Cassete e piso-teto: 5–8 horas. Sempre fazemos o vácuo de 30 min antes de liberar gás — quem pula essa etapa estraga o aparelho em 1–2 anos.",
      },
    ],
  },

  // ====================================================================
  drywall: {
    longIntro: [
      "Drywall (gesso acartonado) virou padrão em reformas e construções rápidas em Curitiba — divide ambientes, cria home offices, fecha mezanino, sobe forro acústico, esconde tubulação aparente. A Mestre dos Serviços instala drywall com chapas Knauf, Placo e Gypsum, perfilados Knauf/Placo/Saint-Gobain, lã de rocha ou lã de vidro para isolamento acústico/térmico, e acabamento liso pronto para pintura.",
      "Trabalhamos as três categorias da norma NBR 15.758: ST (standard, áreas secas), RU (resistente à umidade, banheiros e cozinhas) e RF (resistente ao fogo, áreas técnicas). Para isolamento acústico — muito pedido em apartamentos no Batel, Cabral, Bigorrilho — usamos parede dupla com lã de rocha 50mm e selagem perimetral, atingindo Rw acima de 45 dB.",
      "Fazemos divisórias internas, forro liso/rebaixado, sancas com iluminação LED, nichos, painéis ripados de drywall, fechamento de viga, casa de máquinas para ar-condicionado e shafts. Para áreas comerciais (lojas, consultórios, salas) entregamos com massa corrida, lixamento e pronto para pintura. Atendemos Curitiba inteira e RM (SJP, Pinhais, Colombo, Araucária, Campo Largo).",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Drywaller profissional com ferramenta própria",
      "Aparafusadeira, prumo a laser, nível, serra copo",
      "Tratamento de juntas com fita microperfurada e massa para drywall",
      "Limpeza diária da obra",
      "Garantia de 90 dias na mão de obra",
    ],
    notIncluded: [
      "Chapas (Knauf, Placo), perfis, parafusos GN, fita e massa (à parte)",
      "Lã de rocha ou lã de vidro para isolamento acústico (valor a confirmar)",
      "Pintura final (oferecemos como pacote separado)",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Parede divisória ST (m²) — chapa simples", price: "R$ 95/m²", note: "Mão de obra + estrutura; chapas à parte" },
      { item: "Parede divisória dupla com lã de rocha (m²)", price: "R$ 165/m²", note: "Isolamento acústico até 45 dB" },
      { item: "Parede RU para área úmida (m²)", price: "R$ 115/m²" },
      { item: "Forro liso suspenso (m²)", price: "R$ 80/m²" },
      { item: "Forro rebaixado com sanca + LED (m²)", price: "R$ 140/m²", note: "Inclui rasgo para fita LED" },
      { item: "Painel ripado decorativo de drywall (m²)", price: "R$ 220/m²" },
      { item: "Fechamento de viga / shaft (m linear)", price: "R$ 95/m" },
      { item: "Casa de máquinas para ar-condicionado", price: "R$ 380", note: "Por unidade" },
    ],
    faqs: [
      {
        question: "Drywall é resistente? Aguenta TV pendurada?",
        answer:
          "Sim, desde que use bucha específica (toggler ou bucha basculante para drywall). Para TVs grandes (55\"+) o ideal é deixar reforço de madeira pré-instalado dentro da parede no momento da montagem — fica gratuito se você avisar antes.",
      },
      {
        question: "Drywall vs alvenaria — diferença de preço?",
        answer:
          "Drywall é 30–50% mais barato em mão de obra, levanta 5x mais rápido, não suja a obra e permite passar elétrica/hidráulica facilmente. Alvenaria é mais resistente a impacto, mas sobrecarrega a estrutura e demora muito mais. Para reforma em apartamento, drywall ganha sempre.",
      },
      {
        question: "Posso instalar em banheiro?",
        answer:
          "Sim, com chapa RU (verde, resistente à umidade) + emborrachamento na zona de chuveiro + revestimento cerâmico colado com argamassa flexível. Para box do chuveiro, recomendamos chapa cimentícia (Brasilit, Eternit) por ser mais resistente.",
      },
      {
        question: "Quanto tempo leva uma parede de 3x3m?",
        answer:
          "Em média 1 dia para estrutura, 1 dia para chapeamento, 2 dias para tratamento de junta com secagem entre demãos. Total: 4 dias úteis. Pintura entra na sequência (mais 2 dias).",
      },
      {
        question: "É bom para isolamento acústico?",
        answer:
          "Excelente quando bem feito. Parede dupla (chapas em ambos os lados) com lã de rocha 50mm + selagem perimetral atinge Rw ≥ 45 dB — suficiente para abafar conversa de cômodo vizinho. Para som alto (home theater, instrumento), parede tripla com câmara de ar atinge 55 dB+.",
      },
      {
        question: "Vocês fazem o projeto ou só executam?",
        answer:
          "Os dois. Para reformas pequenas (uma parede, um forro), fazemos direto. Para projetos maiores (planta de divisórias, casa de máquinas, sanca de iluminação) trabalhamos com arquiteto parceiro ou com seu projetista.",
      },
      {
        question: "Some textura ou imperfeição da parede antiga sob drywall?",
        answer:
          "Sim. Drywall é solução comum para esconder parede com gesso comprometido, infiltração velha ou textura indesejada — montamos uma parede falsa de 5cm na frente. Isso cria também espaço para passar fiação/encanamento.",
      },
    ],
  },

  // ====================================================================
  cftv: {
    longIntro: [
      "Instalação de CFTV residencial e empresarial em Curitiba e Região Metropolitana com técnicos especializados em câmeras IP e analógicas Intelbras, Hikvision, Dahua, Giga Security e Vivotek. Trabalhamos com gravadores DVR para sistema HD-CVI/HD-TVI/AHD analógico e NVR para câmeras IP PoE com resolução até 8MP/4K, armazenamento em HD WD Purple ou Seagate Skyhawk dimensionados para gravação contínua 30+ dias.",
      "Para residências em bairros como Ecoville, Champagnat, Batel, Cabral, Santa Felicidade e Boa Vista, configuramos acesso remoto via app (iSIC Lite, iVMS-4500, gDMSS, Hik-Connect), notificações por movimento, máscara de privacidade em áreas externas conforme LGPD e zonas de detecção inteligente para evitar gravação por chuva, folha caindo ou bicho de rua.",
      "Para empresas, condomínios e indústrias, projetamos sistemas com câmeras com IA (detecção de pessoa/veículo, leitura de placa LPR, contagem), integração com alarme e cancela, monitoramento centralizado e backup em nuvem. Emitimos ART quando o porte exigir, e trabalhamos junto a empresas de monitoramento parceiras (Ploog, Verisure, Brasil Câmeras) para quem quer central 24h.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Técnico CFTV com curso de configuração Intelbras/Hikvision",
      "Configuração de DVR/NVR + apps no celular do cliente",
      "Passagem de cabo UTP cat5e ou coaxial RG-59 com balun",
      "Conectorização com BNC profissional e teste de imagem por câmera",
      "Treinamento básico de uso (visualização ao vivo, busca por horário)",
      "Garantia de 12 meses na instalação",
    ],
    notIncluded: [
      "Câmeras, DVR/NVR, HD, fonte e cabos (orçamento separado)",
      "Pontos de elétrica adicionais (cobrado por ponto se necessário)",
      "Mensalidade de monitoramento 24h (parceiros)",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Visita técnica + projeto rápido", price: "R$ 99,99", note: "Abatido se fechar serviço" },
      { item: "Instalação por câmera (até 20m de cabo)", price: "R$ 180", note: "Inclui passagem de cabo e configuração" },
      { item: "Instalação por câmera IP PoE", price: "R$ 220", note: "Configuração no NVR + app" },
      { item: "Kit 4 câmeras Full HD + DVR + HD 1TB (instalação)", price: "R$ 720", note: "Mão de obra; equipamento à parte" },
      { item: "Kit 8 câmeras + DVR + HD 2TB (instalação)", price: "R$ 1.380" },
      { item: "Configuração de acesso remoto (app + DDNS)", price: "R$ 120", note: "Sem instalação física" },
      { item: "Migração analógica → IP", price: "Sob consulta", note: "Por porte do sistema" },
      { item: "Manutenção preventiva semestral", price: "R$ 280", note: "Limpeza + revisão + checagem do HD" },
    ],
    faqs: [
      {
        question: "Câmera IP ou analógica — qual é melhor?",
        answer:
          "IP entrega melhor qualidade (4K, IA, zoom digital sem perda) e cabo único PoE (energia + dados). Analógica é mais barata e simples de configurar. Para residência média, kit Full HD analógico Intelbras já resolve. Para empresa ou casa grande, vale IP.",
      },
      {
        question: "Quantas câmeras minha casa precisa?",
        answer:
          "Mínimo recomendado: portão social, garagem, fundo da casa e área de serviço (4 câmeras). Casa de esquina ou com piscina: 6–8 câmeras. Empresas: por ponto de risco (caixa, estoque, entrada/saída).",
      },
      {
        question: "Qual HD usar no DVR?",
        answer:
          "HD específico para CFTV, projetado para gravação 24/7: WD Purple ou Seagate Skyhawk. HD comum (Blue, Barracuda) queima em meses. Para 4 câmeras Full HD gravando 24h, 1 TB armazena ~15 dias; para 30 dias, use 2 TB.",
      },
      {
        question: "É legal filmar a rua / vizinho?",
        answer:
          "A LGPD permite câmera para segurança pessoal, mas exige sinalização visível (\"Ambiente monitorado por câmeras\") e máscara de privacidade em áreas que captem a janela do vizinho ou a calçada de terceiros. Configuramos as máscaras na instalação.",
      },
      {
        question: "Funciona à noite?",
        answer:
          "Sim. Câmeras com infravermelho (IR) gravam em preto e branco até 30m no escuro. Modelos Starlight (Intelbras VHL/VHD Full Color, Hikvision ColorVu) gravam colorido em baixíssima luz — recomendados para fachada com poste de iluminação.",
      },
      {
        question: "Tem mensalidade?",
        answer:
          "Não. Sistema próprio você paga só a instalação e o equipamento. App e visualização remota são gratuitos (iSIC, Hik-Connect, gDMSS). Mensalidade só se contratar central de monitoramento 24h (parceiros, R$ 80–R$ 250/mês).",
      },
      {
        question: "Qual a garantia?",
        answer:
          "Mão de obra: 12 meses (acima do mínimo do CDC). Equipamento: do fabricante (Intelbras 2 anos, Hikvision 3 anos, Dahua 3 anos para linha PRO).",
      },
      {
        question: "Atendem condomínio?",
        answer:
          "Sim, com frequência. Projetamos com câmeras na portaria, garagem, hall, lixeira, salão de festas e área externa. Integramos com controle de acesso e fazemos painel para o porteiro. Levantamento sem custo.",
      },
    ],
  },

  // ====================================================================
  alarmes: {
    longIntro: [
      "Instalação de alarmes residenciais, comerciais e para condomínios em Curitiba e RM com técnicos certificados Intelbras (linha AMT, ANM, AMT-Connect) e JFL (Active 8/20/32). Trabalhamos com sensores infravermelho IVP, sensores de abertura magnéticos, sirenes internas e externas, fotossensores, teclado táctil, comunicador GPRS/Wi-Fi/IP e integração com app no celular para armar/desarmar à distância.",
      "Atendemos desde alarme básico (1 sirene + 4 sensores) para apartamento até projetos completos com perímetro, integração com cerca elétrica, CFTV, automação de portão, biometria e botão de pânico. Para empresas, configuramos partições (zonas independentes — caixa, estoque, escritório), histórico de eventos por usuário e relatório semanal por e-mail.",
      "Em conjunto com parceiros de monitoramento 24h (Ploog, Verisure, Brasil Câmeras), entregamos solução completa com central que aciona vigilância em caso de disparo. Para condomínios, projetamos com botão de emergência em cada apartamento, sirene comum e relatório no painel da portaria.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Técnico Intelbras/JFL para configuração da central",
      "Passagem de cabo blindado para sensor + fonte",
      "Programação de zonas, partições, usuários e códigos",
      "Configuração do app no celular (AMT Mobile, Active Mobile)",
      "Treinamento de uso e teste de cada sensor",
      "Garantia de 12 meses na instalação",
    ],
    notIncluded: [
      "Central, sensores, sirene, bateria, fonte (à parte)",
      "Linha telefônica, chip GPRS ou Wi-Fi do cliente",
      "Mensalidade de monitoramento (parceiros, opcional)",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Visita técnica + projeto", price: "R$ 99,99", note: "Abatido se fechar" },
      { item: "Instalação central + 4 sensores + sirene", price: "R$ 480", note: "Mão de obra; equipamento à parte" },
      { item: "Instalação central + 8 sensores + 2 sirenes", price: "R$ 780" },
      { item: "Instalação por sensor adicional", price: "R$ 80", note: "IVP ou abertura, com cabo até 15m" },
      { item: "Programação de partições (empresa)", price: "R$ 220" },
      { item: "Configuração de comunicador IP/GPRS", price: "R$ 180" },
      { item: "Manutenção preventiva (teste de bateria + sensores)", price: "R$ 220" },
      { item: "Plantão 24h emergência (alarme não arma/dispara sozinho)", price: "R$ 280", note: "+ serviço executado" },
    ],
    faqs: [
      {
        question: "Alarme com fio ou sem fio?",
        answer:
          "Sem fio (RF) é mais rápido de instalar, ideal para apartamento e reforma pronta. Com fio é mais confiável (sem bateria de sensor para trocar) e indicado para construção/obra nova ou para projetos grandes. Trabalhamos com os dois.",
      },
      {
        question: "Vocês monitoram 24h?",
        answer:
          "Não diretamente. Instalamos e integramos com central parceira (Ploog, Verisure, Brasil Câmeras). Mensalidade típica R$ 90–R$ 180. Sem central, o alarme dispara sirene + envia notificação no seu celular.",
      },
      {
        question: "Funciona se faltar luz?",
        answer:
          "Sim. Toda central tem bateria selada interna que sustenta 6–24 horas. Recomendamos trocar a bateria a cada 2 anos. Para regiões com queda de luz frequente, oferecemos no-break dedicado.",
      },
      {
        question: "Posso integrar com câmera CFTV?",
        answer:
          "Sim. Centrais Intelbras AMT e JFL Active integram com DVR/NVR via relé — quando dispara, dispara também gravação em alta qualidade ou aciona câmera PTZ para focar na zona ativada.",
      },
      {
        question: "Alarme falso atrapalha?",
        answer:
          "Sim, é o problema #1. Para evitar: usamos sensores pet immune (até 25kg) onde tem bicho, configuramos atraso de entrada/saída, filtramos zona externa por movimento de folha. Treinamento do morador é metade da solução.",
      },
      {
        question: "É barulhento? Vizinho reclama?",
        answer:
          "Sirene padrão tem 110 dB e é audível a quadras de distância. Para apartamento ajustamos para sirene piezoelétrica menor + foco em notificação no app. Em condomínio, integramos com a central da portaria.",
      },
      {
        question: "Quanto tempo leva instalar?",
        answer:
          "Apartamento (4 sensores): 3 horas. Casa média (8 sensores): 5–6 horas. Empresa com partição: 1 dia. Sempre testamos cada sensor e treinamos o usuário no app antes de sair.",
      },
      {
        question: "Garantia?",
        answer:
          "Mão de obra: 12 meses. Equipamento: Intelbras 2 anos, JFL 1 ano. Bateria: 1 ano (consumível).",
      },
    ],
  },
  // ====================================================================
  interfones: {
    longIntro: [
      "Interfone é um item de segurança crítico: quando falha, o morador abre o portão sem ver quem está do outro lado, o entregador desiste, a visita fica na calçada e o porteiro perde controle do fluxo. A Mestre dos Serviços instala, troca, conserta e moderniza interfones em Curitiba e Região Metropolitana há mais de 20 anos, com técnicos certificados nas principais marcas do mercado — Intelbras (linha IPR, TDMI, Allo, XPE, Terminal Inteligente), HDL (F8, F12, AZ-S01, Centrix), Amelco, Thevear, Lider, Maxcom, Khronos e Agcom.",
      "Atendemos desde a troca pontual de um monofone com chiado até projetos completos para condomínios novos: cabeamento estruturado em par trançado ou CCI 50, central coletiva, fonte estabilizada, módulo de áudio/vídeo, acionamento de fechadura eletromagnética, integração com porteiro eletrônico, câmera IP no hall e ramal interno por apartamento. Trabalhamos com interfones convencionais (analógicos), digitais (TDMI/IPR) e IP (com aplicativo no celular do morador via Allo W3, HDL Click, Intelbras Allo).",
      "Os defeitos mais comuns que resolvemos no dia: interfone chiando, microfone sem áudio, botão de abrir portão sem função, ramal mudo, central queimada por raio, fiação rompida por obra, módulo externo molhado pela chuva, eco/microfonia, reset de senha do morador, reprogramação de apartamentos depois de mudança de prefixo, queda total da central por descarga elétrica. Em todos os casos, oferecemos diagnóstico no WhatsApp por vídeo e orçamento pré-aprovado antes da visita.",
      "Para condomínios, atuamos como prestador técnico contínuo: contrato de manutenção mensal, ronda preventiva, troca programada de fonte e bateria, atualização de firmware da central, treinamento da portaria e laudo técnico para assembleia. Valores acima da média do mercado refletem mão de obra própria (não terceirizada), peças originais e garantia escrita.",
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Diagnóstico técnico do defeito (áudio, vídeo, fiação, central, fonte)",
      "Mão de obra para instalação, troca, reparo ou reprogramação",
      "Teste ponto a ponto de cada ramal e do acionamento do portão",
      "Configuração de senha, prefixo e nome no display (quando aplicável)",
      "Treinamento rápido do morador/porteiro no uso correto",
      "Garantia mínima de 90 dias na mão de obra (Art. 26 do CDC)",
      "Nota fiscal eletrônica e ART quando exigida pelo condomínio",
    ],
    notIncluded: [
      "Aparelho de interfone, central, fonte, fechadura eletromagnética e cabos (orçados à parte, com nota)",
      "Obra civil para passagem de eletroduto novo em alvenaria",
      "Substituição de cabeamento de coluna em prédios sem shaft acessível (orçamento específico)",
      ...COMMON_NOT_INCLUDED.slice(2),
    ],
    priceTable: [
      { item: "Visita técnica + diagnóstico", price: "R$ 99,99", note: "Até 20 min; abatido se fechar serviço" },
      { item: "Troca de monofone residencial (1 ramal)", price: "R$ 180", note: "Mão de obra; aparelho à parte" },
      { item: "Instalação de interfone novo (apartamento)", price: "R$ 260", note: "Sem quebra; aproveita fiação existente" },
      { item: "Conserto de interfone chiando / sem áudio", price: "R$ 220" },
      { item: "Troca de fechadura eletromagnética/elétrica do portão", price: "R$ 290", note: "Fechadura à parte" },
      { item: "Reparo de central coletiva (condomínio)", price: "R$ 480", note: "Pequenos prédios; grandes sob avaliação técnica" },
      { item: "Reprogramação de prefixo / senhas (condomínio)", price: "R$ 380" },
      { item: "Instalação de interfone com vídeo (videoporteiro)", price: "R$ 420", note: "Sem obra civil" },
      { item: "Migração para interfone IP com app (HDL/Intelbras Allo)", price: "R$ 690", note: "Por apartamento, em escala" },
      { item: "Manutenção mensal para condomínio (contrato)", price: "Sob consulta", note: "Inclui ronda preventiva e plantão" },
      { item: "Plantão 24h emergência (portão não abre / interfone mudo)", price: "R$ 320", note: "+ serviço executado" },
    ],
    faqs: [
      {
        question: "Meu interfone está chiando, é fiação ou aparelho?",
        answer:
          "Na maioria dos casos é fiação oxidada na caixa de passagem, fonte com capacitor estufado ou módulo externo com infiltração. Trocar só o monofone raramente resolve. O técnico mede a tensão na linha, faz teste de continuidade e indica se vale reparo ou troca completa.",
      },
      {
        question: "Trabalham com Intelbras, HDL, Amelco, Thevear, Lider, Maxcom, Khronos?",
        answer:
          "Sim, todas. Trabalhamos também com linhas mais antigas (HDL F8, Intelbras IPR) e as modernas com áudio digital, vídeo e aplicativo no celular (HDL Allo W3, Intelbras Allo, AZ-S01). Compatibilidade entre marcas é avaliada na visita.",
      },
      {
        question: "Dá para abrir o portão pelo celular?",
        answer:
          "Sim. Migrando para interfone IP (HDL Click/Allo, Intelbras Allo, Khronos KIP) o morador atende a chamada, vê quem está chamando por vídeo e abre o portão pelo app, mesmo fora de casa. Requer Wi-Fi estável no hall e plano de internet do condomínio.",
      },
      {
        question: "Caiu um raio e queimou a central do prédio. Tem conserto?",
        answer:
          "Centrais HDL Centrix e Intelbras TDMI normalmente têm placa-fonte e placa-lógica separadas. Em 70% dos casos trocamos só a placa queimada. Quando o dano é total, fornecemos central nova com retenção da fiação existente para reduzir custo.",
      },
      {
        question: "Quanto tempo demora a instalação?",
        answer:
          "Troca de monofone residencial: 40 min. Instalação de videoporteiro em apartamento: 1h30. Reparo de central de condomínio pequeno: 2 a 4 horas. Migração para sistema IP em prédio de 24 apartamentos: 1 a 2 dias úteis.",
      },
      {
        question: "Vocês emitem ART para o condomínio?",
        answer:
          "Sim. Para obras em condomínio, emitimos ART (Anotação de Responsabilidade Técnica) junto ao CREA-PR e fornecemos laudo assinado, exigência comum em assembleia e para seguro do prédio.",
      },
      {
        question: "Por que o valor é mais alto que de um eletricista comum?",
        answer:
          "Interfonia exige conhecimento de eletrônica, áudio analógico/digital e protocolos IP — não é mesmo escopo de instalação elétrica básica. Trabalhamos com peças originais, equipamento de medição (osciloscópio, multímetro de qualidade), garantia escrita e plantão. O valor cobre serviço executado correto na primeira visita, sem retorno.",
      },
      {
        question: "Atendem condomínios com contrato mensal?",
        answer:
          "Sim. Oferecemos contrato de manutenção preventiva mensal ou trimestral com ronda, teste de cada ramal, troca de bateria de fonte, atualização de firmware e plantão 24h para emergência. Plano sob medida conforme número de apartamentos.",
      },
      {
        question: "Vocês trocam fechadura eletromagnética do portão?",
        answer:
          "Sim, trocamos fechaduras eletromagnéticas (HDL, Ipec, AGL), fechaduras-pino (solenoide) e fechos elétricos. Quando o problema é o acionamento, e não a fechadura, o defeito costuma estar no relé da central ou no fio de comando — diagnosticamos antes de orçar troca.",
      },
      {
        question: "Garantia do serviço?",
        answer:
          "Mão de obra: 90 dias (Art. 26 do CDC, Lei 8.078/90). Peças instaladas: garantia do fabricante (Intelbras 2 anos, HDL 1 ano, Amelco 1 ano). Emitimos nota fiscal e termo de garantia por escrito.",
      },
    ],
  },

  // ====================================================================
  informatica: {
    longIntro: [
      "Atendimento de TI presencial e remoto em Curitiba e RM com técnicos próprios: formatação, otimização, upgrade de SSD/RAM, recuperação de dados, configuração de Wi-Fi mesh, suporte para Windows, macOS e Linux, instalação de impressoras em rede, backup automatizado e atendimento corporativo recorrente.",
      "Trabalhamos com componentes de marcas referência (SSD Kingston/Crucial/Samsung, memória Corsair/Kingston Fury, roteadores TP-Link/Asus/Intelbras) e suporte para notebooks Dell, Lenovo, HP, Acer, Asus, Samsung e Apple. Para empresas em Batel, Centro, Ecoville e Cabral atendemos contratos de manutenção mensal com SLA definido.",
      INFORMATICA_LOOSE_COPY + " " + INFORMATICA_PACKAGE_COPY,
    ],
    howToSteps: STANDARD_HOWTO,
    included: [
      "Técnico de TI próprio, identificado e uniformizado",
      "Ferramenta antiestática e kit de diagnóstico",
      "Pendrive bootável Windows/Linux atualizado",
      "Suporte remoto via AnyDesk/TeamViewer quando aplicável",
      "Garantia de 90 dias na mão de obra",
    ],
    notIncluded: [
      "Peças (SSD, memória, fonte, bateria) — repasse com nota fiscal",
      "Licenças de software (Windows, Office, antivírus)",
      ...COMMON_NOT_INCLUDED.slice(1),
    ],
    priceTable: [
      { item: "Avulso — por fração de 20 min", price: "R$ 99,99", note: INFORMATICA_LOOSE_COPY },
      { item: "Pacote previamente combinado — até 2 horas", price: "R$ 299,99", note: INFORMATICA_PACKAGE_COPY },
      { item: "Diagnóstico com coleta em bancada", price: "R$ 99,99 / R$ 299,99", note: BENCH_DIAGNOSIS_NOTE },
      { item: "Formatação com backup e instalação de programas", price: "R$ 280" },
      { item: "Upgrade de SSD ou memória RAM", price: "R$ 180", note: "Mão de obra; peça à parte" },
      { item: "Configuração de Wi-Fi mesh (até 3 pontos)", price: "R$ 320" },
      { item: "Recuperação de dados de HD/SSD com falha lógica", price: "A partir de R$ 360" },
      { item: "Suporte corporativo mensal (até 8h)", price: "R$ 1.480", note: "Atendimento presencial + remoto" },
    ],
    faqs: [
      {
        question: "Quanto tempo leva uma formatação?",
        answer:
          "Em média 2 horas no local: backup dos seus arquivos, instalação do Windows + drivers + Office + antivírus, configuração de e-mail e impressora. Cabe no pacote fechado de R$ 299.",
      },
      {
        question: "Vocês fazem suporte remoto?",
        answer:
          "Sim, via AnyDesk ou TeamViewer. Para tarefas rápidas (instalar programa, configurar e-mail, resolver erro de Office) o suporte remoto segue a sessão avulsa de R$ 99,99 por fração de 20 min, até 2h e teto R$ 599,99; dispensa deslocamento.",
      },
      {
        question: "Recuperam dados de HD que parou de funcionar?",
        answer:
          "Sim, com taxa de sucesso elevada em falhas lógicas (partição corrompida, formatação acidental, arquivos apagados). Falhas físicas (HD batendo, queimado) exigem sala limpa — encaminhamos a parceiro especializado com orçamento prévio.",
      },
      {
        question: "Atendem empresas com contrato mensal?",
        answer:
          "Sim. Temos planos a partir de R$ 1.480/mês com até 8 horas de atendimento presencial + remoto ilimitado, monitoramento de backup e relatório mensal. Atendemos escritórios, consultórios e comércio em Curitiba e RM.",
      },
      {
        question: "Qual a garantia do reparo de informática?",
        answer:
          "90 dias na mão de obra (CDC Art. 26). Se o problema voltar dentro desse prazo, voltamos sem cobrar. Peças seguem garantia do fabricante (Kingston/Crucial/Samsung normalmente 3–5 anos).",
      },
    ],
  },
};
