// Conteúdo enriquecido reutilizável para páginas de serviço x cidade.
// Cada função aceita a cidade e retorna preços/diferenciais/depoimentos
// contextualizados, evitando duplicação entre as páginas.

export interface PriceRow { item: string; price: string; note?: string }
// `duration` é opcional: exibido como coluna extra na tabela ("até 30 min", "1-2h").
export interface PriceRowWithDuration extends PriceRow { duration?: string }
export interface ProcessStep { title: string; description: string }
export interface Differential { title: string; description: string }
export interface Testimonial { name: string; neighborhood?: string; rating?: number; text: string }
export interface FaqEntry { q: string; a: string }

export interface ServicoEnrichment {
  priceTable: PriceRow[];
  processSteps: ProcessStep[];
  differentials: Differential[];
  brands: string[];
  testimonials: Testimonial[];
  extraFaqs: FaqEntry[];
}

const processoPadrao = (service: string, city: string): ProcessStep[] => [
  {
    title: "Envie fotos pelo WhatsApp",
    description: `Fotos do local/equipamento e uma breve descrição. O envio de mídias é obrigatório para orçamento e agendamento em ${city}.`,
  },
  {
    title: "Orçamento em minutos",
    description: `Confirmamos valor, prazo e janela de atendimento (30 min, 2h ou 24h) por escrito no WhatsApp — sem taxa de deslocamento em ${city} central.`,
  },
  {
    title: "Profissional vai até você",
    description: `Técnico verificado, uniformizado e com ferramentas próprias. Cobrimos todos os bairros de ${city}.`,
  },
  {
    title: `${service} concluído com garantia`,
    description: "Serviço testado, local limpo, recibo/NF e garantia escrita conforme CDC entregues no ato.",
  },
];

// ---------------- MONTAGEM DE MÓVEIS ----------------

