/**
 * Cluster de conteúdo — conserto de áudio (micro-system, rádio, caixas de som,
 * amplificadores e fontes/carregadores de scooter e patinete elétrico).
 *
 * Fonte única usada pelas páginas do cluster (`/conserto-som-audio` e filhas)
 * para H1, meta, sintomas, escopo de bancada, marcas, FAQ (JSON-LD 1:1 com o
 * conteúdo visível) e preço inicial de mão de obra.
 */

export interface AudioFaq {
  q: string;
  a: string;
}

export interface AudioRepairTopic {
  /** Slug/rota (sem barra inicial). */
  slug: string;
  /** Nome curto usado em links internos e chips. */
  short: string;
  /** Nome completo do serviço (H1 e CTA de WhatsApp). */
  name: string;
  title: string;
  description: string;
  /** Parágrafos de abertura (conteúdo editorial). */
  intro: string[];
  symptoms: string[];
  /** O que é feito na bancada. */
  bench: { step: string; detail: string }[];
  parts: string[];
  brands: string[];
  faqs: AudioFaq[];
  /** Foto real de bancada usada na página (arquivo em src/assets/services). */
  photo: "assistencia-tecnica.jpg" | "assistencia-premium.jpg" | "informatica.jpg";
  photoAlt: string;
}

/** Mão de obra inicial padronizada do cluster de áudio. */
export const AUDIO_LABOR_FROM = "R$ 99,99";
export const AUDIO_LABOR_LINE =
  "Diagnóstico de bancada: R$ 99,99 para item simples (até R$ 300 novo, sem abrir e sem tentativa de reparo, em até 24h após a coleta); R$ 299,99 quando o equipamento é aberto, já teve tentativa de reparo ou vale mais de R$ 300. Peças, componentes e casos de maior complexidade são orçados antes da execução — nada é feito sem sua aprovação.";