export const montagemMoveisEnrichment = (city: string): ServicoEnrichment => ({
  priceTable: [
    { item: "Guarda-roupa 2 portas", price: "R$ 149,99", duration: "1h a 1h30", note: "Nivelamento e fixação" },
    { item: "Guarda-roupa 6 portas / modulado", price: "R$ 299,99", duration: "2h a 3h", note: "Inclui espelho e gavetas internas" },
    { item: "Cama box / cama de casal", price: "R$ 129,99", duration: "até 60 min", note: "Montagem no local" },
    { item: "Beliche / cama infantil", price: "R$ 179,99", duration: "1h a 2h", note: "Com verificação de segurança" },
    { item: "Rack ou estante para sala", price: "R$ 149,99", duration: "1h a 1h30" },
    { item: "Painel de TV com fixação", price: "R$ 199,99", duration: "até 60 min", note: "Inclui suporte e nivelamento" },
    { item: "Escrivaninha / mesa de escritório", price: "R$ 129,99", duration: "até 60 min" },
    { item: "Cômoda / criado-mudo", price: "R$ 99,99", duration: "até 30 min", note: "Montagem básica" },
    { item: "Berço / trocador", price: "R$ 149,99", duration: "1h a 1h30", note: "Checagem de encaixes e travas" },
    { item: "Desmontagem para mudança (por peça)", price: "R$ 99,99", duration: "até 30 min", note: "Etiquetagem incluída" },
    { item: "Móveis planejados por m²", price: "R$ 89,99/m²", duration: "sob projeto", note: "Cozinha, dormitório, home office" },
  ] as PriceRowWithDuration[],
  processSteps: processoPadrao("Montagem de móveis", city),
  differentials: [
    { title: "Montador com experiência em planejados", description: "Equipe treinada para móveis planejados, modulados e importados — não apenas kits de loja." },
    { title: "Atendimento no mesmo dia", description: `Solicitações até 14h em dias úteis costumam ser atendidas no mesmo dia em ${city}.` },
    { title: "Preço fechado antes de começar", description: "Sem surpresa: valor confirmado por escrito. Cancelamento em até 24h por R$ 99,99." },
    { title: "Sábado, domingo e feriados", description: "Agenda estendida para mudanças e entregas — ideal para quem recebeu o móvel fora de horário comercial." },
    { title: "Kit completo do montador", description: "Parafusadeira, nível a laser, chaves, gabaritos e material de reposição básico já inclusos." },
    { title: "Foto do móvel pronto", description: "Registro fotográfico enviado ao cliente ao final do serviço, junto com o termo de garantia." },
  ],
  brands: [
    "Madesa","Móveis Belo","Tok&Stok","Etna","Mobly","Casas Bahia",
    "Magazine Luiza","Leroy Merlin","IKEA","Dell Anno","Todeschini",
    "Kappesberg","Politorno","Henn","Móveis Simonetti",
  ],
  testimonials: [
    { name: "Camila R.", rating: 5, text: `Montaram meu guarda-roupa de 6 portas em 2h em ${city}. Chegaram no horário, deixaram tudo limpo e ainda fixaram o painel da TV.` },
    { name: "Rodrigo L.", rating: 5, text: `Contratei para desmontar toda a casa para mudança em ${city}. Etiquetaram cada parafuso, na remontagem no apartamento novo não faltou nada.` },
    { name: "Ana P.", rating: 5, text: `Precisei da montagem no sábado à tarde em ${city}. Atenderam rapidíssimo, valor exatamente igual ao combinado por WhatsApp.` },
  ],
  extraFaqs: [
    { q: "Vocês montam móveis comprados na IKEA, Mobly ou Tok&Stok?", a: "Sim. Trabalhamos com móveis de todas as principais lojas — Madesa, Móveis Belo, Tok&Stok, Etna, Mobly, Casas Bahia, Magazine Luiza, Leroy Merlin, IKEA e planejados Dell Anno/Todeschini. Basta enviar o manual ou a foto da caixa pelo WhatsApp." },
    { q: "Qual a diferença entre montador de móveis e marceneiro?", a: "O montador é especializado em montar, desmontar e remontar móveis prontos (guarda-roupas, camas, estantes, planejados). O marceneiro fabrica móveis sob medida. Para montagem, remontagem pós-mudança e ajustes em planejados, o montador é o profissional certo." },
    { q: "Preciso comprar alguma ferramenta ou material?", a: "Não. O montador leva parafusadeira, nível, chaves, brocas e material básico de reposição (buchas, parafusos comuns). Se o móvel exigir peças específicas do fabricante, avisamos antes de iniciar." },
    { q: "Quanto tempo leva para montar um guarda-roupa?", a: `Um guarda-roupa de 2 a 4 portas leva em média 1h a 1h30 em ${city}. Modelos de 6 portas ou modulados levam de 2h a 3h. Móveis planejados dependem do projeto.` },
    { q: "Fazem desmontagem e remontagem para mudança?", a: `Sim. Cobrimos toda a ${city} e Região Metropolitana. Desmontamos, etiquetamos cada parafuso e remontamos no destino no mesmo dia ou em outro agendamento.` },
    { q: "Emitem nota fiscal e dão garantia?", a: "Sim. Emitimos recibo/NFS-e e todo serviço tem garantia escrita conforme o Código de Defesa do Consumidor — mínimo de 90 dias contra defeitos de execução." },
  ],
});

// ---------------- ASSISTÊNCIA TÉCNICA (TV SMART FOCUS) ----------------

export const assistenciaTecnicaEnrichment = (city: string): ServicoEnrichment => ({
  priceTable: [
    { item: "Diagnóstico técnico (até 30 min)", price: "R$ 99,99", note: "Cancelamento em até 24h" },
    { item: "Conserto de TV Smart (LED/QLED/OLED)", price: "R$ 299,99", note: "Diagnóstico + troca de placa, sem peças" },
    { item: "Troca de tela de TV (mão de obra)", price: "R$ 399,99", note: "Peça sob orçamento" },
    { item: "Reparo de fonte / backlight", price: "R$ 249,99" },
    { item: "Configuração e sintonia de smart TV", price: "R$ 99,99", note: "Wi-Fi, apps, Chromecast" },
    { item: "Conserto de geladeira / freezer", price: "R$ 299,99", note: "Gás refrigerante extra sob orçamento" },
    { item: "Conserto de máquina de lavar / secadora", price: "R$ 299,99" },
    { item: "Conserto de micro-ondas", price: "R$ 199,99" },
    { item: "Conserto de ar-condicionado split (até 12.000 BTU)", price: "R$ 299,99", note: "Instalação e higienização sob orçamento" },
    { item: "Conserto de ferramentas elétricas (parafusadeira/serra)", price: "R$ 149,99" },
  ],
  processSteps: processoPadrao("Assistência técnica", city),
  differentials: [
    { title: "Especialistas em TV Smart", description: "Consertamos LED, QLED, OLED e Mini-LED das principais marcas — Samsung, LG, Sony, TCL, Philco, AOC, Panasonic, Philips." },
    { title: "Atendimento em domicílio", description: `Vamos até você em ${city} para TVs acima de 42\". Evita risco de transporte e é mais rápido.` },
    { title: "Coleta e entrega para bancada", description: "Para reparos complexos, coletamos, consertamos em bancada e devolvemos. Coleta a partir de R$ 99,99." },
    { title: "Peças originais e paralelas", description: "Trabalhamos com peças originais e paralelas de qualidade — você escolhe o custo-benefício ideal." },
    { title: "Garantia de 90 dias na mão de obra", description: "Conforme CDC. Peças com garantia do fabricante (mínimo 90 dias)." },
    { title: "Não deu jeito, não cobra o reparo", description: "Se o equipamento não tiver reparo viável, você paga só o diagnóstico (R$ 99,99)." },
  ],
  brands: [
    "Samsung","LG","Sony","TCL","Philco","AOC","Panasonic","Philips","Semp",
    "Brastemp","Consul","Electrolux","Continental","Midea","Elgin","Springer","Fujitsu",
    "Britânia","Mondial","Cadence","Arno","Oster",
  ],
  testimonials: [
    { name: "Marcos T.", rating: 5, text: `Minha TV Samsung de 55\" ficou com listras verticais. Vieram em ${city}, trocaram a T-CON no mesmo dia e ficou perfeita.` },
    { name: "Fernanda B.", rating: 5, text: "Geladeira parou de gelar. Diagnóstico rápido, orçamento por WhatsApp e conserto na hora. Recomendo." },
    { name: "Paulo S.", rating: 5, text: "Ar-condicionado com vazamento. Higienizaram e trocaram o capacitor. Preço combinado antes, sem surpresa." },
  ],
  extraFaqs: [
    { q: "Quanto custa consertar uma TV Smart em Curitiba?", a: `O reparo de TV Smart em ${city} parte de R$ 299,99 (diagnóstico + mão de obra, sem peças). Trocas de tela variam conforme o modelo e são orçadas por WhatsApp após envio de fotos do defeito.` },
    { q: "Vale a pena consertar TV com tela quebrada?", a: "Depende do modelo e do tamanho. Para TVs acima de 55\" ou modelos OLED/QLED, a troca de tela costuma custar mais de 60% do valor de uma nova — recomendamos analisar caso a caso. Enviamos o parecer por WhatsApp." },
    { q: "Consertam TV Samsung, LG, Sony e TCL?", a: "Sim. Somos assistência técnica multimarcas — Samsung, LG, Sony, TCL, Philco, AOC, Panasonic, Philips, Semp e outras. Peças originais ou paralelas conforme sua preferência." },
    { q: "Fazem visita em domicílio ou só na loja?", a: `Fazemos os dois em ${city}. TVs acima de 42\" atendemos em domicílio. Para TVs menores e eletrônicos portáteis, oferecemos coleta e entrega ou você entrega em nossa bancada.` },
    { q: "Se não conseguir consertar, cobram alguma coisa?", a: "Apenas o diagnóstico de R$ 99,99. Se optar pelo conserto, esse valor é abatido do orçamento final. Sem custo escondido." },
    { q: "Consertam eletrodomésticos além de TV?", a: `Sim. Consertamos geladeira, freezer, máquina de lavar, secadora, micro-ondas, ar-condicionado split, forno elétrico, adega e ferramentas elétricas em ${city} e RMC.` },
  ],
});

// ---------------- ELETRICISTA ----------------