export const AUDIO_TOPICS: AudioRepairTopic[] = [
  {
    slug: "conserto-micro-system",
    short: "Micro-system",
    name: "Conserto de micro-system e mini system",
    title: "Conserto de Micro System em Curitiba | Mão de obra a partir de R$ 99,99",
    description:
      "Conserto de micro system e mini system em Curitiba e região: não liga, sem som, CD não lê, USB/Bluetooth sem função. Mão de obra a partir de R$ 99,99.",
    intro: [
      "Micro system e mini system continuam sendo o coração do som de muita sala e churrasqueira em Curitiba — e quase nunca precisam ir para o lixo. Na maioria dos atendimentos o defeito está na fonte, nos capacitores eletrolíticos secos, no módulo de potência ou na leitora de CD, componentes que têm reposição e conserto viável.",
      "Trabalhamos com diagnóstico em bancada: medimos tensões de entrada e saída, avaliamos o estágio de potência, testamos as entradas (CD, USB, auxiliar, Bluetooth e rádio) e só então informamos o que precisa ser feito. A mão de obra começa em R$ 99,99 e o orçamento de peças é enviado por WhatsApp com foto do equipamento aberto.",
    ],
    symptoms: [
      "Micro system não liga ou liga e desliga sozinho",
      "Liga, o display acende, mas não sai som",
      "Som distorcido, baixo ou saindo em um canal só",
      "Bandeja de CD não abre, não fecha ou não lê o disco",
      "Entrada USB não reconhece pendrive",
      "Bluetooth não pareia ou cai a conexão",
      "Rádio FM/AM sem sintonia ou com chiado",
      "Cheiro de queimado, estalos ou chiado no alto-falante",
      "Botões do painel travados e controle remoto sem resposta",
    ],
    bench: [
      { step: "Recepção e triagem por foto/vídeo", detail: "Antes da visita ou do envio, você manda foto do aparelho, do modelo e um vídeo do defeito pelo WhatsApp. Isso evita deslocamento desnecessário e já direciona o diagnóstico." },
      { step: "Teste de fonte e proteção", detail: "Medição de tensões da fonte chaveada ou do transformador, checagem de fusíveis, ponte retificadora e capacitores de filtro." },
      { step: "Estágio de potência e áudio", detail: "Teste de CI de potência, transistores de saída, relé de proteção e trilhas com aquecimento ou corrosão." },
      { step: "Fontes de entrada", detail: "Verificação de leitora de CD (lente, motor de tração, sled), porta USB, módulo Bluetooth e sintonizador de rádio." },
      { step: "Orçamento e aprovação", detail: "Você recebe por WhatsApp a lista de peças, prazo e valor final. Nada é executado sem sua confirmação." },
      { step: "Reparo, teste de bancada e garantia", detail: "Após o reparo, o aparelho fica em teste com carga por período mínimo antes da entrega, com garantia escrita do serviço executado." },
    ],
    parts: [
      "Capacitores eletrolíticos e de filtro",
      "CI de potência e transistores de saída",
      "Fusíveis, ponte retificadora e diodos",
      "Relé de proteção do alto-falante",
      "Lente laser e mecanismo de CD",
      "Potenciômetros e chaves do painel",
      "Módulo Bluetooth e placa de entrada USB",
      "Cabo de força e jack de alimentação",
    ],
    brands: ["Sony", "LG", "Samsung", "Philips", "Panasonic", "AIWA", "Gradiente", "CCE", "Toshiba", "Britânia", "Mondial", "Philco", "JVC", "Pioneer"],
    faqs: [
      { q: "Quanto custa consertar um micro system em Curitiba?", a: "O diagnóstico de bancada custa R$ 99,99 para item simples (até R$ 300 novo, sem abrir e sem tentativa de reparo, em até 24h após a coleta) e R$ 299,99 quando o equipamento é aberto, já teve tentativa de reparo ou vale mais de R$ 300. Peças como capacitores, CI de potência ou lente de CD são orçadas à parte e só entram no serviço depois da sua aprovação por escrito no WhatsApp." },
      { q: "Vale a pena consertar micro system antigo ou é melhor comprar outro?", a: "Vale quando o defeito está na fonte, nos capacitores, no estágio de potência ou na parte mecânica do CD — situações em que o custo do reparo costuma ficar bem abaixo de um aparelho novo com potência equivalente. Se o diagnóstico mostrar dano estrutural sem reposição de peça, avisamos e você decide sem pagar pelo reparo." },
      { q: "Meu micro system liga mas não sai som. O que costuma ser?", a: "Na maior parte dos casos é o relé de proteção, o CI de potência ou capacitores de acoplamento na saída de áudio. Também é comum a chave seletora de função estar oxidada. O diagnóstico em bancada identifica a origem exata antes de qualquer troca de peça." },
      { q: "Vocês consertam a leitora de CD que não lê disco?", a: "Sim. Fazemos limpeza e alinhamento do conjunto óptico, troca de correia e do motor de tração e, quando há reposição disponível para o modelo, substituição da unidade laser completa. Modelos sem peça no mercado recebem alternativa por USB ou Bluetooth quando a placa permite." },
      { q: "Qual o prazo médio do conserto de micro system?", a: "Reparos simples de bancada saem entre 24 e 72 horas úteis. Quando depende de peça encomendada, o prazo é informado no orçamento, junto do valor, antes de você aprovar." },
    ],
    photo: "assistencia-tecnica.jpg",
    photoAlt: "Técnico em bancada fazendo diagnóstico de micro system em assistência técnica de Curitiba",
  },
  {
    slug: "conserto-radio",
    short: "Rádio e som automotivo",
    name: "Conserto de rádio, receiver e som automotivo",
    title: "Conserto de Rádio e Som Automotivo Curitiba | A partir de R$ 99,99",
    description:
      "Conserto de rádio antigo, receiver, rádio-relógio e som automotivo em Curitiba e região: sem áudio, chiado, display apagado. Mão de obra a partir de R$ 99,99.",
    intro: [
      "Atendemos rádios de todos os tipos: valvulados e transistorizados antigos, rádio-relógio, receivers de 2 canais, rádios portáteis e som automotivo (media receiver, DVD player e módulos). O foco é recuperar o aparelho preservando o original sempre que possível — algo especialmente importante em rádios de coleção.",
      "Em som automotivo, a maior parte dos chamados envolve aparelho que reinicia, não guarda memória, perde saída de áudio ou queima por instalação elétrica incorreta. Revisamos alimentação, fusível, saída de potência e aterramento, e orientamos a instalação correta para não repetir o problema.",
    ],
    symptoms: [
      "Rádio sem sintonia, mudo ou só com chiado",
      "Display apagado, com falhas ou dígitos faltando",
      "Aparelho reinicia sozinho ao aumentar o volume",
      "Som automotivo não guarda estações na memória",
      "Saída de áudio em um canal só ou com ruído de motor",
      "Rádio antigo com zumbido de 60 Hz constante",
      "Botões e potenciômetros arranhando ou sem contato",
      "Rádio queimado após ligar em tensão errada",
      "Bluetooth ou USB do media receiver sem função",
    ],
    bench: [
      { step: "Triagem por WhatsApp com foto e vídeo", detail: "Modelo, número de série e vídeo do sintoma orientam o diagnóstico e a busca prévia de peças." },
      { step: "Inspeção e limpeza", detail: "Limpeza de contatos, chaves e potenciômetros, além de avaliação de corrosão de placa e de trilhas rompidas." },
      { step: "Fonte e alimentação", detail: "Medição de tensões, troca de capacitores secos e verificação de fusível, diodos e regulagem." },
      { step: "Seção de RF e áudio", detail: "Ajuste de sintonia, checagem do estágio de FI, do amplificador de áudio e das saídas de alto-falante." },
      { step: "Aterramento e instalação (automotivo)", detail: "Conferência do chicote, do ponto de negativo e do fusível, causas comuns de ruído de alternador e de reinício." },
      { step: "Teste prolongado e entrega", detail: "Teste com carga e em temperatura de trabalho antes da entrega, com garantia escrita do que foi executado." },
    ],
    parts: [
      "Capacitores eletrolíticos e de acoplamento",
      "Reguladores de tensão e fusíveis",
      "CI de áudio e transistores de saída",
      "Potenciômetros, chaves e encoders",
      "Display e retroiluminação",
      "Conectores, chicote e jacks de antena",
      "Válvulas e resistores (rádios valvulados)",
      "Módulo Bluetooth de media receiver",
    ],
    brands: ["Pioneer", "Sony", "JVC", "Kenwood", "Philips", "Motorola", "Positron", "Multilaser", "Gradiente", "Polyvox", "Telefunken", "Marantz", "Yamaha", "Denon"],
    faqs: [
      { q: "Vocês consertam rádio antigo valvulado sem descaracterizar o aparelho?", a: "Sim. Em rádios de coleção priorizamos a recuperação com componentes equivalentes, mantendo gabinete, botões e escala originais. Trocas visíveis só acontecem quando não existe alternativa, e sempre informadas antes no orçamento." },
      { q: "Meu som automotivo desliga quando aumento o volume. É defeito do aparelho?", a: "Nem sempre. Esse comportamento costuma vir de alimentação subdimensionada, mau contato no negativo ou proteção do estágio de potência atuando. Testamos o aparelho em bancada com fonte estabilizada: se ele funcionar normal, o problema está na instalação do veículo e orientamos a correção." },
      { q: "Quanto custa consertar um rádio em Curitiba?", a: "O diagnóstico de bancada custa R$ 99,99 para item simples (até R$ 300 novo, sem abrir e sem tentativa de reparo, em até 24h após a coleta) e R$ 299,99 quando o equipamento é aberto, já teve tentativa de reparo ou vale mais de R$ 300. Capacitores, CI de áudio, display ou potenciômetros entram como peça no orçamento, enviado por WhatsApp com foto antes de qualquer execução." },
      { q: "Rádio que só chia tem conserto?", a: "Na maioria dos casos sim. Chiado constante costuma indicar capacitores de filtro secos, estágio de FI desajustado ou contato sujo na chave de função — todos reparáveis em bancada com custo previsível." },
      { q: "Vocês instalam o som automotivo depois do reparo?", a: "Fazemos o reparo e orientamos a instalação com fusível e aterramento corretos. Serviços de instalação veicular são avaliados caso a caso pelo WhatsApp, com valor informado antes do agendamento." },
    ],
    photo: "assistencia-premium.jpg",
    photoAlt: "Reparo de placa de rádio e som automotivo em bancada de assistência técnica em Curitiba",
  },
  {
    slug: "conserto-caixa-de-som",
    short: "Caixa de som",
    name: "Conserto de caixa de som (Bluetooth, ativa e amplificada)",
    title: "Conserto de Caixa de Som em Curitiba | Bluetooth e Amplificada",
    description:
      "Conserto de caixa de som Bluetooth, ativa, amplificada e de festa em Curitiba e região: não carrega, sem som, chiado, falante rasgado. A partir de R$ 99,99.",
    intro: [
      "Consertamos caixa de som de todos os portes: portáteis Bluetooth, caixas ativas de 8 a 15 polegadas, torres amplificadas de festa, monitores de estúdio e sistemas de som ambiente. Os defeitos mais frequentes são bateria viciada, placa de carga queimada, módulo amplificador em proteção e alto-falante com bobina rasgada.",
      "Cada equipamento passa por teste de potência real, e não apenas por teste de ligar. Isso evita o retorno clássico de caixa que funciona baixo e desliga quando o volume sobe. Reparos e mão de obra começam em R$ 99,99, com peças orçadas à parte.",
    ],
    symptoms: [
      "Caixa Bluetooth não carrega ou não segura carga",
      "Liga na tomada mas não liga na bateria",
      "Sem som, som muito baixo ou intermitente",
      "Chiado, zumbido ou estouro no alto-falante",
      "Bluetooth não pareia ou desconecta sozinho",
      "Entrada P10, P2 ou de microfone sem função",
      "Alto-falante ou tweeter rasgado e sem grave",
      "Caixa entra em proteção e desliga no volume alto",
      "Conector de carga solto ou quebrado",
    ],
    bench: [
      { step: "Triagem com foto e vídeo pelo WhatsApp", detail: "Modelo, potência e vídeo do defeito nos permitem verificar previamente disponibilidade de bateria e de módulo amplificador." },
      { step: "Teste de energia e bateria", detail: "Medição de tensão de célula, corrente de carga, avaliação da placa de gerenciamento (BMS) e do conector de alimentação." },
      { step: "Módulo amplificador", detail: "Teste do CI de potência, dos capacitores de fonte e da proteção térmica sob carga controlada." },
      { step: "Transdutores", detail: "Inspeção de bobina, suspensão e cone do alto-falante e do tweeter, com recone ou substituição quando necessário." },
      { step: "Entradas e conectividade", detail: "Verificação de módulo Bluetooth, jacks P2/P10, entrada de microfone, USB e cartão SD." },
      { step: "Teste de carga e entrega", detail: "Teste prolongado em volume de trabalho para validar estabilidade térmica antes da devolução, com garantia escrita." },
    ],
    parts: [
      "Baterias de lítio e placa BMS",
      "Placa e conector de carga (USB-C, P4)",
      "Módulo amplificador e CI de potência",
      "Alto-falantes, tweeters e kits de recone",
      "Capacitores de fonte e filtro",
      "Módulo Bluetooth e antena",
      "Jacks P2, P10 e entrada XLR",
      "Grades, alças e ferragens de fixação",
    ],
    brands: ["JBL", "Sony", "Bose", "LG", "Multilaser", "Lenoxx", "Frahm", "Staner", "Hayonik", "Amvox", "Mondial", "Philco", "Ultrasound", "Bright"],
    faqs: [
      { q: "Caixa de som Bluetooth que não carrega tem conserto?", a: "Sim, e é um dos reparos mais comuns na bancada. Normalmente a causa é o conector de carga rompido, a placa de gerenciamento da bateria ou a própria célula de lítio viciada. Todos os três têm reposição na maioria dos modelos e o valor é informado no orçamento antes da execução." },
      { q: "Quanto custa consertar uma caixa de som em Curitiba?", a: "O diagnóstico de bancada custa R$ 99,99 para item simples (até R$ 300 novo, sem abrir e sem tentativa de reparo, em até 24h após a coleta) e R$ 299,99 quando o equipamento é aberto, já teve tentativa de reparo ou vale mais de R$ 300. Bateria, módulo amplificador ou alto-falante são orçados separadamente, com foto do equipamento aberto enviada pelo WhatsApp para você aprovar." },
      { q: "Dá para consertar alto-falante rasgado ou é preciso trocar?", a: "Depende do porte. Falantes profissionais de 10, 12 e 15 polegadas geralmente aceitam recone, com custo menor que a substituição. Falantes pequenos de caixas portáteis costumam compensar mais a troca completa, e informamos as duas opções quando existirem." },
      { q: "Minha caixa desliga sozinha quando aumento o volume. O que é?", a: "É a proteção do módulo amplificador atuando, geralmente por capacitor de fonte seco, dissipação térmica comprometida ou falante em curto. Só o teste sob carga identifica a origem, por isso nunca fechamos diagnóstico apenas pelo relato." },
      { q: "Vocês atendem caixa de som de festa e som profissional?", a: "Sim, atendemos torres amplificadas, caixas ativas de PA, mesas e periféricos usados por DJs, igrejas e eventos em Curitiba e região metropolitana. Para equipamentos grandes combinamos retirada pelo WhatsApp." },
    ],
    photo: "informatica.jpg",
    photoAlt: "Reparo de caixa de som ativa e módulo amplificador em bancada técnica em Curitiba",
  },
  {
    slug: "conserto-fonte-scooter",
    short: "Fonte de scooter e patinete",
    name: "Conserto de fonte e carregador de scooter e patinete elétrico",
    title: "Conserto de Fonte de Scooter e Patinete Elétrico em Curitiba",
    description:
      "Conserto de carregador e fonte de scooter, patinete e bike elétrica em Curitiba: não carrega, LED apagado, fonte esquentando. Mão de obra a partir de R$ 99,99.",
    intro: [
      "Carregador de scooter, patinete e bicicleta elétrica é um dos itens que mais falha no uso diário — e um dos mais caros de repor no modelo original. Na maior parte dos casos o defeito está em fusível, capacitor de fonte, ponte retificadora, optoacoplador ou no plugue de saída, componentes com custo baixo e reparo viável em bancada.",
      "Trabalhamos com fontes de 24 V, 36 V, 42 V, 48 V, 54,6 V e 67,2 V, sempre validando tensão e corrente de saída com carga antes de devolver. Uma fonte reparada e não testada pode danificar o pack de bateria, por isso o teste sob carga faz parte do serviço.",
    ],
    symptoms: [
      "Carregador com LED apagado, sem nenhuma indicação",
      "LED fica verde direto e a bateria não carrega",
      "Fonte esquenta demais ou cheira a queimado",
      "Carregador desarma o disjuntor da tomada",
      "Cabo ou plugue de saída com mau contato",
      "Carga muito lenta ou interrompida no meio",
      "Fonte apita, estala ou chia ao ligar",
      "Scooter não aceita carga mesmo com fonte acesa",
      "Conector do patinete derretido ou frouxo",
    ],
    bench: [
      { step: "Triagem por WhatsApp", detail: "Foto da etiqueta da fonte (tensão e corrente), do conector e vídeo do comportamento do LED. Isso define o tipo de reparo antes mesmo da entrega." },
      { step: "Teste de entrada e proteção", detail: "Verificação de fusível, varistor, NTC e filtro de linha — as proteções que atuam antes de a fonte queimar de vez." },
      { step: "Fonte chaveada", detail: "Medição de capacitores de filtro, ponte retificadora, transistor de chaveamento, optoacoplador e CI PWM." },
      { step: "Saída e cabo", detail: "Reparo ou substituição do plugue, do cabo e do conector do equipamento, causa frequente de carga intermitente." },
      { step: "Teste com carga real", detail: "Validação de tensão de flutuação e de corrente sob carga, garantindo que o pack de bateria não receba tensão fora de faixa." },
      { step: "Orçamento, aprovação e garantia", detail: "Valor de peças enviado por WhatsApp antes da execução. Serviço entregue com garantia escrita." },
    ],
    parts: [
      "Fusíveis, varistores e NTC",
      "Capacitores de filtro e de saída",
      "Ponte retificadora e diodos rápidos",
      "Transistor de chaveamento e CI PWM",
      "Optoacoplador e referência de tensão",
      "Plugue, cabo e conector de saída",
      "Ventoinha interna da fonte",
      "Conector de carga do scooter/patinete",
    ],
    brands: ["Xiaomi", "Ninebot / Segway", "Multilaser", "Foston", "Two Dogs", "Atrio", "Mormaii", "Caloi", "Sense", "Duotts", "Kugoo", "Genéricas 24V a 67,2V"],
    faqs: [
      { q: "Vale a pena consertar o carregador do patinete elétrico?", a: "Na maioria dos casos sim. Fonte original de scooter e patinete costuma custar várias vezes o valor do reparo, e os componentes que falham — fusível, capacitor, ponte retificadora e plugue — têm reposição comum. Se o diagnóstico apontar transformador aberto ou placa sem reposição, informamos antes de você gastar com o serviço." },
      { q: "O carregador fica verde e a bateria não carrega. É a fonte ou a bateria?", a: "Pode ser qualquer um dos dois, e por isso testamos os dois lados. Fonte com tensão de saída baixa não vence a tensão do pack e sinaliza carga completa por engano; já um BMS bloqueado impede a entrada de corrente mesmo com fonte perfeita. O teste com carga separa os casos." },
      { q: "Quanto custa consertar uma fonte de scooter em Curitiba?", a: "O diagnóstico de bancada custa R$ 99,99 para item simples (até R$ 300 novo, sem abrir e sem tentativa de reparo, em até 24h após a coleta) e R$ 299,99 quando o equipamento é aberto, já teve tentativa de reparo ou vale mais de R$ 300. Componentes internos entram no orçamento à parte, sempre aprovado por você antes." },
      { q: "É seguro usar carregador genérico no lugar do original?", a: "Só quando tensão, corrente e tipo de conector são exatamente compatíveis com o pack de bateria. Fonte com tensão de flutuação errada reduz a vida útil do pack ou provoca aquecimento. Verificamos a compatibilidade antes de recomendar qualquer substituição." },
      { q: "Vocês consertam fonte de bike elétrica também?", a: "Sim. Atendemos carregadores de 24 V a 67,2 V usados em bikes, scooters, patinetes e cadeiras motorizadas, com o mesmo processo de teste sob carga antes da entrega." },
    ],
    photo: "assistencia-premium.jpg",
    photoAlt: "Conserto de fonte carregadora de scooter elétrico em bancada de eletrônica em Curitiba",
  },
  {
    slug: "conserto-amplificador",
    short: "Amplificador e receiver",
    name: "Conserto de amplificador, módulo e mesa de som",
    title: "Conserto de Amplificador e Mesa de Som em Curitiba | R$ 99,99",
    description:
      "Conserto de amplificador, módulo, receiver e mesa de som em Curitiba e região: proteção acionada, canal mudo, ruído e superaquecimento. A partir de R$ 99,99.",
    intro: [
      "Amplificadores, módulos de potência, receivers e mesas de som exigem diagnóstico com carga e instrumentação — trocar peça por tentativa costuma sair mais caro que o reparo correto. Avaliamos fonte, estágio de saída, proteção, pré-amplificador e circuito de controle antes de indicar qualquer substituição.",
      "Atendemos equipamentos residenciais e profissionais usados por igrejas, bares, estúdios e DJs em Curitiba e região metropolitana. Mão de obra a partir de R$ 99,99, com peças orçadas separadamente e aprovadas por WhatsApp.",
    ],
    symptoms: [
      "Amplificador entra em proteção ao ligar",
      "Um canal mudo ou com volume desigual",
      "Ruído, zumbido ou micro-estalos constantes",
      "Superaquecimento e desligamento por temperatura",
      "Distorção mesmo em volume baixo",
      "Mesa de som com canal sem sinal ou com ruído",
      "Fader e potenciômetro arranhando",
      "Fonte queimada após pico de energia",
      "Saída de alto-falante sem sinal",
    ],
    bench: [
      { step: "Triagem por WhatsApp", detail: "Foto do aparelho, modelo e vídeo do sintoma para prever peças e prazos." },
      { step: "Análise de fonte", detail: "Teste de transformador, capacitores de banco, retificação e tensões simétricas." },
      { step: "Estágio de potência", detail: "Verificação de transistores de saída, resistores de emissor, drivers e circuito de proteção." },
      { step: "Pré e controle", detail: "Teste de pré-amplificador, potenciômetros, faders, chaves e relés de saída." },
      { step: "Ajuste de bias e medição", detail: "Ajuste de corrente de repouso e medição de distorção antes da liberação." },
      { step: "Burn-in e entrega", detail: "Teste prolongado com carga resistiva e monitoramento térmico, com garantia escrita." },
    ],
    parts: [
      "Transistores de saída e drivers",
      "Capacitores de banco e de filtro",
      "Resistores de emissor e fusíveis",
      "Relé de proteção de saída",
      "Potenciômetros, faders e chaves",
      "CI operacionais do pré-amplificador",
      "Ventoinhas e dissipadores",
      "Bornes, jacks XLR, P10 e RCA",
    ],
    brands: ["Ciclotron", "Machine", "Oneal", "Frahm", "NCA", "Behringer", "Yamaha", "Marantz", "Denon", "Gradiente", "Polyvox", "Crown", "Soundcraft", "Taramps"],
    faqs: [
      { q: "Amplificador em proteção sempre significa peça queimada?", a: "Não necessariamente. A proteção pode atuar por curto no cabo de alto-falante, por falante em curto, por desajuste de bias ou por capacitor de fonte degradado. Testamos o aparelho isolado em bancada com carga resistiva para descobrir se o defeito está no amplificador ou na instalação de som." },
      { q: "Quanto custa consertar um amplificador em Curitiba?", a: "O diagnóstico de bancada custa R$ 99,99 para item simples (até R$ 300 novo, sem abrir e sem tentativa de reparo, em até 24h após a coleta) e R$ 299,99 quando o equipamento é aberto, já teve tentativa de reparo ou vale mais de R$ 300. Transistores de saída, capacitores de banco e relés entram como peça no orçamento, enviado por WhatsApp com foto antes da execução." },
      { q: "Vocês consertam mesa de som com canal mudo?", a: "Sim. Canal mudo em mesa costuma vir de jack oxidado, fader com sujeira, CI operacional danificado ou trilha rompida por queda. Fazemos limpeza técnica, substituição de componentes e teste canal a canal antes de devolver." },
      { q: "Meu equipamento queimou depois de um pico de energia. Ainda tem reparo?", a: "Na maioria dos casos sim. Picos normalmente atingem fusível, varistor, ponte retificadora e transistores de saída, componentes substituíveis. Danos em transformador ou em placa multicamada sem reposição são a exceção, e informamos assim que identificados." },
      { q: "Existe garantia no conserto de amplificador?", a: "Sim, todo serviço sai com garantia escrita sobre a mão de obra e as peças aplicadas, informada no orçamento antes da aprovação. A garantia não cobre novos danos por instalação inadequada ou por picos de energia posteriores." },
    ],
    photo: "assistencia-tecnica.jpg",
    photoAlt: "Técnico medindo estágio de potência de amplificador em bancada de assistência em Curitiba",
  },
];

export const getAudioTopic = (slug: string) =>
  AUDIO_TOPICS.find((t) => t.slug === slug)!;