export const eletricistaEnrichment = (city: string): ServicoEnrichment => ({
  priceTable: [
    { item: "Visita técnica / diagnóstico", price: "R$ 99,99", duration: "até 30 min" },
    { item: "Instalação de tomada / interruptor", price: "R$ 99,99", duration: "até 30 min", note: "Por ponto, material sob orçamento" },
    { item: "Troca de disjuntor / DR", price: "R$ 149,99", duration: "até 45 min" },
    { item: "Instalação de chuveiro elétrico", price: "R$ 149,99", duration: "45 min a 1h", note: "Inclui verificação de fiação" },
    { item: "Instalação de luminária / lustre", price: "R$ 129,99", duration: "até 45 min", note: "Por ponto, altura padrão" },
    { item: "Instalação de ventilador de teto", price: "R$ 179,99", duration: "1h a 1h30" },
    { item: "Quadro de distribuição residencial", price: "R$ 499,99", duration: "3h a 5h", note: "Até 12 disjuntores" },
    { item: "Fiação nova por metro (embutida)", price: "R$ 39,99/m", duration: "sob projeto", note: "Excluindo material" },
    { item: "Aterramento residencial", price: "R$ 399,99", duration: "2h a 4h" },
    { item: "Laudo elétrico NBR 5410 / NR-10", price: "R$ 599,99", duration: "1 a 3 dias úteis", note: "Emissão de ART sob orçamento" },
    { item: "Atendimento emergencial (queda, curto)", price: "R$ 199,99", duration: "em até 90 min", note: "Conforme agenda" },
  ] as PriceRowWithDuration[],
  processSteps: processoPadrao("Serviço elétrico", city),
  differentials: [
    { title: "Eletricistas com NR-10", description: "Todos os técnicos possuem certificação NR-10 e seguem NBR 5410 — segurança e conformidade legal." },
    { title: "Emergência em até 90 minutos", description: `Queda geral, curto-circuito ou risco de incêndio: prioridade máxima na agenda em ${city}.` },
    { title: "Laudo e ART quando necessário", description: "Emitimos laudo técnico e ART para regularização junto à Copel, seguradora ou síndico." },
    { title: "Material com nota fiscal", description: "Cabos, disjuntores e componentes de marcas homologadas (Siemens, Schneider, Steck, Pial) com NF." },
    { title: "Orçamento por WhatsApp com foto", description: "Envie foto do quadro/tomada e recebe estimativa em minutos, sem visita presencial obrigatória." },
    { title: "Garantia de 90 dias na mão de obra", description: "Conforme CDC. Peças com garantia do fabricante (1 a 3 anos)." },
  ],
  brands: [
    "Siemens","Schneider","Steck","Pial Legrand","WEG","Tramontina",
    "Lorenzetti","Cardal","Fame","Enerbras","Soprano","Prime","Alumbra",
  ],
  testimonials: [
    { name: "Juliana M.", rating: 5, text: `Quadro velho, disjuntor caindo toda hora. Trocaram tudo em ${city} num sábado, com laudo assinado e nota fiscal.` },
    { name: "Eduardo C.", rating: 5, text: "Instalação de chuveiro 7500W. Verificaram a fiação, trocaram o disjuntor e deixaram tudo dimensionado. Preço justo." },
    { name: "Marcela P.", rating: 5, text: "Curto-circuito à noite. Atendimento emergencial em 1h, identificaram o problema e resolveram. Salvaram nossa noite." },
  ],
  extraFaqs: [
    { q: "Quanto custa um eletricista em Curitiba?", a: `Em ${city} a visita técnica/diagnóstico de eletricista custa R$ 99,99 (até 30 minutos). Serviços por ponto (tomada, interruptor) partem de R$ 99,99. Orçamento por WhatsApp após envio de foto — sem taxa.` },
    { q: "Vocês têm eletricista certificado NR-10?", a: "Sim. Todos os nossos eletricistas têm curso NR-10 vigente e seguem a NBR 5410. Emitimos laudo e ART quando o serviço exigir (troca de padrão, regularização Copel, projetos)." },
    { q: "Atendem emergência elétrica 24h?", a: `Sim. Emergências em ${city} (queda geral, curto, cheiro de queimado) têm prioridade e atendimento em até 90 minutos, sujeito à disponibilidade.` },
    { q: "Instalam padrão de entrada e regularizam junto à Copel?", a: "Sim. Fazemos padrão de entrada, aumento de carga, troca de poste de padrão e regularização junto à Copel com projeto e ART." },
    { q: "O material está incluso no preço?", a: "Não. O preço da mão de obra é fixo por serviço. Material (cabo, disjuntor, tomada, eletroduto) é orçado à parte com nota fiscal — você pode comprar por conta ou conosco." },
    { q: "Fazem serviço em condomínio e empresa?", a: `Sim. Atendemos residências, condomínios e empresas em ${city} com contrato de manutenção preventiva mensal, PMOC elétrico e laudos periódicos.` },
  ],
});

// ---------------- HIDRÁULICA / ENCANADOR ----------------

export const hidraulicaEnrichment = (city: string): ServicoEnrichment => ({
  priceTable: [
    { item: "Visita técnica / diagnóstico (até 30 min)", price: "R$ 99,99" },
    { item: "Conserto de vazamento em torneira / registro", price: "R$ 129,99" },
    { item: "Desentupimento de pia / ralo (cabo elétrico)", price: "R$ 199,99" },
    { item: "Desentupimento de vaso sanitário", price: "R$ 229,99" },
    { item: "Desentupimento de esgoto (máquina)", price: "R$ 399,99", note: "Diâmetro até 100mm" },
    { item: "Detecção de vazamento com geofone", price: "R$ 349,99", note: "Não-destrutivo, laudo incluso" },
    { item: "Troca de sifão / válvula de pia", price: "R$ 99,99" },
    { item: "Instalação de vaso sanitário", price: "R$ 199,99" },
    { item: "Instalação de aquecedor a gás", price: "R$ 499,99", note: "Bosch, Rinnai, Komeco, Inova" },
    { item: "Instalação de chuveiro / ducha", price: "R$ 149,99" },
    { item: "Limpeza de caixa d'água (até 1000L)", price: "R$ 299,99", note: "Com laudo higienização" },
    { item: "Troca de prumada / tubulação (por metro)", price: "R$ 89,99/m", note: "PVC/PEX, exclui alvenaria" },
  ],
  processSteps: processoPadrao("Serviço hidráulico", city),
  differentials: [
    { title: "Encanadores com registro CREA/CAU", description: "Equipe qualificada, com ART quando o serviço exigir. Emitimos laudo técnico." },
    { title: "Detecção não-destrutiva", description: "Localizamos vazamento com geofone antes de quebrar parede/piso — economia real de material." },
    { title: "Emergência em até 90 minutos", description: `Vazamentos e entupimentos em ${city} têm prioridade máxima na agenda, 7 dias por semana.` },
    { title: "Peças Deca, Docol, Lorenzetti", description: "Trabalhamos com marcas homologadas. Você escolhe entre linha básica e premium com nota fiscal." },
    { title: "Garantia de 90 dias na mão de obra", description: "Conforme CDC. Peças com garantia do fabricante (1 a 5 anos)." },
    { title: "Limpa e organizado", description: "Proteção do piso, remoção de entulho e limpeza final — deixamos o ambiente como estava." },
  ],
  brands: [
    "Deca","Docol","Lorenzetti","Roca","Celite","Icasa",
    "Tigre","Amanco","Krona","Fortlev","Bosch","Rinnai","Komeco","Inova","Cardal",
  ],
  testimonials: [
    { name: "Renata F.", rating: 5, text: `Vazamento na parede da cozinha em ${city}. Localizaram com geofone, quebraram só 15cm e resolveram em 2h.` },
    { name: "Carlos M.", rating: 5, text: "Desentupiram o esgoto de casa num domingo à noite. Preço combinado antes, sem taxa extra pela emergência." },
    { name: "Priscila A.", rating: 5, text: "Instalação de aquecedor a gás com regularização. Trabalho limpo, laudo assinado e garantia de 90 dias." },
  ],
  extraFaqs: [
    { q: "Quanto custa um encanador em Curitiba?", a: `Em ${city} a visita técnica de encanador custa R$ 99,99 (até 30 min). Conserto de vazamento parte de R$ 129,99 e desentupimento parte de R$ 199,99. Orçamento por WhatsApp após foto — sem taxa.` },
    { q: "Atendem emergência hidráulica 24h?", a: `Sim. Vazamentos, entupimentos e problemas em caixa d'água em ${city} têm atendimento prioritário em até 90 minutos, 7 dias por semana.` },
    { q: "Como funciona a detecção de vazamento com geofone?", a: "Usamos equipamento eletrônico que capta o som do vazamento pressurizado dentro da tubulação. Localizamos o ponto exato antes de quebrar, evitando prejuízo desnecessário. Custa R$ 349,99 com laudo." },
    { q: "Instalam aquecedor a gás e regularizam?", a: "Sim. Instalamos aquecedores Bosch, Rinnai, Komeco e Inova, com teste de estanqueidade, chaminé conforme NBR 13103 e laudo de instalação." },
    { q: "Fazem PMOC hidráulico e limpeza de caixa d'água em condomínio?", a: `Sim. Atendemos condomínios e empresas em ${city} com limpeza semestral de caixa d'água, laudo de potabilidade e contratos de manutenção preventiva.` },
    { q: "O material está incluso no preço?", a: "Não. A mão de obra é fixa por serviço. Peças, tubos e conexões (Tigre, Amanco, Deca, Docol) são orçados à parte com nota fiscal — você escolhe a linha e a marca." },
  ],
});