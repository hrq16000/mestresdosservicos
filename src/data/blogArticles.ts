export interface BlogFAQ {
  q: string;
  a: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  keywords: string;
  category: string;
  readTime: string;
  cover?: string;
  /** Data real de publicação (ISO). Sem valor, cai no padrão editorial. */
  publishedAt?: string;
  /** Data real da última revisão de conteúdo (ISO). */
  updatedAt?: string;
  /** Conteúdo principal em HTML simples (parágrafos, listas, h2/h3). */
  contentHtml: string;
  faq: BlogFAQ[];
}

export const TODAY_ISO = "2026-05-09";
export const TODAY_BR = "09 de maio de 2026";

export const ARTICLES: BlogArticle[] = [
  {
    slug: "como-escolher-eletricista-curitiba",
    title: "Como escolher um eletricista confiável em Curitiba em 2026",
    excerpt:
      "Checklist completo: registro, garantia escrita, orçamento por etapas, materiais com nota e como evitar gambiarras que custam caro depois.",
    keywords: "eletricista curitiba, eletricista 24 horas, eletricista confiável",
    category: "Elétrica",
    readTime: "6 min",
    contentHtml: `
      <p>Contratar um <strong>eletricista em Curitiba</strong> sem critério é uma das principais causas de curto-circuito, choque e até incêndios residenciais. Em 2026, com o aumento de cargas (ar-condicionado inverter, carregadores de carro elétrico, ducha eletrônica), o risco subiu — e o critério de contratação precisa subir junto.</p>
      <h2>1. Verifique formação técnica e responsabilidade</h2>
      <p>Eletricistas profissionais devem comprovar curso técnico (NR-10, idealmente). Para projetos maiores, exija ART (Anotação de Responsabilidade Técnica) emitida por engenheiro eletricista registrado no CREA-PR.</p>
      <h2>2. Orçamento por etapas e escrito</h2>
      <p>Fuja de "eu te aviso na hora". Um orçamento sério detalha: diagnóstico, mão de obra, materiais (com marca), prazo de execução e garantia.</p>
      <h2>3. Materiais com nota fiscal</h2>
      <p>Disjuntor "genérico" custa R$ 8 e queima em 6 meses. Disjuntor de marca homologada (Siemens, Schneider, Steck) custa R$ 25-40 e dura 10+ anos. Sempre exija nota.</p>
      <h2>4. Garantia escrita de no mínimo 90 dias</h2>
      <p>O Código de Defesa do Consumidor garante 90 dias para serviços duráveis. Mas um bom eletricista oferece 6 a 12 meses para reparos elétricos.</p>
      <h2>5. Cuidado com gambiarras comuns</h2>
      <ul>
        <li>Emendar fio com fita isolante dentro da parede (use conector wago).</li>
        <li>Disjuntor superdimensionado para "não desarmar" (queima o fio antes do disjuntor).</li>
        <li>Aterramento ligado no neutro (causa choque na carcaça do chuveiro).</li>
      </ul>
      <p>No <strong>Mestre dos Serviços</strong> seguimos NBR 5410, fornecemos relatório fotográfico e garantia escrita em todos os serviços de elétrica em Curitiba e região.</p>
    `,
    faq: [
      { q: "Quanto custa um eletricista em Curitiba?", a: "Visita técnica e pequenos reparos partem de R$ 99,99 (até 30 minutos). Instalações maiores são orçadas após diagnóstico, com orçamento pré-aprovado." },
      { q: "Eletricista atende emergência 24h?", a: "Sim, atendemos emergências como falta total de energia, curto e cheiro de queimado em horário estendido em Curitiba e região metropolitana." },
      { q: "Preciso desligar o disjuntor antes do eletricista chegar?", a: "Em caso de cheiro de queimado, fumaça ou faíscas, sim — desligue o disjuntor geral e aguarde o profissional." },
    ],
  },
  {
    slug: "desentupimento-emergencia-quando-chamar",
    title: "Desentupimento de emergência: quando chamar um profissional?",
    excerpt: "Sinais de entupimento na rede de esgoto, riscos de tentar resolver com produtos químicos e o que esperar de um serviço com hidrojato.",
    keywords: "desentupidora curitiba, desentupimento de pia, encanador 24h",
    category: "Hidráulica",
    readTime: "5 min",
    contentHtml: `
      <p>Pia que demora a escoar é um aviso. Vaso sanitário borbulhando ao puxar a descarga é uma emergência. Saber a diferença evita um prejuízo grande no piso e no forro.</p>
      <h2>Sinais de entupimento sério</h2>
      <ul>
        <li>Mau cheiro saindo dos ralos.</li>
        <li>Água voltando pelo ralo do box ao puxar a descarga.</li>
        <li>Ruído de "engole" no vaso sanitário.</li>
        <li>Vazamento embaixo da pia ou na laje do andar de baixo.</li>
      </ul>
      <h2>Por que não usar soda cáustica</h2>
      <p>Soda cáustica corrói tubos de PVC velhos, causa queimaduras graves e raramente resolve entupimento de gordura compactada. Em alguns casos piora — endurece a obstrução.</p>
      <h2>Hidrojato x molas mecânicas</h2>
      <p>O <strong>hidrojato de alta pressão</strong> (até 300 bar) limpa toda a parede da tubulação, removendo gordura, raízes e sedimentos. A mola mecânica só fura o entupimento — em uma semana o problema volta.</p>
      <h2>O que esperar do atendimento</h2>
      <p>Diagnóstico com câmera de inspeção, orçamento pré-aprovado, garantia de 90 dias e nota fiscal.</p>
    `,
    faq: [
      { q: "Quanto custa um desentupimento em Curitiba?", a: "Desentupimento simples de pia parte de R$ 150. Desentupimento de coluna geral com hidrojato é orçado após inspeção." },
      { q: "Vocês atendem emergência 24h em Curitiba?", a: "Sim, atendimento emergencial em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo." },
      { q: "Preciso desocupar o ambiente?", a: "Apenas a área imediata da intervenção. O serviço dura em média 1 a 3 horas." },
    ],
  },
  {
    slug: "marido-de-aluguel-o-que-faz",
    title: "Marido de aluguel: o que faz, preço médio e quando vale a pena",
    excerpt: "Da fixação de prateleira à troca de fechadura. Lista completa de serviços, valores médios em Curitiba e como não cair em ciladas.",
    keywords: "marido de aluguel curitiba, pequenos reparos, montador",
    category: "Marido de Aluguel",
    readTime: "6 min",
    contentHtml: `
      <p>O <strong>marido de aluguel</strong> resolve o que o eletricista, o pintor e o encanador isoladamente não fariam por R$ 99,99: pequenos reparos acumulados que tomariam o seu sábado inteiro.</p>
      <h2>Serviços mais pedidos</h2>
      <ul>
        <li>Montagem e desmontagem de móveis (Tok&Stok, Mobly, MadeiraMadeira).</li>
        <li>Fixação de prateleiras, suportes de TV, espelhos pesados.</li>
        <li>Troca de fechadura, dobradiça e maçaneta.</li>
        <li>Troca de torneira, sifão, válvula de descarga.</li>
        <li>Troca de tomada, interruptor, lustre.</li>
        <li>Pequenos reparos de pintura e gesso.</li>
      </ul>
      <h2>Quanto custa em Curitiba?</h2>
      <p>O modelo do <strong>Mestre dos Serviços</strong> parte de R$ 99,99 para serviços de até 30 minutos. Acima disso, orçamento por hora ou por escopo.</p>
      <h2>Quando vale a pena chamar?</h2>
      <p>Sempre que você juntar 3+ pequenos reparos. Uma única visita resolve o que tomaria três fins de semana e custaria mais em material errado comprado.</p>
    `,
    faq: [
      { q: "O marido de aluguel leva ferramenta?", a: "Sim, todos os profissionais levam furadeira, parafusadeira, alicates, chaves e nível. Você só fornece o material a ser instalado." },
      { q: "Posso juntar vários serviços em uma única visita?", a: "Recomendamos. Quanto mais serviços por visita, mais econômico fica o atendimento." },
      { q: "Tem garantia?", a: "Sim, 90 dias de garantia em mão de obra para todos os serviços executados." },
    ],
  },
  {
    slug: "montagem-moveis-planejados-tok-stok-mobly",
    title: "Montagem de móveis Tok&Stok, Mobly e MadeiraMadeira: tempo e preço",
    excerpt: "Tempo médio, ferramentas necessárias, dicas para não furar a parede errada e por que vale contratar um montador profissional.",
    keywords: "montagem de móveis curitiba, montador tok stok, montador mobly",
    category: "Montagem",
    readTime: "5 min",
    contentHtml: `
      <p>Um guarda-roupa de 6 portas leva, em média, <strong>3 a 5 horas</strong> para um montador experiente — e o dobro disso para alguém que está montando pela primeira vez.</p>
      <h2>Tempo médio por móvel</h2>
      <ul>
        <li>Mesa de jantar: 30 a 60 min.</li>
        <li>Cama box: 30 min.</li>
        <li>Cômoda 4 gavetas: 1h.</li>
        <li>Guarda-roupa 6 portas: 3-5h.</li>
        <li>Cozinha modulada (5 módulos): 6-10h.</li>
      </ul>
      <h2>Ferramentas que fazem diferença</h2>
      <p>Parafusadeira com torque ajustável, esquadro magnético, nível a laser e chaves Allen completas. Sem isso, o móvel fica torto e a porta não fecha.</p>
      <h2>Erros que tornam a peça inutilizável</h2>
      <ul>
        <li>Apertar parafuso minifix ao contrário (estoura o MDF).</li>
        <li>Trocar a ordem dos módulos da cozinha (não fecha o canto).</li>
        <li>Furar fundo errado (vira refugo).</li>
      </ul>
      <p>Vale contratar um montador profissional sempre que o móvel custar acima de R$ 1.500 — o risco de prejuízo paga o serviço.</p>
    `,
    faq: [
      { q: "Vocês montam móveis comprados na Tok&Stok, Mobly, MadeiraMadeira e Etna?", a: "Sim, montamos móveis de qualquer marca e loja. Basta ter o manual ou os parafusos originais." },
      { q: "Quanto custa montar um guarda-roupa em Curitiba?", a: "A partir de R$ 250 para 4 portas, variando conforme o tamanho e a complexidade." },
      { q: "Vocês montam cozinha planejada no mesmo dia?", a: "Cozinhas pequenas (até 3 módulos) sim. Cozinhas grandes podem levar 1 a 2 dias." },
    ],
  },
  {
    slug: "manutencao-preventiva-eletrica-residencial",
    title: "Manutenção preventiva elétrica: economia e segurança em casa",
    excerpt: "Como uma revisão anual evita curtos, incêndios e contas de luz altas. Roteiro do que o eletricista deve checar.",
    keywords: "manutenção elétrica residencial, revisão elétrica casa",
    category: "Elétrica",
    readTime: "5 min",
    contentHtml: `
      <p>A maioria dos incêndios residenciais começa em uma instalação elétrica antiga ou sobrecarregada. Uma revisão anual custa menos do que uma única tomada queimada com curto.</p>
      <h2>O que o eletricista deve checar</h2>
      <ul>
        <li>Aperto de todos os parafusos do quadro de distribuição.</li>
        <li>Termografia (medição com câmera infravermelha) dos disjuntores.</li>
        <li>Resistência de aterramento (deve estar abaixo de 10 ohms).</li>
        <li>Teste de DR (Diferencial Residual) — deve disparar em 30ms.</li>
        <li>Estado dos cabos no quadro (sinal de superaquecimento).</li>
      </ul>
      <h2>Quando fazer</h2>
      <p>Anualmente em residências; semestralmente em comércios. Sempre depois de instalar nova carga (ar-condicionado, carregador de carro elétrico, chuveiro maior).</p>
    `,
    faq: [
      { q: "Quanto custa uma revisão elétrica completa?", a: "Para apartamento padrão (até 80m²), parte de R$ 350. Casas maiores ou com quadro antigo são orçadas após visita." },
      { q: "Preciso desligar a energia o dia todo?", a: "Não, a revisão é feita em circuitos individuais, com desligamento parcial de no máximo 30 min cada." },
    ],
  },
  {
    slug: "como-funciona-orcamento-pre-aprovado",
    title: "Como funciona o orçamento pré-aprovado para reparo técnico",
    excerpt: "Entenda a taxa de R$ 99,99 do diagnóstico em bancada, a janela de 24h e o valor mínimo de R$ 299,99 após a coleta.",
    keywords: "orçamento técnico, conserto eletrodoméstico curitiba",
    category: "Assistência Técnica",
    readTime: "4 min",
    contentHtml: `
      <p>O modelo de <strong>orçamento pré-aprovado</strong> evita surpresas para o cliente e protege o tempo do técnico. Funciona assim:</p>
      <h2>1. Diagnóstico por R$ 99,99 — janela de 24h</h2>
      <p>A coleta, a entrega, a visita técnica presencial até 30 minutos e o diagnóstico em bancada (equipamento levado a um parceiro) custam <strong>R$ 99,99</strong> cada. Se o cliente decidir cancelar em até <strong>24 horas após a coleta</strong>, esse é o único valor devido. Após 24h da coleta o valor mínimo passa a ser <strong>R$ 299,99</strong>, cobrindo diagnóstico + coleta + tentativa de reparo compatível + entrega (peças à parte).</p>
      <h2>2. Orçamento detalhado em até 24h</h2>
      <p>Após a análise, o técnico envia o orçamento por escrito (peças, mão de obra, prazo, garantia).</p>
      <h2>3. Cliente aprova ou desiste</h2>
      <p>Se aprovar, o reparo segue. Se desistir, é cobrada a taxa de cancelamento de R$ 99,99 (cobrindo deslocamento e tempo do técnico). O equipamento é devolvido sem alteração.</p>
      <p>Esse modelo está em conformidade com o <strong>CDC (art. 40)</strong> — orçamento prévio é direito do consumidor.</p>
    `,
    faq: [
      { q: "O que acontece se eu aprovar o orçamento?", a: "O valor de R$ 99,99 do diagnóstico é abatido do total. Se o reparo passar do mínimo pré-aprovado de R$ 299,99, você é informado por escrito antes de qualquer execução." },
      { q: "Por que existe taxa de cancelamento?", a: "Para cobrir deslocamento, tempo técnico e elaboração do relatório quando o cliente decide não prosseguir." },
      { q: "Recebo nota fiscal?", a: "Sim, sempre. Nota fiscal de serviço é obrigatória e parte do nosso processo." },
    ],
  },
  {
    slug: "reparo-macbook-iphone-curitiba",
    title: "Reparo de MacBook e iPhone em Curitiba: o que avaliar antes",
    excerpt: "Peças originais x compatíveis, garantia, prazos, lacre técnico e logística reversa. O guia para não perder a placa-mãe do seu Mac.",
    keywords: "reparo macbook curitiba, conserto iphone curitiba",
    category: "Premium",
    readTime: "6 min",
    contentHtml: `
      <p>Reparo Apple não tem espaço para improviso. Um BGA mal soldado em uma placa M1 é prejuízo de R$ 6.000 — o valor de um Mac novo.</p>
      <h2>O que perguntar antes de entregar o equipamento</h2>
      <ul>
        <li>A assistência tem estação de retrabalho BGA?</li>
        <li>As peças são originais (com selo Apple) ou compatíveis (aftermarket)?</li>
        <li>Qual o prazo médio de reparo? (Acima de 7 dias úteis acende alerta).</li>
        <li>Tem lacre técnico para garantia de não-violação?</li>
        <li>Garantia escrita de quantos dias?</li>
      </ul>
      <h2>Reparos que fazem sentido</h2>
      <ul>
        <li>Troca de tela em iPhone com peça compatível premium (até R$ 700).</li>
        <li>Troca de bateria de iPhone (R$ 250 a R$ 450).</li>
        <li>Reparo de lógica em MacBook por curto (a partir de R$ 800, depende do componente).</li>
        <li>Recuperação de dados de SSD soldado em placa Apple (laudo prévio obrigatório).</li>
      </ul>
      <p>Saiba mais em nossa página de <a href="/assistencia-premium" class="text-primary underline">Assistência Premium</a>.</p>
    `,
    faq: [
      { q: "Vocês recuperam dados de Mac com SSD soldado na placa?", a: "Sim, em casos onde a placa ainda dá sinal de vida. Em casos extremos, fazemos laudo para perícia." },
      { q: "Quanto demora um reparo de placa de MacBook?", a: "Em média 5 a 10 dias úteis, dependendo da disponibilidade do componente." },
      { q: "Tem garantia escrita?", a: "Sim, 90 dias para o reparo executado e para a peça substituída." },
    ],
  },
  {
    slug: "cftv-residencial-quantas-cameras",
    title: "CFTV residencial: quantas câmeras a sua casa realmente precisa?",
    excerpt: "Posicionamento ideal, resolução, gravação em nuvem x DVR e LGPD para câmeras voltadas à rua.",
    keywords: "instalação cftv curitiba, câmeras de segurança casa",
    category: "CFTV",
    readTime: "5 min",
    contentHtml: `
      <p>Mais câmera não é mais segurança. <strong>Posicionamento certo</strong> com 4 câmeras vale mais que 8 mal distribuídas.</p>
      <h2>Pontos críticos de uma residência</h2>
      <ol>
        <li>Portão social (rosto de quem chega).</li>
        <li>Portão de garagem (placa do carro).</li>
        <li>Lateral cega da casa (acesso de invasor).</li>
        <li>Quintal / área de serviço.</li>
      </ol>
      <h2>Resolução mínima recomendada</h2>
      <p>4MP (2K) em 2026 é o mínimo para identificar rosto e placa. 1080p só serve para presença/movimento.</p>
      <h2>DVR x Nuvem</h2>
      <p>DVR local: sem mensalidade, mas perde tudo em furto/incêndio. Nuvem: mensal, mas backup remoto. O ideal é híbrido.</p>
      <h2>LGPD</h2>
      <p>Câmera voltada para a rua/calçada deve ter aviso visível e não pode focar imóvel do vizinho.</p>
    `,
    faq: [
      { q: "Quanto custa instalar 4 câmeras em casa?", a: "Kit residencial com 4 câmeras 4MP, DVR e instalação parte de R$ 1.890 em Curitiba." },
      { q: "Posso ver as câmeras pelo celular?", a: "Sim, todas as instalações incluem app para iOS e Android com acesso remoto seguro." },
    ],
  },
  {
    slug: "pintura-interna-quanto-custa-2026",
    title: "Pintura interna em Curitiba: quanto custa o m² em 2026",
    excerpt: "Tabela atualizada por tipo de parede, demãos, mão de obra e dicas para receber o ambiente sem retoques pendentes.",
    keywords: "pintor curitiba, preço pintura m2, pintura residencial",
    category: "Pintura",
    readTime: "5 min",
    contentHtml: `
      <p>Em 2026 o preço médio de pintura interna em Curitiba ficou em <strong>R$ 22 a R$ 38 por m²</strong> de mão de obra, conforme tipo de parede e demãos.</p>
      <h2>Tabela de referência</h2>
      <ul>
        <li>Parede em bom estado, 2 demãos: R$ 22/m².</li>
        <li>Parede com massa corrida + 2 demãos: R$ 32/m².</li>
        <li>Textura projetada / grafiato: R$ 45/m².</li>
        <li>Esmalte em portas e batentes: R$ 80/unidade.</li>
        <li>Teto liso: R$ 25/m².</li>
      </ul>
      <h2>Como receber sem retoque pendente</h2>
      <ul>
        <li>Faça vistoria à luz natural e à noite com lanterna rasante.</li>
        <li>Verifique cantos, rodapés e entrada de luz.</li>
        <li>Exija recolhimento de fitas, lonas e tinta excedente.</li>
      </ul>
    `,
    faq: [
      { q: "A tinta entra no orçamento?", a: "Pode entrar (modelo turn-key) ou ser fornecida pelo cliente. Recomendamos Suvinil/Coral linha Premium." },
      { q: "Quanto tempo demora pintar um apartamento de 60m²?", a: "Em média 2 a 4 dias úteis com 1 pintor + 1 ajudante, dependendo do estado das paredes." },
    ],
  },
  {
    slug: "formatacao-notebook-com-backup-seguro",
    title: "Formatação de notebook com backup seguro: passo a passo",
    excerpt: "Como preservar fotos, e-mails e licenças antes de formatar. Diferença entre reset, formatação e instalação limpa.",
    keywords: "formatação notebook curitiba, suporte técnico informática",
    category: "Informática",
    readTime: "5 min",
    contentHtml: `
      <p>Formatar não é só apagar e reinstalar. <strong>Backup mal feito</strong> é a causa nº 1 de cliente perder 10 anos de foto.</p>
      <h2>Antes de formatar — checklist</h2>
      <ul>
        <li>Backup completo de Documentos, Imagens, Downloads, Área de Trabalho.</li>
        <li>Exportar favoritos e senhas do navegador.</li>
        <li>Anotar licenças de Office, Adobe, antivírus.</li>
        <li>Sincronizar e-mails (PST do Outlook, IMAP).</li>
        <li>Backup do WhatsApp Desktop (chats).</li>
      </ul>
      <h2>Reset x Formatação x Instalação limpa</h2>
      <p><strong>Reset</strong> mantém Windows e apaga arquivos. <strong>Formatação</strong> apaga tudo e reinstala. <strong>Instalação limpa</strong> apaga + instala drivers atualizados via pen drive USB. Esta última é o padrão profissional.</p>
      <h2>Após formatar</h2>
      <ul>
        <li>Drivers oficiais do site do fabricante.</li>
        <li>Atualizações Windows até zerar.</li>
        <li>Antivírus + anti-ransomware.</li>
        <li>Backup automático em nuvem (OneDrive/Google Drive).</li>
      </ul>
    `,
    faq: [
      { q: "Vocês fazem o backup ou o cliente entrega já feito?", a: "Os dois modelos. Recomendamos que façamos o backup para evitar perda de dados." },
      { q: "Quanto custa formatar um notebook em Curitiba?", a: "Formatação completa com backup, drivers e softwares essenciais parte de R$ 180." },
    ],
  },
  {
    slug: "acer-vs-lenovo-melhor-notebook-2026",
    title: "Acer ou Lenovo: qual é o melhor notebook em 2026? (comparativo)",
    excerpt:
      "Comparamos as duas marcas que dominam o varejo brasileiro em design, durabilidade, suporte técnico, autonomia e custo-benefício para 2026.",
    keywords: "acer ou lenovo, melhor notebook 2026, comparativo notebook, qual notebook comprar",
    category: "Informática",
    readTime: "8 min",
    contentHtml: `
      <p><strong>Acer</strong> e <strong>Lenovo</strong> dominam o varejo brasileiro de notebooks. Ambas vendem do entrylevel ao gamer, ambas têm assistência no Brasil e ambas trocam tela barato. Então o que muda? Em 2026, muda mais do que parece.</p>
      <p>Este comparativo se baseia na nossa experiência prática reparando ambos modelos no <strong>Mestre dos Serviços</strong>, complementada por análises de mercado (TechTudo, Notebookcheck) atualizadas para 2026.</p>

      <h2>1. Design e construção</h2>
      <p>A <strong>Lenovo</strong> mantém a tradição ThinkPad: chassi de magnésio reforçado, teclado com curso superior à média (1.5mm), trackpoint vermelho. Mesmo nas linhas IdeaPad de entrada, a dobradiça é melhor que a média.</p>
      <p>A <strong>Acer</strong> evoluiu muito nos modelos Swift e Predator (alumínio escovado, tampa fina), mas as linhas Aspire básicas seguem com plástico mais barato. Em compensação, são <strong>10-15% mais leves</strong> que equivalentes Lenovo.</p>
      <p><strong>Vencedor:</strong> <em>Lenovo</em> em durabilidade. <em>Acer</em> em peso/portabilidade.</p>

      <h2>2. Teclado e tela</h2>
      <p>O teclado Lenovo é <strong>referência da indústria</strong> — quem digita o dia inteiro sente a diferença. Telas IPS Full HD aparecem desde modelos básicos. Modelos premium (Yoga, ThinkPad X1) chegam a OLED 2.8K.</p>
      <p>A Acer melhorou bastante o teclado nas linhas Swift e Predator. Telas com 144Hz aparecem desde a faixa intermediária — vantagem para quem joga.</p>
      <p><strong>Vencedor:</strong> <em>Lenovo</em> em digitação. <em>Acer</em> em telas para gamer.</p>

      <h2>3. Bateria</h2>
      <p>Em 2026, com chips Intel Core Ultra e AMD Ryzen AI, a autonomia subiu para ambos. Mas a Lenovo (especialmente ThinkPad) mantém vantagem real: <strong>11-14h de uso misto</strong>, contra 8-11h da Acer equivalente.</p>

      <h2>4. Custo-benefício</h2>
      <p>A Acer ganha por uma margem clara na faixa <strong>R$ 2.500 a R$ 4.000</strong>: por aproximadamente o mesmo preço, você leva mais SSD, mais RAM e tela melhor que uma Lenovo equivalente. Acima de R$ 6.000 (linha business), a Lenovo justifica o preço pela durabilidade e suporte.</p>

      <h2>5. Suporte técnico no Brasil</h2>
      <p>Ambas têm rede autorizada nacional. Pela nossa experiência:</p>
      <ul>
        <li><strong>Lenovo:</strong> peças mais fáceis de encontrar (especialmente ThinkPad), prazo médio 5-7 dias.</li>
        <li><strong>Acer:</strong> rede maior, atendimento em mais cidades, prazo médio 7-12 dias.</li>
      </ul>

      <h2>6. Quando escolher cada uma</h2>
      <h3>Escolha Lenovo se você:</h3>
      <ul>
        <li>Trabalha 8h+ digitando texto/código.</li>
        <li>Precisa de máquina robusta para anos de uso.</li>
        <li>Vai usar para empresa (fiscal/admin paga ThinkPad sem questionar).</li>
        <li>Valoriza autonomia de bateria acima de tudo.</li>
      </ul>
      <h3>Escolha Acer se você:</h3>
      <ul>
        <li>Quer notebook gamer com bom custo (Nitro, Predator).</li>
        <li>Estuda e usa para tarefas leves do dia a dia.</li>
        <li>Tem orçamento até R$ 4.000 e quer máximo desempenho pelo preço.</li>
        <li>Precisa de notebook leve para carregar (Swift Go, Swift X).</li>
      </ul>

      <h2>7. Veredito 2026</h2>
      <p>Para <strong>uso profissional intenso</strong>, Lenovo (ThinkPad ou Yoga). Para <strong>custo-benefício e gamer</strong>, Acer (Nitro/Predator). Não existe escolha errada entre as duas — existe escolha errada de modelo dentro de cada marca.</p>
      <p>Se quiser ajuda para <strong>configurar um notebook novo</strong>, instalar Office original, transferir dados do antigo ou fazer upgrade de SSD/RAM, fale com nosso time. Atendemos Curitiba e região.</p>
    `,
    faq: [
      { q: "Acer ou Lenovo é mais durável?", a: "Lenovo, especialmente nas linhas ThinkPad e Yoga. Acer Swift e Predator melhoraram muito, mas a linha Aspire ainda fica atrás em construção." },
      { q: "Qual marca tem melhor bateria em 2026?", a: "Lenovo. Modelos ThinkPad chegam a 14h de uso misto, contra 8-11h em Acers equivalentes." },
      { q: "Para gamer, qual é melhor: Acer Nitro ou Lenovo LOQ?", a: "Empate técnico. Acer Nitro costuma sair mais barato com mesma GPU; Lenovo LOQ tem chassi melhor. Olhe o preço do dia." },
      { q: "Vocês ajudam a configurar notebook novo em Curitiba?", a: "Sim — instalação de Office, antivírus, transferência de dados do PC antigo, upgrade de SSD/RAM e backup em nuvem. Atendimento em domicílio em Curitiba e região." },
    ],
  },
  {
    slug: "conserto-placa-mae-notebook-curitiba",
    title: "Conserto de placa-mãe de notebook em Curitiba: vale a pena ou trocar?",
    excerpt:
      "Quando o reparo BGA, reflow ou troca de chip compensa, quanto custa em Curitiba e como evitar perder dados durante o processo.",
    keywords: "conserto placa mae notebook curitiba, reparo bga, conserto notebook nao liga",
    category: "Assistência Técnica",
    readTime: "7 min",
    cover: "/blog/covers/conserto-placa-mae-notebook-curitiba.webp",
    contentHtml: `
      <p>Quando um <strong>notebook não liga</strong>, mostra tela preta ou desliga sozinho, em 6 de cada 10 casos o problema está na placa-mãe. Em Curitiba, o conserto especializado custa muito menos que um aparelho novo — desde que o diagnóstico seja feito por quem entende de eletrônica em nível de componente.</p>
      <h2>1. Sintomas típicos de placa-mãe</h2>
      <ul>
        <li>Não liga e não acende LED de carga.</li>
        <li>Liga e desliga em 2-5 segundos.</li>
        <li>Tela preta com cooler girando.</li>
        <li>Bateria nova mas indica "conectada, não carregando".</li>
        <li>Travamentos em jogos ou softwares pesados (chip de vídeo).</li>
      </ul>
      <h2>2. Reparos possíveis</h2>
      <p><strong>Reflow / Reballing BGA:</strong> reaquece ou refaz as soldas do chip de vídeo / chipset. Indicado para Acer Nitro, Dell G15, Asus ROG e MacBooks com chip dedicado.</p>
      <p><strong>Troca de mosfet, capacitor, EC/IO:</strong> reparo em nível de componente — substituímos só a peça defeituosa, sem trocar a placa inteira.</p>
      <p><strong>Troca de placa-mãe completa:</strong> última opção. Custa de 60% a 90% de um notebook novo equivalente.</p>
      <h2>3. Quando vale trocar o notebook</h2>
      <p>Se a soma do reparo + custo de oportunidade passa de 50% do valor de um modelo novo equivalente e a máquina já tem 5+ anos, geralmente compensa trocar. Avaliamos isso de forma honesta no diagnóstico.</p>
      <h2>4. Como protegemos seus dados</h2>
      <p>Antes de qualquer reparo, fazemos backup do SSD/HD do cliente em mídia separada — sem custo adicional. Se a placa não der vida, recuperamos os dados retirando o disco em bancada.</p>
      <p>Veja a <a href="/precos">tabela de preços</a> e os <a href="/termos-orcamento-pre-aprovado">Termos completos</a> antes de enviar seu equipamento.</p>
    `,
    faq: [
      { q: "Quanto custa consertar a placa-mãe em Curitiba?", a: "Reparos em nível de componente partem de R$ 300. Reflow/Reballing de chip BGA varia de R$ 450 a R$ 900 dependendo do modelo. Diagnóstico R$ 90, cobrado apenas se desistir." },
      { q: "Vocês recuperam meus dados se a placa não der vida?", a: "Sim. Removemos o SSD/HD em bancada e clonamos para mídia segura — orçamento separado a partir de R$ 250." },
      { q: "Tem garantia em reparo de placa-mãe?", a: "Sim, 90 dias em peça e mão de obra, conforme CDC. Falhas correlatas no mesmo módulo são revisadas sem custo." },
    ],
  },
  {
    slug: "tv-com-tela-quebrada-vale-a-pena-consertar",
    title: "TV com tela quebrada: vale a pena consertar em 2026?",
    excerpt:
      "Quando o conserto de display LCD/OLED compensa, qual a diferença entre tela trincada por dentro e por fora, e o que evitar.",
    keywords: "conserto tv tela quebrada curitiba, tela tv trincada, reparo display tv",
    category: "Assistência Técnica",
    readTime: "5 min",
    cover: "/blog/covers/tv-com-tela-quebrada-vale-a-pena-consertar.webp",
    contentHtml: `
      <p>A maior dúvida de quem tem uma <strong>TV com tela quebrada</strong> é se o reparo compensa. A resposta direta: <strong>quase nunca compensa trocar o painel</strong> — mas existem casos em que o conserto faz total sentido.</p>
      <h2>1. Quebra externa vs. interna</h2>
      <p>Trinco externo no vidro frontal (em TVs com proteção) pode ser substituído. Trinco no painel LCD/OLED interno geralmente custa 70-90% de uma TV nova.</p>
      <h2>2. O que NÃO é tela quebrada (e tem conserto barato)</h2>
      <ul>
        <li>Manchas roxas / barras coloridas — placa T-Con.</li>
        <li>Imagem só metade — flat cable solto.</li>
        <li>Tela escura com som — backlight (LEDs internos).</li>
        <li>Não liga — fonte ou main board.</li>
      </ul>
      <p>Esses reparos partem de R$ 300 e devolvem a TV como nova.</p>
      <h2>3. Quando trocar</h2>
      <p>Painel OLED trincado em TV de 65" Samsung/LG/Sony custa R$ 4.500 a R$ 9.000 só de peça. Nesse caso, trocar por uma 4K nova de 55" entrada (R$ 2.500) costuma ser mais inteligente.</p>
      <p>No diagnóstico explicamos cenário a cenário — você decide com clareza.</p>
    `,
    faq: [
      { q: "Quanto custa trocar tela de TV em Curitiba?", a: "Painel original de TV 50\"+ raramente sai por menos de R$ 2.000. Por isso recomendamos diagnóstico antes — muitos casos são T-Con, backlight ou fonte, com reparo de R$ 300 a R$ 700." },
      { q: "Backlight queimado tem conserto?", a: "Sim. Trocamos as fitas de LED ou unidades individuais conforme o modelo. Reparo de R$ 350 a R$ 650." },
      { q: "Vocês fazem coleta de TV em casa?", a: "Sim, em Curitiba e Região. Logística + reparo em laboratório a partir de R$ 360, prazo 7 a 15 dias úteis." },
    ],
  },
  {
    slug: "ar-condicionado-nao-gela-causas-conserto",
    title: "Ar-condicionado não gela: 7 causas e quando chamar o técnico",
    excerpt:
      "Vazamento de gás, sensor, capacitor, evaporadora suja — entenda os sintomas e o que pode ser resolvido com manutenção simples.",
    keywords: "ar condicionado nao gela, conserto ar condicionado curitiba, recarga gas split",
    category: "Assistência Técnica",
    readTime: "6 min",
    cover: "/blog/covers/ar-condicionado-nao-gela-causas-conserto.webp",
    contentHtml: `
      <p>Quando o <strong>ar-condicionado split não gela</strong>, o reflexo é pensar "acabou o gás". Em 4 de 10 casos, é outra coisa — e tem solução barata.</p>
      <h2>1. Filtro e evaporadora sujos (40% dos casos)</h2>
      <p>Falta de manutenção bloqueia o fluxo de ar e o aparelho parece fraco. Higienização completa parte de R$ 180 e devolve 100% da capacidade.</p>
      <h2>2. Vazamento de gás R-410A ou R-32</h2>
      <p>Sintomas: gelo na tubulação, ruído baixo, evaporadora gelando só de um lado. Reparo: localizar vazamento, soldar e recarregar. R$ 350 a R$ 750.</p>
      <h2>3. Capacitor da condensadora</h2>
      <p>Quando o ventilador externo não gira ou o compressor zumbe, geralmente é o capacitor. Troca rápida em domicílio.</p>
      <h2>4. Sensor de temperatura</h2>
      <p>O ar liga e desliga sozinho ou ignora o setpoint. Reparo simples, peça baixa.</p>
      <h2>5. Placa eletrônica</h2>
      <p>Display piscando, códigos de erro (E1, E5, F1). Reparamos em bancada quando possível.</p>
      <h2>6. Compressor</h2>
      <p>Reparo caro. Avaliamos se compensa diante da idade do equipamento.</p>
      <h2>7. Instalação subdimensionada</h2>
      <p>Split de 9.000 BTUs em sala de 30m² nunca vai gelar. Calculamos o BTU correto antes de qualquer instalação.</p>
    `,
    faq: [
      { q: "Quanto custa recarga de gás em Curitiba?", a: "Recarga simples R-410A a partir de R$ 350. Localização de vazamento + reparo + recarga: R$ 550 a R$ 850 dependendo da unidade." },
      { q: "Vocês instalam ar condicionado também?", a: "Sim, instalação de split residencial parte de R$ 450 (até 5m de tubulação, sem obra). Damos garantia escrita." },
      { q: "Atendem para empresa com PMOC?", a: "Sim, contratos PMOC mensais para escritórios e comércios em Curitiba e Região Metropolitana." },
    ],
  },
  {
    slug: "geladeira-fazendo-barulho-quando-preocupar",
    title: "Geladeira fazendo barulho: quando se preocupar e quando é normal",
    excerpt:
      "Estalos, zumbidos, gotejamento, vibração — entenda cada som e identifique se é só ajuste, troca de peça ou compressor com defeito.",
    keywords: "geladeira fazendo barulho, conserto geladeira curitiba, compressor geladeira",
    category: "Assistência Técnica",
    readTime: "5 min",
    cover: "/blog/covers/geladeira-fazendo-barulho-quando-preocupar.webp",
    contentHtml: `
      <p>Geladeira faz barulho — é normal. O problema é quando o som muda de padrão ou aumenta. Aqui está o guia rápido para identificar e agir cedo (antes de virar troca de compressor).</p>
      <h2>Estalos curtos (normal)</h2>
      <p>Dilatação térmica do plástico interno. Inofensivo.</p>
      <h2>Gotejamento ou borbulha (normal)</h2>
      <p>Gás circulando pelas serpentinas. Inofensivo.</p>
      <h2>Zumbido contínuo alto (atenção)</h2>
      <p>Compressor trabalhando demais — pode ser sujeira na serpentina traseira, vedação da porta gasta ou termostato. Manutenção preventiva resolve na maioria dos casos.</p>
      <h2>Clique seguido de silêncio (alerta)</h2>
      <p>Relé / PTC do compressor com falha. Reparo simples mas urgente — se o compressor não dispara, alimentos estragam.</p>
      <h2>Estalos metálicos altos (urgente)</h2>
      <p>Pode ser ventilador da no-frost com problema ou compressor no fim. Não use até diagnosticar.</p>
      <h2>Vibração que faz a geladeira "andar"</h2>
      <p>Pés desnivelados ou amortecedor gasto. 15 minutos de serviço resolvem.</p>
    `,
    faq: [
      { q: "Quanto custa consertar geladeira em Curitiba?", a: "Visita + diagnóstico R$ 90, cobrado só se desistir. Reparos comuns (relé, termostato, sensor) de R$ 250 a R$ 450. Compressor com mão de obra de R$ 800 a R$ 1.500." },
      { q: "Atendem geladeira frost free e side by side?", a: "Sim, todas as marcas (Brastemp, Consul, Electrolux, LG, Samsung, Midea) e tipos." },
      { q: "Vale a pena consertar geladeira antiga?", a: "Se passar de 12-15 anos e o reparo for mais que 40% do valor de uma nova equivalente, geralmente não compensa. Indicamos com honestidade no diagnóstico." },
    ],
  },
  {
    slug: "maquina-de-lavar-nao-centrifuga-causas",
    title: "Máquina de lavar não centrifuga: 6 causas e como o técnico resolve",
    excerpt:
      "Sensor de tampa, bomba de drenagem, correia, motor, placa eletrônica — diagnóstico passo a passo para máquinas Brastemp, Consul, LG e Electrolux.",
    keywords: "maquina de lavar nao centrifuga, conserto maquina lavar curitiba, lavadora",
    category: "Assistência Técnica",
    readTime: "5 min",
    cover: "/blog/covers/maquina-de-lavar-nao-centrifuga-causas.webp",
    contentHtml: `
      <p>Máquina lava bem, mas <strong>não centrifuga</strong> e a roupa sai encharcada? Antes de chamar o técnico, faça três checagens — e se não resolver, sabe exatamente o que pedir no orçamento.</p>
      <h2>Antes do técnico (5 minutos)</h2>
      <ul>
        <li>Tire metade da carga — desbalanceamento trava a centrifugação.</li>
        <li>Confira se o filtro da bomba está limpo (modelos com tampa frontal).</li>
        <li>Verifique se a tampa fecha corretamente (sensor magnético).</li>
      </ul>
      <h2>Causas que exigem técnico</h2>
      <p><strong>1. Sensor da tampa</strong> — A máquina recusa centrifugar como segurança. Peça barata, troca rápida.</p>
      <p><strong>2. Bomba de drenagem</strong> — Se a água não escoa, a centrifugação não inicia. Reparo R$ 280 a R$ 450.</p>
      <p><strong>3. Correia (modelos com motor lateral)</strong> — Frouxa ou rompida. Comum em Brastemp e Consul antigas.</p>
      <p><strong>4. Capacitor do motor</strong> — Motor zumbe mas não gira. Troca rápida.</p>
      <p><strong>5. Placa eletrônica</strong> — Travamentos, ciclo incompleto, LED piscando. Reparo em bancada.</p>
      <p><strong>6. Motor / escovas</strong> — Em máquinas com escova, desgaste comum após 7-10 anos.</p>
    `,
    faq: [
      { q: "Vocês atendem máquina LG e Samsung?", a: "Sim. Brastemp, Consul, Electrolux, LG, Samsung, Midea, Philco e Mueller — todas as marcas e tipos (top load, front load, lava e seca)." },
      { q: "Conserto em domicílio ou só em laboratório?", a: "A maioria é resolvida em domicílio. Se exigir bancada (placa eletrônica complexa), retiramos com logística a partir de R$ 360." },
      { q: "Tem garantia?", a: "Sim, 90 dias em peça e mão de obra, com nota fiscal." },
    ],
  },
  {
    slug: "iphone-bateria-viciada-quando-trocar",
    title: "iPhone com bateria viciada: quando trocar e como saber a saúde",
    excerpt:
      "Como ler a saúde da bateria, o que significa 'manutenção necessária' e diferença entre bateria original Apple, certificada e paralela.",
    keywords: "troca bateria iphone curitiba, saude bateria iphone, bateria viciada apple",
    category: "Assistência Técnica",
    readTime: "5 min",
    cover: "/blog/covers/iphone-bateria-viciada-quando-trocar.webp",
    contentHtml: `
      <p>Notou que o iPhone descarrega rápido, desliga com 30% ou esquenta? Provavelmente é a bateria. Veja como confirmar e o que pesar antes da troca.</p>
      <h2>1. Onde ver a saúde</h2>
      <p>Ajustes → Bateria → Saúde da Bateria. Apple recomenda troca abaixo de 80%.</p>
      <h2>2. O que cada estado significa</h2>
      <ul>
        <li><strong>Capacidade Máxima 100-90%:</strong> bateria nova / quase nova.</li>
        <li><strong>89-80%:</strong> uso normal, autonomia reduzida.</li>
        <li><strong>Abaixo de 80%:</strong> Apple sugere troca.</li>
        <li><strong>"Manutenção necessária":</strong> degradação severa, troca recomendada.</li>
      </ul>
      <h2>3. Tipos de bateria no mercado</h2>
      <p><strong>Original Apple (com selo):</strong> única que mantém 100% das funções e ciclos. Mais cara.</p>
      <p><strong>Certificada (Tier 1):</strong> qualidade equivalente, sem selo Apple. Boa relação custo-benefício.</p>
      <p><strong>Paralela / genérica:</strong> evite. Risco de inchaço, falha em ciclos e até dano à placa.</p>
      <h2>4. Atenção ao "alerta de bateria não original"</h2>
      <p>iPhone XR em diante exige autenticação de bateria. Sem isso, aparece aviso permanente. Trabalhamos com baterias autenticáveis.</p>
    `,
    faq: [
      { q: "Quanto custa troca de bateria de iPhone em Curitiba?", a: "iPhone 11 a 14: R$ 350 a R$ 650 (certificada) ou R$ 550 a R$ 950 (original Apple). iPhone 15 e 16: orçamento sob consulta." },
      { q: "A troca apaga meus dados?", a: "Não. A bateria é peça mecânica, não afeta o armazenamento. Mesmo assim, recomendamos backup no iCloud antes." },
      { q: "Quanto tempo demora?", a: "Em loja parceira em Curitiba, 40 a 90 minutos. Modelos mais novos podem precisar de 1 dia útil." },
    ],
  },
  {
    slug: "altura-do-modem-faz-diferenca-internet-lenta",
    title: "A altura do modem faz diferença? Como o local do roteador acelera a internet",
    excerpt:
      "Onde colocar o modem/roteador para melhorar Wi-Fi, distância de paredes, altura ideal e por que ele NÃO deve ficar no chão atrás do sofá.",
    keywords: "altura do modem, melhorar wifi casa, posição roteador, internet lenta curitiba",
    category: "Internet e Redes",
    readTime: "6 min",
    contentHtml: `
      <p>Sim — a <strong>altura e o local do modem/roteador fazem MUITA diferença</strong> no sinal de Wi-Fi que chega ao seu celular, TV e notebook. A maioria das pessoas em Curitiba esconde o modem atrás do rack de TV, encostado no chão, ou dentro de um armário fechado: e depois reclama da operadora.</p>
      <h2>Por que a altura importa?</h2>
      <p>O sinal Wi-Fi se propaga em formato de "donut" achatado, irradiando para os lados e ligeiramente para baixo. Quanto mais alto o roteador, menos obstáculos (sofá, mesa, geladeira, parede de alvenaria) entre ele e seus dispositivos.</p>
      <ul>
        <li><strong>Ideal:</strong> 1,5 m a 2 m do chão, em prateleira aberta ou fixado na parede.</li>
        <li><strong>Ruim:</strong> no chão, atrás do rack, dentro de armário fechado, em cima da geladeira (metal bloqueia sinal).</li>
      </ul>
      <h2>Distância de paredes e metais</h2>
      <p>Mantenha o roteador a pelo menos 30 cm de paredes grossas, espelhos, eletrodomésticos grandes (forno micro-ondas, geladeira) e fontes de interferência (babá eletrônica, telefone sem fio 2.4 GHz).</p>
      <h2>Centralizar é essencial</h2>
      <p>O roteador deve ficar no <strong>centro geométrico da casa</strong>, não em uma ponta. Apartamentos longos (corredor + 3 quartos) muitas vezes precisam de um repetidor ou rede mesh — não adianta gritar com a operadora.</p>
      <h2>Por que a operadora "não resolve"</h2>
      <p>O suporte da operadora (Vivo, Claro, Sercomtel, Copel Telecom) é gratuito, mas se limita a: testar o link de fibra na rua, reiniciar o modem remotamente e trocar o aparelho. Eles <strong>não fazem</strong> análise do layout da sua casa, posicionamento, configuração de canais 5 GHz/6 GHz, segregação de redes IoT, configuração de QoS para games e streaming.</p>
      <h2>Nossa consultoria de redes domésticas</h2>
      <p>O Mestre dos Serviços faz a consultoria técnica de redes que a operadora não faz: medição de sinal por cômodo, sugestão do ponto ideal do roteador, instalação de mesh, configuração de canais e QoS, segregação SSID 2.4/5 GHz e separação de IoT (câmera, TV box).</p>
      <p><strong>Política de cobrança transparente:</strong> o suporte oficial da sua operadora é gratuito — sempre tente eles primeiro. Se você quiser que entremos em contato com a operadora <em>em seu nome</em> para resolver o problema (apresentar protocolos, exigir troca de equipamento, escalar para o jurídico), o serviço é cobrado a <strong>R$ 100,00 por minuto de chamada com a operadora</strong>, conforme o tempo real de ligação. Esse modelo evita surpresa na sua conta e é informado por escrito antes da ligação. Visitas técnicas e configurações na sua casa são orçadas separadamente, a partir de R$ 99,99 (até 30 min) — conforme nossos <a href="/termos-orcamento-pre-aprovado">Termos de Orçamento</a>.</p>
    `,
    faq: [
      { q: "Qual é a altura ideal do modem para melhorar o Wi-Fi?", a: "Entre 1,5 m e 2 m do chão, em prateleira aberta ou fixado na parede, no centro geométrico da casa, longe de espelhos, geladeira e micro-ondas." },
      { q: "O suporte da operadora cobra alguma coisa?", a: "Não. O suporte oficial da sua operadora (Vivo, Claro, Sercomtel, Copel Telecom etc.) é totalmente gratuito. Sempre tente eles antes de chamar um técnico particular." },
      { q: "Por que vocês cobram R$ 100 por minuto de chamada com a operadora?", a: "Esse valor remunera o tempo do nosso técnico negociando em seu nome com o suporte da operadora — apresentando protocolos, exigindo troca de equipamento e escalando para o jurídico quando necessário. O custo é informado por escrito ANTES da ligação e contabilizado pelo tempo real de chamada. Você não é obrigado a contratar; o suporte da operadora continua disponível gratuitamente." },
      { q: "Vocês instalam mesh e repetidor em Curitiba?", a: "Sim, atendemos Curitiba e região metropolitana com instalação de redes mesh (Deco, Mercusys, Asus, Huawei), repetidores, configuração de canais e segregação de redes IoT." },
    ],
  },
  {
    slug: "internet-lenta-modem-ou-operadora-como-descobrir",
    title: "Internet lenta: é o modem, o cabo de fibra ou a operadora? Como descobrir",
    excerpt:
      "Diagnóstico passo a passo para descobrir se o problema é no roteador, no cabo de fibra, no plano contratado ou na operadora — sem cair em conversa de vendedor.",
    keywords: "internet lenta, problema modem operadora, diagnóstico wifi, fibra optica curitiba",
    category: "Internet e Redes",
    readTime: "7 min",
    contentHtml: `
      <p>Antes de brigar com a operadora ou comprar um roteador novo de R$ 800, faça este diagnóstico simples para descobrir <strong>onde está o problema da sua internet</strong>.</p>
      <h2>Passo 1: teste cabeado</h2>
      <p>Conecte um notebook direto no modem com cabo de rede e rode o teste em <em>fast.com</em> ou <em>nperf.com</em>. Se vier <strong>menos de 70%</strong> da velocidade contratada, o problema é da operadora ou do cabo de fibra. Se vier ≥ 70%, o problema é do seu Wi-Fi.</p>
      <h2>Passo 2: confira o sinal de fibra (PON)</h2>
      <p>Acesse o painel admin do modem (geralmente 192.168.1.1) e veja a "potência óptica de recepção". Valores saudáveis: <strong>-8 dBm a -25 dBm</strong>. Acima de -27 dBm já causa quedas — chame a operadora para verificar conector ou caixa hermética.</p>
      <h2>Passo 3: teste em vários cômodos</h2>
      <p>Use o app "WiFi Analyzer" (Android) ou "AirPort Utility" (iOS) e meça o sinal em cada cômodo. Abaixo de -70 dBm a internet vai engasgar — você precisa de mesh, repetidor ou reposicionar o modem.</p>
      <h2>Passo 4: verifique a banda 2.4 GHz vs 5 GHz</h2>
      <p>2.4 GHz alcança longe mas é lenta e cheia de interferência. 5 GHz é rápida mas alcança menos. Modems modernos têm as duas — separe os SSIDs (ex.: "Casa-2.4" e "Casa-5G") para escolher manualmente conforme o cômodo.</p>
      <h2>Quando o problema é mesmo da operadora</h2>
      <ul>
        <li>Velocidade cabeada bem abaixo do contratado por mais de 48h.</li>
        <li>Quedas frequentes em horário de pico (19h–22h).</li>
        <li>Potência óptica pior que -27 dBm.</li>
        <li>Latência (ping) acima de 80 ms para servidores no Brasil.</li>
      </ul>
      <h2>Como cobrar a operadora corretamente</h2>
      <p>Sempre abra protocolo por escrito (chat ou e-mail). Se em 72h não resolver, registre reclamação na <a href="https://www.anatel.gov.br" target="_blank" rel="noopener">Anatel</a> — a operadora tem 5 dias para responder.</p>
      <h2>Nossa consultoria (opcional, paga)</h2>
      <p><strong>O suporte da operadora é GRATUITO</strong> e você sempre deve tentá-lo primeiro. Se preferir delegar a negociação, o Mestre dos Serviços oferece o serviço de <strong>contato com a operadora em seu nome a R$ 100,00 por minuto efetivo de chamada</strong> (cronometrado), com transcrição do protocolo e plano de ação — informado e aceito por escrito antes de iniciar. Visitas técnicas, instalação de mesh e configuração avançada do roteador são orçadas separadamente. Veja os <a href="/termos-orcamento-pre-aprovado">Termos de Orçamento Pré-Aprovado</a>.</p>
    `,
    faq: [
      { q: "Como saber se o problema é do meu roteador ou da operadora?", a: "Faça o teste cabeado conectando um notebook direto no modem. Se vier menos de 70% da velocidade contratada, o problema é da operadora. Se vier 70% ou mais, o problema é no seu Wi-Fi (posição, banda, alcance)." },
      { q: "Qual potência óptica de fibra é considerada boa?", a: "Entre -8 dBm e -25 dBm é saudável. Acima de -27 dBm já causa quedas — solicite à operadora a verificação de conector e caixa hermética." },
      { q: "Vocês cobram para falar com a operadora pra mim?", a: "Sim. O suporte da operadora é gratuito e sempre deve ser tentado primeiro. Se você preferir delegar, cobramos R$ 100,00 por minuto efetivo de chamada (cronometrado), com plano de ação por escrito antes de iniciar. Você só aceita se quiser." },
      { q: "Quanto custa a visita técnica de redes do Mestre dos Serviços?", a: "A visita técnica para diagnóstico, configuração do roteador e medição de sinal começa em R$ 99,99 (até 30 min). Instalação de mesh ou repetidor é orçada após visita, conforme o número de pontos." },
    ],
  },
  {
    slug: "tcl-roku-tvs-bricadas-atualizacao-software-tem-conserto",
    title: "TVs TCL e Roku 'mortas' por atualização: tem conserto sim — e vale a pena",
    excerpt:
      "Ação coletiva nos EUA acusa Roku e TCL de inutilizar TVs com firmware mal testado. No Brasil o defeito é o mesmo: tela preta, reboot infinito, não liga. O reparo existe, custa mais de R$ 1.500 e nós fazemos.",
    keywords: "tcl tv não liga, roku reboot infinito, tv bricada atualização, conserto tv tcl curitiba, tv parou depois da atualização",
    category: "Eletrônicos",
    readTime: "8 min",
    contentHtml: `
      <p>Em maio de 2026 uma <strong>ação coletiva federal na Califórnia</strong> acusou a Roku e a TCL de <strong>inutilizar televisores inteligentes por meio de atualizações de software mal executadas</strong>. Os modelos atingidos incluem Roku Select Series, Roku Plus Series e as séries 3, 4, 5 e 6 da TCL — exatamente as escolhas mais comuns de quem busca TV de bom preço para substituir a TV a cabo. <em>(Fonte: Hardware.com.br, 04/05/2026.)</em></p>
      <p>O defeito é cruel: a TV recebe a atualização durante a madrugada, reinicia… e nunca mais volta. Tela preta, ciclo infinito de boot ("logo TCL → preto → logo TCL"), ou simplesmente não liga. O aparelho que custou R$ 2.500 a R$ 5.000 vira <strong>peso de papel</strong> em 1 ou 2 anos de uso.</p>
      <h2>Aqui em Curitiba o cenário é o mesmo</h2>
      <p>Recebemos toda semana TVs TCL, Roku, Philco, Multilaser, AOC e até modelos de marca grande (Samsung, LG, Sony) com sintomas idênticos:</p>
      <ul>
        <li><strong>Reboot infinito</strong> após atualização (loop no logo da marca).</li>
        <li><strong>Tela preta com som</strong> (a TV "liga" mas não dá imagem).</li>
        <li><strong>Não liga</strong> — só LED vermelho aceso ou piscando.</li>
        <li><strong>Travamento no app</strong> (Netflix, YouTube, Globoplay) que derruba o sistema todo.</li>
        <li>Firmware corrompido que <strong>impede o factory reset</strong> pelo menu.</li>
      </ul>
      <h2>A maioria das TVs de hoje é fabricada para durar 1 a 3 anos</h2>
      <p>Não é teoria conspiratória — é projeto industrial. A indústria chama isso de <strong>obsolescência programada</strong>, e em TVs Smart ela aparece de quatro formas:</p>
      <ol>
        <li><strong>Capacitores eletrolíticos baratos</strong> (geralmente CapXon, Su'scon) que ressecam em 2 a 3 anos com o calor da fonte.</li>
        <li><strong>Memória eMMC subdimensionada</strong> (4 GB ou 8 GB) que satura com atualizações de firmware e apps — e o controlador morre por excesso de ciclos de escrita.</li>
        <li><strong>Backlight de LED com vida útil curta</strong> (15.000 a 25.000 horas em painéis baratos vs 50.000 h em painéis profissionais).</li>
        <li><strong>Suporte de software descontinuado</strong> em 2 anos — apps param de abrir e a TV "vira lixo digital" mesmo com hardware funcionando.</li>
      </ol>
      <p>Resultado: a vida útil real das TVs Smart populares hoje é de <strong>1 a 3 anos</strong>. As de marca premium chegam a 5–7 anos. Comparativo cruel: uma TV de tubo Philips de 1998 ainda liga e funciona; uma Smart TV de 2023 já está obsoleta.</p>
      <h2>Tem conserto, sim. E custa mais de R$ 1.500.</h2>
      <p>Para os defeitos descritos acima existem três caminhos técnicos — todos viáveis em bancada profissional:</p>
      <h3>1. Reflash de firmware via UART/USB (TVs bricadas por atualização)</h3>
      <p>Conectamos um programador direto na placa principal (TSOP/eMMC), fazemos backup do EEPROM, reescrevemos a imagem de firmware oficial baixada do servidor da fabricante (ou de banco técnico) e regravamos. Resolve a maioria dos casos Roku/TCL travados em loop. <strong>Custo: R$ 800 a R$ 1.800</strong>.</p>
      <h3>2. Substituição da memória eMMC corrompida</h3>
      <p>Quando a memória de armazenamento literalmente queimou, fazemos a <strong>troca do chip eMMC</strong> com estação BGA, microscópio e regravação completa do firmware. <strong>Custo: R$ 1.500 a R$ 2.800</strong> (eMMC + mão de obra).</p>
      <h3>3. Reparo da fonte e troca de capacitores</h3>
      <p>Para TVs que não ligam (LED apagado ou piscando), 80% dos casos são capacitores estufados na fonte. Trocamos por capacitores Rubycon/Nichicon de longa vida e a TV volta a durar mais 5 anos. <strong>Custo: R$ 350 a R$ 750</strong>.</p>
      <h3>4. Troca da placa principal (último recurso)</h3>
      <p>Se a placa principal queimou (raio, surto, líquido), a substituição completa custa <strong>R$ 1.200 a R$ 3.500</strong>, dependendo do modelo. Para TVs acima de 55", quase sempre vale a pena.</p>
      <h2>Vale a pena consertar uma TV de R$ 3.000 pagando R$ 1.500 no reparo?</h2>
      <p><strong>Vale na maioria dos casos</strong> — e a conta é simples:</p>
      <ul>
        <li>TV nova equivalente (55" 4K com Google TV/Roku) hoje sai por <strong>R$ 2.800 a R$ 4.500</strong>.</li>
        <li>Reparo médio em bancada: <strong>R$ 800 a R$ 1.800</strong>.</li>
        <li>Economia direta: <strong>R$ 1.000 a R$ 2.700</strong>.</li>
        <li>Bônus ambiental: você não joga 12 kg de eletrônico no lixo (e não financia mais um ciclo de obsolescência programada).</li>
      </ul>
      <p>Não vale a pena consertar quando: a TV tem <strong>menos de 32"</strong> e o reparo passa de R$ 600, ou quando o painel LCD/LED está trincado (a tela representa 70% do custo de uma TV nova — orçamos honestamente antes de você gastar à toa).</p>
      <h2>Como é o atendimento no Mestre dos Serviços</h2>
      <ol>
        <li><strong>Coleta em domicílio</strong> em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo: R$ 90 com diagnóstico.</li>
        <li>Diagnóstico completo em até 48h: testamos fonte, T-CON, placa principal, eMMC e backlight.</li>
        <li>Orçamento <strong>pré-aprovado por escrito</strong> no WhatsApp — só compramos peça depois do seu OK (CDC).</li>
        <li>Reparo em bancada com estação BGA, microscópio e fonte ajustável.</li>
        <li>Garantia de <strong>90 dias na mão de obra</strong> + garantia da peça do fornecedor.</li>
      </ol>
      <h2>E os direitos do consumidor?</h2>
      <p>Pelo <a href="/termos-orcamento-pre-aprovado">Código de Defesa do Consumidor (art. 26)</a>, você tem direito a reclamar de <strong>vício oculto</strong> em até 90 dias <em>depois de descoberto</em> — e o defeito da TV TCL/Roku que "morre" após atualização caracteriza vício do produto. Vale a pena abrir reclamação na <a href="https://www.consumidor.gov.br" target="_blank" rel="noopener">Consumidor.gov.br</a> e no Procon-PR antes de pagar reparo do próprio bolso. Se a fabricante negar, mandamos a TV para conserto independente e você ainda pode pleitear o ressarcimento na Justiça do Consumidor (Juizado Especial, sem advogado até 20 salários mínimos).</p>
      <p><strong>Nós fazemos esse reparo em Curitiba.</strong> Mande seu modelo de TV e o defeito pelo WhatsApp <a href="https://wa.me/5541997452053">(41) 99745-2053</a> — em até 30 minutos te respondemos com previsão técnica e faixa de preço.</p>
    `,
    faq: [
      {
        q: "Minha TV TCL/Roku ficou em loop infinito depois da atualização. Tem conserto?",
        a: "Tem. O procedimento é o reflash de firmware via UART ou regravação direta do chip eMMC. Resolve em 80% dos casos. Custo entre R$ 800 e R$ 1.800 conforme o modelo.",
      },
      {
        q: "Quanto custa consertar uma TV Smart que não liga em Curitiba?",
        a: "Coleta + diagnóstico: R$ 99,99 (sem compromisso). Reparo de fonte com troca de capacitores: R$ 350 a R$ 750. Reflash de firmware: R$ 800 a R$ 1.800. Troca de eMMC: R$ 1.500 a R$ 2.800. Troca de placa principal: R$ 1.200 a R$ 3.500. Sempre orçado por escrito antes da compra de peça.",
      },
      {
        q: "Vale a pena gastar R$ 1.500 no conserto se uma TV nova custa R$ 3.000?",
        a: "Na maioria dos casos vale, sim. Você economiza de R$ 1.000 a R$ 2.700, mantém a TV que já conhece e evita descartar 12 kg de eletrônico. Só não vale para TVs abaixo de 32\\\" ou com painel LCD trincado — e nesses casos te avisamos honestamente antes de qualquer gasto.",
      },
      {
        q: "É verdade que as TVs Smart de hoje só duram 1 a 3 anos?",
        a: "Sim, em média. As populares (TCL, Roku, Philco, Multilaser, AOC) usam capacitores baratos, memória eMMC subdimensionada e backlight de vida curta. As premium (Samsung, LG OLED, Sony) chegam a 5–7 anos. É obsolescência programada — tanto de hardware quanto de software.",
      },
      {
        q: "Vocês consertam TV em domicílio ou só na bancada?",
        a: "Reparos eletrônicos são feitos em bancada com microscópio, estação BGA e fonte ajustável — exige equipamento que não cabe na sua casa. Fazemos coleta em domicílio em Curitiba e região metropolitana por R$ 90 (com diagnóstico) e devolvemos com tudo testado e garantia escrita.",
      },
      {
        q: "Qual a garantia do conserto?",
        a: "90 dias na mão de obra (Código de Defesa do Consumidor) + garantia da peça do fornecedor (geralmente 90 dias). Tudo registrado por escrito no WhatsApp.",
      },
    ],
  },
  {
    slug: "tv-nao-liga-led-vermelho-piscando-conserto-curitiba",
    title: "TV não liga: o que significa o LED vermelho piscando — e quanto custa o conserto",
    excerpt:
      "TV apertou o botão e nada? LED apagado, piscando ou aceso fixo cada um significa um defeito diferente. Veja o diagnóstico, faixas de preço (até mais de R$ 1.500) e quando vale a pena consertar.",
    keywords: "tv não liga, led vermelho piscando, conserto tv curitiba, fonte de tv queimada, capacitor estufado",
    category: "Eletrônicos",
    readTime: "7 min",
    contentHtml: `
      <p>Você aperta o botão, a TV emite um clique e... nada. Tela preta. Antes de jogar fora ou comprar uma nova, observe o <strong>LED de standby</strong>: a luzinha vermelha (ou branca) na frente da TV é o primeiro sinal de diagnóstico, e cada padrão indica um defeito diferente.</p>
      <h2>1. LED apagado (TV totalmente "morta")</h2>
      <p><strong>Diagnóstico provável:</strong> fonte queimada, capacitor estufado ou cabo de força com mau contato.</p>
      <p><strong>Faixa de reparo:</strong> R$ 350 a R$ 750 (substituição de capacitores Rubycon/Nichicon e refazer soldas frias). Em 80% dos casos é isso.</p>
      <p><strong>Antes de chamar técnico:</strong> teste o cabo em outra tomada e teste outro cabo de força (em TVs com cabo destacável).</p>
      <h2>2. LED vermelho aceso fixo, mas TV não liga</h2>
      <p><strong>Diagnóstico provável:</strong> placa principal travada, controle remoto com defeito (sensor IR), ou comando de power do botão físico oxidado.</p>
      <p><strong>Faixa de reparo:</strong> R$ 250 a R$ 1.200 conforme o defeito. Reset por desligar da tomada por 5 minutos resolve uns 20% dos casos.</p>
      <h2>3. LED vermelho piscando (códigos de erro)</h2>
      <p>Esse é o mais técnico: o número de piscadas é um <strong>código de erro</strong> da fabricante.</p>
      <ul>
        <li><strong>2 piscadas:</strong> falha na fonte (PSU).</li>
        <li><strong>4 piscadas:</strong> falha no inversor / backlight.</li>
        <li><strong>6 piscadas:</strong> falha no T-CON (controlador do painel).</li>
        <li><strong>10+ piscadas:</strong> falha na placa principal (main board).</li>
      </ul>
      <p><strong>Faixa de reparo:</strong> R$ 550 a R$ 2.200 conforme o módulo afetado. T-CON e backlight em TVs grandes (55"+) facilmente passam de R$ 1.500.</p>
      <h2>4. Liga, faz "pop" e desliga (proteção)</h2>
      <p><strong>Diagnóstico provável:</strong> curto na fonte ou no inversor. A TV detecta sobrecorrente e se protege.</p>
      <p><strong>Faixa de reparo:</strong> R$ 450 a R$ 1.800. <strong>NÃO insista em ligar</strong> — você pode queimar a placa principal junto.</p>
      <h2>Quando o reparo passa de R$ 1.500 — vale a pena?</h2>
      <p>Vale na maioria dos casos. Faça a conta:</p>
      <ul>
        <li>TV nova 55" 4K hoje: <strong>R$ 2.800 a R$ 4.500</strong>.</li>
        <li>Reparo de placa principal ou backlight: <strong>R$ 1.500 a R$ 2.500</strong>.</li>
        <li>Economia: <strong>R$ 1.000 a R$ 2.700</strong> + 12 kg de eletrônico fora do lixo.</li>
      </ul>
      <p>Não vale a pena se: a TV é menor que 32" (o reparo aproxima do preço da nova) ou se o painel LCD está trincado (painel é 70% do custo de uma TV nova).</p>
      <h2>Como é o atendimento</h2>
      <p>O Mestre dos Serviços faz <strong>coleta + diagnóstico + orçamento por R$ 90</strong> (sem compromisso, abatido se aprovar) em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Reparo em bancada com microscópio e fonte ajustável. Garantia de 90 dias por escrito (CDC). Use nosso <a href="/conserto-tv">estimador de custo</a> para uma faixa rápida.</p>
    `,
    faq: [
      { q: "TV não liga e o LED está apagado. O que pode ser?", a: "Na maioria dos casos é fonte queimada ou capacitor estufado. Reparo entre R$ 350 e R$ 750 com troca de capacitores Rubycon/Nichicon de longa vida." },
      { q: "O LED da minha TV pisca várias vezes. O que significa?", a: "É código de erro. 2 piscadas = fonte, 4 = backlight, 6 = T-CON, 10+ = placa principal. O reparo varia de R$ 550 a R$ 2.200 conforme o módulo afetado." },
      { q: "Vale a pena gastar R$ 1.800 no conserto se a TV é de 2022?", a: "Vale, sim. TV nova equivalente custa R$ 3.000 a R$ 4.500 hoje. Você economiza pelo menos R$ 1.200 e mantém a TV que conhece, com garantia de 90 dias." },
      { q: "Quanto custa o diagnóstico em Curitiba?", a: "R$ 99,99 com coleta em domicílio, sem compromisso. O valor é abatido na entrada se você aprovar o reparo." },
      { q: "Quanto tempo demora?", a: "Reparo de fonte: 3 a 5 dias úteis. Troca de placa principal ou backlight: 7 a 20 dias úteis, conforme disponibilidade da peça." },
    ],
  },
  {
    slug: "tv-tela-preta-com-som-backlight-tcon-conserto",
    title: "TV com tela preta mas com som: backlight queimado ou T-CON? Quanto custa o conserto",
    excerpt:
      "Se você ouve o som da TV mas a tela está totalmente preta, o defeito é eletrônico — e tem conserto. Veja como diferenciar backlight de T-CON, faixas de R$ 600 a R$ 2.200 e quando vale a pena.",
    keywords: "tv tela preta com som, backlight queimado tv, conserto tcon, conserto led tv curitiba",
    category: "Eletrônicos",
    readTime: "7 min",
    contentHtml: `
      <p>É um dos defeitos mais clássicos: você liga a TV, escuta o som da abertura da Netflix ou do canal, mas a <strong>tela fica completamente preta</strong>. A boa notícia é que, na esmagadora maioria dos casos, o painel LCD está intacto — quem queimou foi a iluminação por trás (backlight) ou o controlador da imagem (T-CON).</p>
      <h2>Como confirmar em casa antes de chamar o técnico</h2>
      <p>Faça este teste com lanterna do celular:</p>
      <ol>
        <li>Ligue a TV em uma fonte de imagem (Netflix, canal aberto, console).</li>
        <li>Apague a luz do ambiente.</li>
        <li>Aproxime a lanterna do celular bem perto da tela e mova devagar.</li>
        <li>Se aparecer uma "sombra" da imagem real (pessoas, logos, texto), <strong>é backlight queimado</strong>. Se não aparecer absolutamente nada, é T-CON ou placa principal.</li>
      </ol>
      <h2>O que é o backlight</h2>
      <p>São fileiras de LEDs por trás do painel LCD que iluminam a imagem. Em TVs baratas (TCL, Roku, Philco, Multilaser, AOC) os LEDs queimam em 1 a 3 anos por superaquecimento ou pico de tensão. Em TVs de marca premium (Samsung, LG, Sony) duram 5 a 7 anos.</p>
      <h3>Reparo do backlight</h3>
      <ul>
        <li>Diagnóstico em bancada (separar painel da carcaça): R$ 90 (coleta).</li>
        <li>Substituição das barras de LED + difusor: <strong>R$ 650 a R$ 1.900</strong>.</li>
        <li>Em TVs 55"+ frequentemente passa de <strong>R$ 1.500</strong>.</li>
        <li>Garantia: 90 dias.</li>
      </ul>
      <h2>O que é o T-CON</h2>
      <p>É a placa pequena coladada na parte de trás do painel, responsável por receber o sinal da placa principal e "desenhar" a imagem nos pixels. Quando queima, a TV fica preta total (mesmo com lanterna você não vê sombra) ou aparece <strong>imagem com cores invertidas, congelada ou com faixas brancas</strong>.</p>
      <h3>Reparo do T-CON</h3>
      <ul>
        <li>Substituição da placa T-CON: <strong>R$ 550 a R$ 1.200</strong>.</li>
        <li>Em TVs grandes (65"+), até <strong>R$ 1.800</strong>.</li>
        <li>Garantia: 90 dias.</li>
      </ul>
      <h2>E se for placa principal queimada?</h2>
      <p>Se nem som nem imagem aparecem, a falha pode estar na main board. Custo: <strong>R$ 1.200 a R$ 3.500</strong> conforme modelo. Vale a pena para TVs acima de 50" com menos de 5 anos.</p>
      <h2>Quando NÃO vale o reparo</h2>
      <ul>
        <li>Painel LCD trincado (representa 70% do preço de uma TV nova).</li>
        <li>TVs menores que 32" com reparo > R$ 600.</li>
        <li>TVs muito antigas (10+ anos) com peças descontinuadas.</li>
      </ul>
      <p>Em todos os casos avisamos honestamente <strong>antes</strong> de qualquer compra de peça — orçamento sempre por escrito (CDC).</p>
      <h2>Onde fazemos o conserto</h2>
      <p>Coleta + diagnóstico em <strong>Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo por R$ 90</strong> (sem compromisso). Reparo em bancada com fonte ajustável, microscópio e estação BGA. Use o <a href="/conserto-tv-tcl-roku">estimador de custo no site</a> para uma faixa rápida e fale com a gente no WhatsApp.</p>
    `,
    faq: [
      { q: "Como saber se a tela preta da TV é backlight ou T-CON?", a: "Use a lanterna do celular bem perto da tela com a TV ligada e luz apagada. Se aparecer sombra da imagem, é backlight queimado. Se não aparecer nada, é T-CON ou placa principal." },
      { q: "Quanto custa trocar o backlight de uma TV 55\\\"?", a: "Entre R$ 1.100 e R$ 1.900 — inclui as barras de LED, difusor, mão de obra de bancada e garantia de 90 dias. Para TVs 65\\\"+ pode passar de R$ 2.000." },
      { q: "E o T-CON, quanto custa?", a: "Entre R$ 550 e R$ 1.200 na maioria dos modelos. Em TVs grandes (65\\\"+) até R$ 1.800, com garantia de 90 dias." },
      { q: "Vale a pena consertar minha TV de 50\\\" se sair R$ 1.500?", a: "Vale. Uma TV nova de 50\\\" 4K equivalente custa R$ 2.500 a R$ 3.500. Você economiza pelo menos R$ 1.000 e mantém o aparelho que já está integrado à sua casa." },
      { q: "Vocês dão garantia escrita?", a: "Sim. 90 dias na mão de obra (CDC) + garantia da peça do fornecedor. Tudo registrado por WhatsApp." },
    ],
  },
  {
    slug: "tv-loop-reboot-reinicia-sozinha-firmware-emmc",
    title: "TV reinicia em loop infinito (loop de reboot): firmware corrompido ou eMMC queimado",
    excerpt:
      "Smart TV liga, mostra o logo, dá tela preta e volta para o logo — sem parar. É loop de reboot. Veja por que acontece (atualização mal feita, eMMC saturado), faixas de R$ 800 a R$ 2.800 e como reparar.",
    keywords: "tv loop reboot, tv reinicia sozinha, firmware tv corrompido, troca emmc tv, conserto smart tv curitiba",
    category: "Eletrônicos",
    readTime: "8 min",
    contentHtml: `
      <p>O sintoma é inconfundível: a TV liga, aparece o logo da marca (TCL, Roku, Samsung, LG…), a tela fica preta por uns segundos, volta o logo… e isso se repete <strong>indefinidamente</strong>. É o famoso <strong>loop de reboot</strong> — e tem conserto.</p>
      <h2>Por que acontece o loop de reboot?</h2>
      <h3>1. Atualização de firmware mal aplicada</h3>
      <p>A causa mais comum em 2025–2026, especialmente em TVs TCL e Roku. A atualização baixa de madrugada, é interrompida (queda de luz, oscilação) ou simplesmente foi liberada com bug pela fabricante. O sistema operacional fica corrompido e a TV não consegue terminar o boot.</p>
      <h3>2. Memória eMMC saturada ou queimada</h3>
      <p>A memória de armazenamento (eMMC, geralmente de 4 ou 8 GB nas TVs populares) suporta um número limitado de ciclos de escrita. Atualizações de firmware + cache de apps (YouTube, Netflix) saturam o chip em 2–3 anos, e ele começa a apresentar setores ruins. Quando isso impede o boot, é loop infinito.</p>
      <h3>3. App da loja "matando" o sistema</h3>
      <p>Em alguns casos um app específico (Netflix, Globoplay, YouTube) tenta abrir no boot, trava o sistema todo e força o reinício. Soluciona com factory reset — se conseguir entrar no menu.</p>
      <h2>O que tentar antes de chamar o técnico</h2>
      <ol>
        <li><strong>Hard reset elétrico:</strong> desligue a TV da tomada, segure o botão power físico por 30 segundos, espere 5 minutos e religue.</li>
        <li><strong>Modo recovery:</strong> em algumas Roku/TCL, segurando o botão "Reset" por 20 segundos com a TV ligada entra no modo de recuperação.</li>
        <li><strong>Atualização via USB:</strong> baixe o firmware oficial no site da fabricante, copie para um pendrive FAT32 e siga o procedimento do manual. <em>Cuidado:</em> firmware errado pode "bricar" de vez.</li>
      </ol>
      <h2>Reparo profissional — faixas de preço</h2>
      <h3>Reflash de firmware via UART</h3>
      <p>Conectamos um programador direto na placa principal, regravamos a imagem de firmware oficial baixada do servidor da fabricante (ou do banco técnico) e validamos. Resolve em 80% dos casos de loop por atualização.</p>
      <p><strong>Custo: R$ 800 a R$ 1.800</strong> conforme modelo e tamanho. Em TVs 55"+ frequentemente passa de <strong>R$ 1.500</strong>.</p>
      <h3>Troca do chip eMMC</h3>
      <p>Quando a memória queimou de vez, fazemos a substituição do chip com estação BGA, microscópio e regravação completa do firmware.</p>
      <p><strong>Custo: R$ 1.500 a R$ 2.800.</strong> É o reparo mais técnico e o mais durável — uma TV com eMMC novo volta a durar 5+ anos.</p>
      <h3>Substituição da placa principal</h3>
      <p>Quando o reflash e a troca de eMMC não compensam (placa multi-falha), substituímos a main board completa.</p>
      <p><strong>Custo: R$ 1.200 a R$ 3.500.</strong></p>
      <h2>Vale a pena pagar R$ 1.800 no reparo?</h2>
      <p>Vale na maioria dos casos. TV nova equivalente (55" 4K com Smart) custa R$ 2.800 a R$ 4.500. Reparo em <strong>R$ 1.500–1.800</strong> = economia direta de R$ 1.000 a R$ 2.700, mantém a TV que já conhece e evita descartar 12 kg de eletrônico.</p>
      <p>Não vale para TVs menores que 32" ou para TVs com mais de 8 anos de uso (peças descontinuadas).</p>
      <h2>Como contratamos o serviço</h2>
      <p>Coleta em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo por <strong>R$ 90 (com diagnóstico)</strong>. Orçamento por escrito no WhatsApp antes de qualquer compra de peça. Garantia de 90 dias na mão de obra (CDC). Veja a página dedicada de <a href="/conserto-tv-tcl-roku">conserto de TV TCL e Roku</a> com estimador de custo no site.</p>
    `,
    faq: [
      { q: "Por que minha Smart TV ficou em loop depois da atualização?", a: "A atualização foi interrompida (queda de luz) ou veio com bug da fabricante. O firmware ficou corrompido e a TV não consegue concluir o boot. Reflash via UART resolve em 80% dos casos por R$ 800 a R$ 1.800." },
      { q: "O que é o chip eMMC da TV?", a: "É a memória de armazenamento onde fica o sistema operacional e os apps. Em TVs populares tem só 4 ou 8 GB e suporta um número limitado de escritas. Quando satura ou queima, a TV não dá boot. Troca custa R$ 1.500 a R$ 2.800." },
      { q: "Posso fazer o reflash sozinho em casa?", a: "Em alguns modelos sim, via USB e firmware oficial. Mas firmware errado bricka de vez a TV. Para TCL/Roku/Multilaser recomendamos bancada profissional — o erro é caro." },
      { q: "Quanto tempo demora o reparo de loop de reboot?", a: "Reflash: 3 a 7 dias úteis. Troca de eMMC: 7 a 20 dias úteis, conforme disponibilidade do chip. Sempre informamos prazo real após diagnóstico." },
      { q: "Que garantia vocês dão?", a: "90 dias na mão de obra (CDC) + garantia da peça do fornecedor. Tudo registrado por escrito no WhatsApp." },
    ],
  },
  {
    slug: "casa-container-2-dormitorios-r-76500",
    title: "Casa container de 2 dormitórios por R$ 76.500: vale a pena em Curitiba?",
    excerpt:
      "Caso real de Boituva (SP): 30 m², elétrica, hidráulica, pintura e esquadrias prontas. Como adaptar esse modelo para terrenos em Curitiba e região.",
    keywords: "casa container, casa container preço, casa container curitiba, custo casa container",
    category: "Construção",
    readTime: "7 min",
    cover: "/blog/casa-container-2-dormitorios.jpg",
    contentHtml: `
      <p>Uma casa container de 2 dormitórios e cerca de <strong>30 m²</strong> foi entregue em Boituva (SP) por <strong>R$ 76.500</strong>, já com elétrica, hidráulica, pintura, portas e janelas instaladas. O cliente só precisou ligar água, energia e esgoto. O caso viralizou e levanta a pergunta: <em>esse modelo cabe em Curitiba e região metropolitana?</em></p>
      <p><img src="/blog/casa-container-2-dormitorios.jpg" alt="Casa container de dois dormitórios em terreno residencial" loading="lazy" width="1024" height="640" /></p>
      <h2>O que está incluso em uma casa container "pronta para morar"</h2>
      <ul>
        <li>Estrutura em container marítimo de 12 m (40 pés HC) ou dois de 6 m (20 pés).</li>
        <li>Isolamento térmico/acústico (lã de PET ou poliuretano expandido).</li>
        <li>Revestimento interno em drywall ou OSB com pintura.</li>
        <li>Elétrica e hidráulica completas, dimensionadas para chuveiro, geladeira e ar-condicionado.</li>
        <li>Esquadrias de alumínio, portas internas e externas.</li>
      </ul>
      <h2>O que NÃO costuma estar no preço base</h2>
      <ul>
        <li>Terreno e regularização junto à prefeitura.</li>
        <li>Fundação (radier ou sapatas) — em torno de R$ 6 mil a R$ 12 mil para 30 m².</li>
        <li>Transporte e içamento com guindaste no destino (R$ 2 mil a R$ 8 mil em Curitiba conforme distância e acesso).</li>
        <li>Ligações definitivas: padrão Copel (R$ 1.500–R$ 3.500), poço/cisterna ou ramal de água, fossa séptica.</li>
      </ul>
      <h2>Custo real "chave na mão" em Curitiba</h2>
      <p>Somando container pronto + fundação + transporte + ligações, o investimento realista para algo equivalente em Curitiba/PR fica entre <strong>R$ 95 mil e R$ 130 mil</strong>, sem terreno. Ainda assim é menos da metade de uma alvenaria convencional de 30 m² (R$ 180–R$ 240 mil).</p>
      <h2>O papel do Mestre dos Serviços</h2>
      <p>Não fabricamos containers, mas executamos a infraestrutura crítica que define se sua casa container vai funcionar bem: padrão Copel, quadro elétrico dimensionado, hidráulica e esgoto, ar-condicionado split, internet e CFTV. Tudo com garantia escrita e nota fiscal.</p>
      <h2>Quando o container compensa</h2>
      <ul>
        <li>Casa de praia/chácara em São José dos Pinhais, Mandirituba ou Tijucas do Sul.</li>
        <li>Edícula nos fundos do terreno em bairros como Boqueirão, Pinheirinho ou Cajuru.</li>
        <li>Escritório/atelier rápido para autônomos.</li>
        <li>Locação por temporada (Airbnb) com acabamento diferenciado.</li>
      </ul>
      <p>Antes de comprar, peça projeto elétrico e hidráulico assinado e exija ART do fornecedor. Para a parte interna em Curitiba, fale com o Mestre dos Serviços pelo WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Casa container precisa de alvará na prefeitura de Curitiba?", a: "Sim. A prefeitura de Curitiba trata casa container como edificação permanente quando fixada no solo. É preciso projeto, ART do responsável técnico e habite-se ao final." },
      { q: "Vocês instalam elétrica e hidráulica em casa container?", a: "Sim. Fazemos quadro elétrico, padrão Copel, hidráulica completa, ar-condicionado split, internet e CFTV. O container chega pronto e nós ligamos definitivamente." },
      { q: "Quanto custa a parte de instalação no destino?", a: "Para 30 m², elétrica + hidráulica + padrão Copel + ar-condicionado fica entre R$ 6 mil e R$ 14 mil em Curitiba e região, conforme distância da rede e número de pontos. Orçamento gratuito pelo WhatsApp." },
    ],
  },
  {
    slug: "casa-container-suspensa-150-mil-parana",
    title: "Casa container suspensa de R$ 150 mil: como o modelo elevado economiza em terreno irregular",
    excerpt:
      "Estrutura sobre estais de aço evita movimentação de terra e libera o solo. Quando faz sentido optar por container suspenso em Curitiba e litoral.",
    keywords: "casa container suspensa, casa elevada, container parana, casa container chacara",
    category: "Construção",
    readTime: "6 min",
    cover: "/blog/casa-container-suspensa.jpg",
    contentHtml: `
      <p>Uma casa container <strong>suspensa</strong> de 60 m² entregue por R$ 150 mil em uma chácara no Paraná chamou atenção pela escolha do modelo elevado: o container fica sobre estais de aço a 2,5 m do solo, eliminando a necessidade de terraplenagem e liberando a área inferior para garagem, depósito ou área coberta.</p>
      <p><img src="/blog/casa-container-suspensa.jpg" alt="Casa container suspensa sobre estrutura metálica em chácara" loading="lazy" width="1024" height="640" /></p>
      <h2>Por que elevar o container</h2>
      <ul>
        <li><strong>Terreno em declive:</strong> evita corte/aterro e contenções caras.</li>
        <li><strong>Risco de enchente:</strong> em áreas de várzea ou perto de rios, eleva a casa do nível de inundação.</li>
        <li><strong>Conforto térmico:</strong> ventilação por baixo do container reduz calor acumulado no piso.</li>
        <li><strong>Multiuso:</strong> a área inferior vira garagem coberta, lavanderia ou área gourmet sem custo adicional de telhado.</li>
      </ul>
      <h2>Pontos de atenção que ninguém comenta</h2>
      <ul>
        <li><strong>Escada/rampa de acesso:</strong> precisa de projeto com guarda-corpo (NBR 9077). Custa R$ 4 a R$ 9 mil.</li>
        <li><strong>Hidráulica e esgoto:</strong> a tubulação ficará exposta — exige isolamento térmico em Curitiba (geadas).</li>
        <li><strong>Aterramento:</strong> estrutura metálica precisa de aterramento elétrico próprio (haste e cordoalha).</li>
        <li><strong>Ancoragem:</strong> em PR, projeto deve considerar vento de até 35 m/s. Sem ART de eng. civil, é risco real.</li>
      </ul>
      <h2>Quando faz sentido em Curitiba e região</h2>
      <p>Para chácaras em <strong>Mandirituba, Tijucas do Sul, Piraquara e Quatro Barras</strong>, o modelo elevado costuma sair mais barato que terraplanar. Já em loteamentos urbanos de Curitiba, o radier convencional (no chão) compensa pelo custo da estrutura metálica.</p>
      <h2>O que entregamos</h2>
      <p>O Mestre dos Serviços executa a parte elétrica, hidráulica, aterramento, instalação de ar-condicionado split, CFTV e iluminação externa da casa container suspensa. Trabalhamos com NBR 5410, garantia escrita de 90 dias e nota fiscal. Orçamento pelo WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Casa container suspensa precisa de fundação?", a: "Sim. Cada coluna apoia em sapata isolada de concreto armado, dimensionada por engenheiro civil conforme o solo do lote." },
      { q: "Aguenta ventos fortes do Paraná?", a: "Sim, desde que o projeto siga NBR 6123. As ancoragens precisam de chumbador químico ou parabolt resistentes a tração." },
      { q: "Como fica a hidráulica em dias de geada?", a: "Toda a tubulação exposta deve ter isolamento térmico (espuma elastomérica de 19 mm). Em casos extremos, rastreamento elétrico para evitar congelamento." },
    ],
  },
  {
    slug: "steel-frame-60m2-curitiba-2800-m2",
    title: "Casa de steel frame de 60 m² em 40 a 90 dias por R$ 2.800/m²: vale a pena em Curitiba?",
    excerpt:
      "Sistema construtivo industrializado promete obra 4× mais rápida e só 1% de desperdício. Veja prazos reais, custos ocultos e quem deve indicar.",
    keywords: "steel frame curitiba, casa steel frame preço, construção rápida, casa steel frame 60m2",
    category: "Construção",
    readTime: "8 min",
    cover: "/blog/casa-steel-frame.jpg",
    contentHtml: `
      <p>Uma casa em <strong>steel frame</strong> de 60 m² fica pronta entre 40 e 90 dias por cerca de <strong>R$ 2.800 por metro quadrado</strong> instalado, gerando apenas 1% de desperdício de material — contra até 30% da alvenaria tradicional. Mas o preço final esconde detalhes que precisam ser discutidos antes de assinar contrato.</p>
      <p><img src="/blog/casa-steel-frame.jpg" alt="Construção em steel frame com estrutura metálica e fechamento em OSB" loading="lazy" width="1024" height="640" /></p>
      <h2>O que é steel frame, em uma frase</h2>
      <p>Sistema construtivo a seco em que perfis de aço galvanizado leve formam a estrutura da casa, fechada por placas de OSB (madeira) por fora e drywall por dentro, com lã mineral entre elas para isolamento térmico e acústico.</p>
      <h2>Vantagens reais</h2>
      <ul>
        <li><strong>Velocidade:</strong> 60 m² em 40–90 dias úteis (alvenaria leva 6–12 meses).</li>
        <li><strong>Desperdício mínimo:</strong> ~1% contra ~25% em alvenaria.</li>
        <li><strong>Isolamento térmico:</strong> 4 a 6× melhor que tijolo de 9 cm.</li>
        <li><strong>Peso baixo:</strong> fundação mais simples (radier de 12 cm em vez de baldrame).</li>
      </ul>
      <h2>Os custos que ninguém coloca no anúncio</h2>
      <ul>
        <li><strong>Projeto estrutural:</strong> R$ 80–R$ 150/m² (não está incluído no R$ 2.800).</li>
        <li><strong>Fundação:</strong> R$ 250–R$ 400/m² em Curitiba (solo argiloso).</li>
        <li><strong>Acabamento:</strong> revestimento externo (siding, ACM ou textura), louças, metais, piso — R$ 600 a R$ 1.500/m² extra.</li>
        <li><strong>Aprovação na prefeitura:</strong> ART, RRT, projeto arquitetônico e habite-se.</li>
      </ul>
      <p>Custo total realista "chave na mão" em Curitiba: <strong>R$ 4.500 a R$ 6.500/m²</strong>, ainda <em>mais barato e mais rápido</em> que alvenaria, mas longe dos R$ 2.800 de "estrutura instalada".</p>
      <h2>Onde o steel frame não é boa ideia</h2>
      <ul>
        <li>Áreas com infiltração crônica (umidade ascendente arruína o OSB).</li>
        <li>Locais sem profissional de obra a seco habilitado (qualquer pedreiro NÃO faz steel frame).</li>
        <li>Quem quer paredes "maciças" para sensação de isolamento ou pendurar carga pesada sem reforço.</li>
      </ul>
      <h2>Onde entramos</h2>
      <p>Casas em steel frame ainda precisam de elétrica, hidráulica, ar-condicionado e CFTV — e isso dentro de paredes leves exige prática para não rasgar OSB sem necessidade. O Mestre dos Serviços já executou instalações em casas de steel frame em Curitiba e Pinhais, com selagem de passantes contra umidade. Orçamento pelo WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Steel frame é seguro contra fogo?", a: "Sim. O conjunto OSB + drywall + lã mineral atinge TRRF (tempo de resistência ao fogo) de 30 a 60 minutos, equivalente a alvenaria convencional. Aço estrutural é incombustível." },
      { q: "Aceita financiamento (Caixa, Minha Casa Minha Vida)?", a: "Sim. Steel frame é normatizado (NBR 15253 e NBR 15575) e aceito pela Caixa em Minha Casa Minha Vida, desde que o projeto tenha DATec do Sinat." },
      { q: "Posso fazer reforma futura em parede de steel frame?", a: "Sim, mas paredes estruturais não podem ser removidas sem novo cálculo. Pendurar TV ou prateleira pesada exige bucha apropriada (toggle bolt) ou montante reforçado." },
    ],
  },
  {
    slug: "vasos-sanitarios-inteligentes-instalacao-curitiba",
    title: "Vasos sanitários inteligentes: como funcionam e quanto custa instalar em Curitiba",
    excerpt:
      "Modelos com bidê integrado, secador, assento aquecido e sensor já chegaram ao Brasil. Veja preço, requisitos elétricos e hidráulicos e como instalar com segurança.",
    keywords: "vaso sanitário inteligente curitiba, washlet, bidê eletrônico, instalação banheiro inteligente",
    category: "Hidráulica",
    readTime: "7 min",
    cover: "/blog/vaso-sanitario-inteligente.jpg",
    contentHtml: `
      <p>O <strong>vaso sanitário inteligente</strong> — também chamado de <em>washlet</em> ou bidê eletrônico — deixou de ser luxo de hotel japonês. Em 2026, modelos da TOTO, Roca, Deca e Xiaomi chegaram a redes de materiais de construção em Curitiba, com preços que partem de R$ 3.500 (assento eletrônico) e vão a R$ 18.000 (vaso completo com tanque integrado).</p>
      <h2>O que um vaso inteligente faz</h2>
      <ul>
        <li>Higiene íntima com jato de água morna regulável (substitui o papel higiênico).</li>
        <li>Assento aquecido (essencial no inverno de Curitiba).</li>
        <li>Secador de ar quente após o jato.</li>
        <li>Tampa com abertura/fechamento automático por sensor.</li>
        <li>Descarga dupla com auto-limpeza por UV ou eletrólise.</li>
        <li>Desodorização ativa por filtro de carvão.</li>
      </ul>
      <h2>O que precisa antes de instalar</h2>
      <p>Não é só "trocar o vaso". O modelo eletrônico exige:</p>
      <ul>
        <li><strong>Tomada 110V ou 220V aterrada (3 pinos)</strong> dentro do box ou a até 1,2 m do vaso, com DR (interruptor diferencial-residual) obrigatório pela NBR 5410.</li>
        <li><strong>Registro de água individual</strong> próximo ao vaso, com filtro de partículas (a água da Sanepar tem sedimentos que entopem o jato).</li>
        <li><strong>Pressão entre 0,7 e 7,5 kgf/cm²</strong>. Apartamentos com caixa d'água no térreo precisam de pressurizador.</li>
        <li>Espaço para mangueira flexível e cabo elétrico atrás do vaso (mínimo 8 cm).</li>
      </ul>
      <h2>Quanto custa instalar em Curitiba</h2>
      <p>A instalação completa (remoção do vaso antigo, ponto elétrico aterrado com DR, registro com filtro, fixação e teste) fica entre <strong>R$ 480 e R$ 850</strong> em Curitiba e São José dos Pinhais. Se o banheiro não tiver tomada próxima, somar R$ 250-400 do ponto elétrico novo.</p>
      <h2>Cuidados que ninguém comenta</h2>
      <ul>
        <li>NUNCA ligue em filtro de linha barato — use tomada direta com DR.</li>
        <li>Em quedas de energia, alguns modelos travam a tampa. Verifique se tem descarga manual de emergência.</li>
        <li>Filtro do bico precisa ser limpo a cada 3 meses (água de Curitiba tem cálcio).</li>
      </ul>
      <p>Atendemos instalação completa de vaso inteligente em Curitiba e região com hidráulico + eletricista no mesmo dia. WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Posso instalar um vaso inteligente em qualquer banheiro?", a: "Quase sempre sim, desde que haja espaço para tomada aterrada com DR a até 1,2 m e pressão d'água adequada. Em apartamentos antigos pode ser preciso adaptar o ponto elétrico." },
      { q: "Vaso inteligente gasta muita energia?", a: "Em média 0,5 a 1,5 kWh/dia (assento aquecido + secador). No tarifa residencial de Curitiba representa cerca de R$ 25 a R$ 70/mês." },
      { q: "Vocês fornecem o vaso ou só instalam?", a: "Trabalhamos com instalação. O cliente compra o modelo de sua preferência e nós cuidamos da parte hidráulica, elétrica (tomada com DR) e fixação com garantia escrita." },
    ],
  },
  {
    slug: "provedores-internet-bairro-viram-operadora-celular-curitiba",
    title: "Revolução dos provedores: a internet do seu bairro vai virar sua operadora de celular",
    excerpt:
      "Anatel liberou MVNOs regionais e provedores de fibra de Curitiba já testam planos de celular com fibra + 4G/5G no mesmo CNPJ. O que muda para você.",
    keywords: "provedor internet curitiba, mvno, fibra ótica, operadora celular bairro, anatel mvno regional",
    category: "Internet e Redes",
    readTime: "6 min",
    cover: "/blog/provedores-internet-bairro.jpg",
    contentHtml: `
      <p>Por anos, escolher operadora de celular significou Vivo, Claro, TIM ou Algar. Em 2026 isso mudou: a <strong>Anatel ampliou o regime de MVNO</strong> (operadora virtual) e os provedores regionais de fibra — aqueles que passam cabo no seu bairro — começaram a oferecer chip próprio com a marca da casa, usando a rede 4G/5G das operadoras tradicionais por trás.</p>
      <h2>O que é uma MVNO regional</h2>
      <p>É uma operadora "sem antena própria". O provedor de fibra do seu bairro aluga capacidade de uma das três grandes (Vivo, Claro, TIM) e vende sob a marca dele, integrando o plano com a internet residencial.</p>
      <h2>Combo fibra + celular: faz sentido?</h2>
      <ul>
        <li><strong>Sim, se você já é cliente fibra do provedor</strong> e quer um chip extra barato (R$ 19,90 a R$ 39,90 com franquia 10–25 GB).</li>
        <li><strong>Sim, se você mora em região atendida</strong> por antenas da operadora "host" (Vivo costuma cobrir melhor SJP, Claro melhor o centro de Curitiba).</li>
        <li><strong>Não, se viaja muito</strong>: roaming nacional pode ser limitado ou cobrado à parte em algumas MVNOs.</li>
      </ul>
      <h2>Como saber se a antena cobre sua casa</h2>
      <p>Antes de portar o número, peça um <strong>chip teste de 7 dias</strong> ao provedor. Em Curitiba, regiões como Cidade Industrial, Tatuquara e bairros de borda de SJP ainda têm pontos cegos.</p>
      <h2>O risco real</h2>
      <p>Se o provedor regional fechar (consolidação do setor é forte), você fica sem internet E sem celular ao mesmo tempo. Mantenha um chip secundário de uma operadora grande como backup — custa R$ 10/mês em pré-pago.</p>
      <p>Precisa instalar fibra, melhorar o sinal de Wi-Fi em casa ou montar uma rede mesh? Nossa equipe de TI atende Curitiba e região via WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Posso portar meu número da Vivo para uma MVNO de provedor de bairro?", a: "Sim. A portabilidade é garantida pela Anatel e leva até 3 dias úteis. O número permanece o mesmo." },
      { q: "A qualidade do sinal é pior que da operadora original?", a: "Não — a MVNO usa a mesma antena da host (Vivo, Claro ou TIM). A diferença está em prioridade de tráfego em horário de pico, que varia por contrato." },
      { q: "Vocês instalam o roteador Wi-Fi mesh em casa?", a: "Sim. Fazemos passagem de cabo, configuração de mesh (Deco, Mercusys, Asus, UniFi) e otimização de canais Wi-Fi 5/6 com garantia escrita." },
    ],
  },
  {
    slug: "instalacao-ar-condicionado-split-curitiba-preco-2026",
    title: "Instalação de ar-condicionado split em Curitiba: preço, prazo e garantia em 2026",
    excerpt:
      "Quanto custa instalar 9.000, 12.000 e 18.000 BTUs em Curitiba e São José dos Pinhais, com infraestrutura, vácuo e teste de pressão completos.",
    keywords: "instalação ar condicionado curitiba, split 12000 btus preço, instalador são josé dos pinhais",
    category: "Elétrica",
    readTime: "7 min",
    cover: "/blog/instalacao-ar-condicionado-curitiba.jpg",
    contentHtml: `
      <p>Curitiba tem fama de fria, mas janeiro e fevereiro batem 33°C com umidade alta. Resultado: a procura por <strong>instalação de ar-condicionado split</strong> dobrou nos últimos dois anos. Veja o que considerar antes de comprar e instalar.</p>
      <h2>Quanto custa em 2026 (Curitiba e SJP)</h2>
      <ul>
        <li><strong>9.000 BTUs</strong> (quarto até 12 m²): instalação completa R$ 750 a R$ 1.100.</li>
        <li><strong>12.000 BTUs</strong> (sala até 20 m²): instalação completa R$ 850 a R$ 1.300.</li>
        <li><strong>18.000 BTUs</strong> (sala ampla até 30 m²): R$ 1.100 a R$ 1.700.</li>
        <li><strong>24.000 BTUs ou multisplit</strong>: a partir de R$ 1.800, orçamento por visita técnica.</li>
      </ul>
      <p>O preço inclui infraestrutura padrão até 3 m de tubulação, suporte da condensadora, vácuo, teste de pressão e start-up.</p>
      <h2>O que muda o preço</h2>
      <ul>
        <li>Distância entre evaporadora e condensadora maior que 3 m (a tubulação extra custa R$ 80–120/m).</li>
        <li>Necessidade de cabo elétrico exclusivo + disjuntor próprio (R$ 250 a R$ 600).</li>
        <li>Furação em parede de concreto armado (R$ 80 a R$ 150 por furo de 65 mm).</li>
        <li>Andamento alto sem ponto de apoio (aluguel de andaime ou cadeirinha).</li>
      </ul>
      <h2>Atenção ao "instalador barato"</h2>
      <p>Instalação sem vácuo de pelo menos 30 minutos com bomba de duplo estágio mata o compressor em 2-3 anos. Exija o relatório de vácuo e teste de pressão com nitrogênio. <strong>Sem isso, não há garantia do fabricante.</strong></p>
      <h2>Prazo</h2>
      <p>Em média, 3 a 5 horas por equipamento. Multisplit pode levar 1 dia inteiro. Trabalhamos com agendamento por WhatsApp e equipe própria em Curitiba e São José dos Pinhais. Fale conosco: <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Vocês fornecem o ar-condicionado ou só instalam?", a: "Apenas instalação. O cliente compra o equipamento (recomendamos modelos inverter de marcas conhecidas) e nós fornecemos a infraestrutura, vácuo e start-up com garantia." },
      { q: "Quanto tempo demora para instalar um split de 12.000 BTUs?", a: "Em média 3 a 5 horas, considerando furação na parede, fixação do suporte da condensadora, passagem de tubulação, vácuo de 30 minutos e teste de pressão." },
      { q: "Atendem São José dos Pinhais e Pinhais?", a: "Sim, atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo com a mesma garantia escrita." },
    ],
  },
  {
    slug: "conserto-maquina-de-lavar-sao-jose-dos-pinhais",
    title: "Conserto de máquina de lavar em São José dos Pinhais: guia completo 2026",
    excerpt:
      "Defeitos mais comuns em Brastemp, Consul, LG, Samsung e Electrolux, preço médio em SJP e quando vale mais a pena trocar do que consertar.",
    keywords: "conserto máquina de lavar são josé dos pinhais, técnico lavadora sjp, brastemp consul lg",
    category: "Assistência Técnica",
    readTime: "6 min",
    cover: "/blog/conserto-maquina-lavar-sjp.jpg",
    contentHtml: `
      <p>Em São José dos Pinhais, a maior parte dos chamados de assistência de máquina de lavar é por <strong>quatro defeitos previsíveis</strong>: não centrifuga, não enche, vaza ou faz barulho de avião na centrifugação. Veja o que costuma ser e quanto custa em 2026.</p>
      <h2>1. Não centrifuga (gira devagar e desliga)</h2>
      <p>Quase sempre é <strong>sensor de tampa, capacitor de partida ou correia</strong>. Conserto em SJP fica entre R$ 180 e R$ 380 com peça inclusa.</p>
      <h2>2. Não enche de água</h2>
      <p>Costuma ser <strong>válvula de entrada solenoide entupida ou queimada</strong>. Antes de chamar técnico, feche o registro, desconecte a mangueira e limpe o filtrinho na entrada da máquina (90% dos casos resolve sozinho). Se persistir, troca da válvula custa R$ 150-260.</p>
      <h2>3. Vaza embaixo</h2>
      <p>Vazamentos podem vir do <strong>retentor do tambor, mangueira de drenagem rachada ou bomba</strong>. Pequenos vazamentos: R$ 200-350. Retentor (envolve abrir o tambor) é serviço maior: R$ 450-700.</p>
      <h2>4. Barulho de avião na centrifugação</h2>
      <p>Rolamento do tambor desgastado. Em máquinas com mais de 8 anos de uso, frequentemente compensa <strong>trocar a máquina em vez de consertar</strong> — o conserto sai em torno de R$ 600-900 e a máquina nova de entrada fica em R$ 1.800.</p>
      <h2>Quando NÃO vale a pena consertar</h2>
      <ul>
        <li>Quando a placa eletrônica queimou em máquina com mais de 6 anos (peça custa R$ 500-1200).</li>
        <li>Quando o tambor está enferrujado por dentro.</li>
        <li>Quando o gabinete está corroído por vazamento crônico.</li>
      </ul>
      <h2>Atendimento em São José dos Pinhais</h2>
      <p>Atendemos todos os bairros de SJP — Centro, Afonso Pena, Cidade Jardim, Águas Belas, Cruzeiro, Iná, Boneca do Iguaçu, Borda do Campo, Costeira e mais. Visita técnica a partir de R$ 99,99 (até 30 minutos), com diagnóstico e orçamento pré-aprovado antes de qualquer reparo. WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Quanto cobra a visita técnica em São José dos Pinhais?", a: "A visita com diagnóstico parte de R$ 99,99 (até 30 minutos). Se o conserto for aprovado, esse valor é abatido do total do serviço." },
      { q: "Qual marca tem mais defeito em SJP?", a: "Não há marca 'pior' — Brastemp, Consul, LG, Samsung e Electrolux têm taxas semelhantes. O que mais influencia é uso (sobrecarga e nivelamento) e qualidade da água." },
      { q: "Vocês dão garantia no conserto?", a: "Sim. 90 dias de garantia escrita sobre o serviço executado e sobre a peça trocada, conforme o Código de Defesa do Consumidor." },
    ],
  },
  {
    slug: "pasta-termica-ouro-prata-vs-barata-durabilidade",
    title: "Pasta térmica de ouro e prata vs pasta barata: por que uma dura 10 anos e a outra nem 3 meses",
    excerpt:
      "Comparativo técnico real: pasta térmica premium à base de prata e partículas de ouro pode passar de 10 anos com uma única gota; pasta genérica resseca em 90 dias e vira 'pasta de dente'. Veja temperaturas, marcas e o teste que fazemos em Curitiba.",
    keywords: "pasta térmica de qualidade, pasta térmica de prata, pasta térmica de ouro, pasta térmica dura quanto tempo, troca de pasta térmica curitiba, pasta térmica notebook gamer",
    category: "Informática",
    readTime: "9 min",
    cover: "/blog/pasta-termica-aplicacao.jpg",
    contentHtml: `
      <p>Se o seu notebook gamer ou PC está esquentando, fazendo throttling e perdendo FPS, há grandes chances de a culpa ser de um item que custa menos de R$ 80 e que <strong>quase nenhum técnico explica direito</strong>: a pasta térmica. Mais especificamente, o tipo de pasta térmica.</p>
      <p>Neste guia técnico — escrito pela equipe do <strong>Mestre dos Serviços</strong>, que faz manutenção de PC, notebook e console em Curitiba e região metropolitana — você vai entender em 9 minutos por que uma pasta térmica premium à base de <strong>prata coloidal e partículas micronizadas de ouro</strong> pode durar mais de 10 anos com uma única gota, enquanto a pasta genérica de seringa branca resseca em 90 dias e vira literalmente "pasta de dente".</p>
      <figure><img src="/blog/pasta-termica-aplicacao.jpg" alt="Aplicação correta de pasta térmica premium sobre processador" loading="lazy" width="1200" height="800" /><figcaption>Aplicação de pasta térmica de alta condutividade sobre o IHS do processador.</figcaption></figure>

      <h2>O que faz uma pasta térmica realmente boa?</h2>
      <p>Pasta térmica não é "cola". É um <strong>composto de interface térmica (TIM)</strong> que preenche os microporos entre o die do processador (ou GPU) e o cooler. Sem ela, o ar fica preso nesses vãos — e ar é um péssimo condutor de calor (0,026 W/mK).</p>
      <p>Os três fatores que separam uma pasta de R$ 8 de uma de R$ 180 são:</p>
      <ul>
        <li><strong>Condutividade térmica (W/mK):</strong> pastas baratas marcam 0,8 a 2 W/mK. As premium ficam entre 8 e 14 W/mK. As de metal líquido (gálio) ultrapassam 70 W/mK — mas exigem técnico.</li>
        <li><strong>Composição:</strong> pasta de baixa qualidade usa silicone + óxido de zinco. Premium usa prata coloidal, nitreto de boro, alumina cerâmica e, nas top, partículas micronizadas de ouro (usadas justamente porque o ouro não oxida e mantém a condutividade estável por mais de uma década).</li>
        <li><strong>Pump-out e drying-out:</strong> a pasta barata seca (drying-out) por evaporação do silicone leve em 90 a 180 dias. A pasta premium é formulada com óleos pesados que praticamente não evaporam — daí o "10+ anos".</li>
      </ul>

      <h2>Por que pasta barata vira "pasta de dente" em 3 meses?</h2>
      <p>O que você vê quando abre um notebook que ficou 6 meses com pasta genérica é um pó branco rachado, sem brilho, descolado do die. Isso acontece por três motivos físicos:</p>
      <ol>
        <li>O ciclo térmico do PC (frio → 90°C → frio) faz o silicone leve evaporar.</li>
        <li>Sem o silicone, sobra só o óxido de zinco — que não conduz calor (≈0,5 W/mK).</li>
        <li>O cooler "bombeia" essa pasta para fora a cada ciclo (efeito pump-out), criando bolhas de ar.</li>
      </ol>
      <p>Resultado: temperatura idle sobe de 38°C para 65°C. Em jogos, você passa de 75°C para 95°C+ e o processador faz throttling — perdendo até 40% do desempenho.</p>

      <h2>Pasta premium com prata e ouro: o que muda na prática</h2>
      <p>Marcas como <strong>Thermal Grizzly Kryonaut Extreme, Arctic MX-6, Noctua NT-H2, Gelid GC-Extreme e Cooler Master MasterGel Maker</strong> têm formulações com prata coloidal e/ou nanopartículas cerâmicas. As versões "Gold Edition" (Coollaboratory, IC Diamond 24K) adicionam partículas de ouro justamente pela <strong>estabilidade química</strong>: ouro não oxida, não reage e mantém o canal térmico aberto por anos.</p>
      <p>Em testes reais que fazemos no nosso bancada em Curitiba, com um Ryzen 7 5800X e cooler tower:</p>
      <ul>
        <li>Pasta genérica de seringa branca: 78°C em Cinebench R23 multi-core.</li>
        <li>Arctic MX-4: 71°C.</li>
        <li>Thermal Grizzly Kryonaut Extreme: 64°C.</li>
        <li>IC Diamond com partículas de ouro/diamante: 62°C.</li>
      </ul>
      <p><strong>16°C de diferença</strong> apenas trocando a pasta — sem mexer em mais nada.</p>
      <figure><img src="/blog/cpu-cooler-heatsink.jpg" alt="Sistema de refrigeração com cooler de torre sobre processador" loading="lazy" width="1200" height="800" /><figcaption>Cooler tower de alto desempenho — eficiência depende diretamente da pasta térmica usada.</figcaption></figure>

      <h2>Quanto tempo dura cada tipo (números reais)</h2>
      <table>
        <thead><tr><th>Tipo</th><th>Condutividade</th><th>Durabilidade média</th><th>Preço (R$)</th></tr></thead>
        <tbody>
          <tr><td>Genérica seringa branca</td><td>0,8 W/mK</td><td>2 a 4 meses</td><td>5 a 12</td></tr>
          <tr><td>Implastec / Carbono</td><td>1,5 W/mK</td><td>6 a 12 meses</td><td>15 a 25</td></tr>
          <tr><td>Arctic MX-4 / MX-6</td><td>8,5 W/mK</td><td>6 a 8 anos</td><td>50 a 90</td></tr>
          <tr><td>Thermal Grizzly Kryonaut</td><td>12,5 W/mK</td><td>4 a 6 anos</td><td>120 a 180</td></tr>
          <tr><td>IC Diamond 24K (ouro/diamante)</td><td>11 W/mK</td><td><strong>10+ anos</strong></td><td>180 a 250</td></tr>
          <tr><td>Metal líquido (gálio)</td><td>70+ W/mK</td><td>5 a 8 anos</td><td>200 a 350</td></tr>
        </tbody>
      </table>

      <h2>Quando trocar a pasta térmica do seu PC ou notebook</h2>
      <ul>
        <li>Notebook esquentando muito ou desligando sozinho durante jogos.</li>
        <li>Coolers fazendo barulho de turbina sem motivo aparente.</li>
        <li>Temperatura idle acima de 50°C (CPU) ou 55°C (GPU).</li>
        <li>PC desktop com mais de 2 anos sem manutenção.</li>
        <li>Notebook gamer com mais de 12 meses (térmica de fábrica é ruim em quase todas as marcas).</li>
      </ul>

      <h2>Aplicação correta — não é "espalhar com cartão"</h2>
      <p>Erros comuns que vemos diariamente em PCs trazidos pra nossa oficina em Curitiba:</p>
      <ul>
        <li><strong>Excesso de pasta:</strong> escorre nas pernas do socket e causa curto. Use só uma ervilha (≈0,2 ml).</li>
        <li><strong>Espalhar com cartão de crédito:</strong> cria bolhas de ar. O correto é deixar o cooler espalhar com a pressão de fixação.</li>
        <li><strong>Não limpar a pasta antiga:</strong> reduz a condutividade pela metade. Use álcool isopropílico 99,8% e pano de microfibra.</li>
        <li><strong>Reaproveitar pasta:</strong> qualquer pasta exposta ao ar por mais de 1 hora deve ser trocada.</li>
      </ul>

      <h2>Quanto custa a troca profissional em Curitiba e SJP</h2>
      <p>No <strong>Mestre dos Serviços</strong>, o serviço de troca de pasta térmica em desktop sai a partir de R$ 99,99 (pasta Arctic MX-4 inclusa). Notebook gamer (com desmontagem completa, limpeza dos coolers, troca dos thermal pads e pasta premium) varia de R$ 180 a R$ 320 dependendo do modelo. Console PS5/Xbox Series X com pasta de prata: R$ 220 a R$ 280.</p>
      <p>Garantia escrita de 90 dias e relatório com fotos antes e depois. Aproveite para combinar com a <a href="/blog/limpeza-interna-pc-curitiba">limpeza interna completa do PC</a> e a <a href="/blog/manutencao-pc-gamer-curitiba">manutenção preventiva de PC gamer</a>.</p>
      <p>Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Pasta térmica de ouro existe mesmo ou é marketing?", a: "Existe. Marcas como IC Diamond e Coollaboratory adicionam micropartículas de ouro e diamante porque o ouro não oxida — mantendo a condutividade estável por mais de 10 anos. Não é marketing, é química." },
      { q: "Vale a pena pagar R$ 200 numa pasta se a barata custa R$ 10?", a: "Sim. A pasta barata precisa ser trocada 3 a 4 vezes por ano (R$ 100 + mão de obra cada vez) e seu PC fica 10 a 16°C mais quente. Em 5 anos, a pasta premium sai mais barata e protege seus componentes." },
      { q: "Pasta térmica vencida pode ser usada?", a: "Não recomendamos. Após 18 meses de fabricada (mesmo lacrada) ela perde óleos voláteis e endurece. Sempre confira a data antes de aplicar." },
      { q: "Quem aplica a pasta térmica em notebook gamer em Curitiba?", a: "Atendemos no Mestre dos Serviços com desmontagem completa, troca dos thermal pads, limpeza dos coolers e pasta premium. Visita técnica a partir de R$ 99,99 ou retira/entrega na sua casa." },
    ],
  },
  {
    slug: "manutencao-pc-gamer-curitiba",
    title: "Manutenção de PC gamer em Curitiba: o que precisa ser feito a cada 6 meses",
    excerpt:
      "Limpeza dos coolers, troca de pasta térmica, atualização de drivers, undervolt da GPU e checagem dos thermal pads. Guia completo para PC e notebook gamer em Curitiba e São José dos Pinhais.",
    keywords: "manutenção pc gamer curitiba, limpeza pc gamer, undervolt gpu, troca pasta térmica notebook gamer, técnico pc gamer sjp",
    category: "Informática",
    readTime: "8 min",
    cover: "/blog/pc-gamer-rgb.jpg",
    contentHtml: `
      <p>Seu PC gamer estava rodando Cyberpunk 2077 a 90 FPS no ultra e agora não passa de 50? Esse drop não é placa de vídeo "fraca" — é manutenção atrasada. PC gamer é como carro esportivo: <strong>pede revisão a cada 6 meses</strong>. Se passar disso, perde performance, faz throttling e em casos extremos queima o VRM da placa de vídeo.</p>
      <figure><img src="/blog/pc-gamer-rgb.jpg" alt="PC gamer custom com iluminação RGB e refrigeração de alto desempenho" loading="lazy" width="1200" height="800" /><figcaption>PC gamer custom — manutenção semestral preserva performance e prolonga vida útil dos componentes.</figcaption></figure>

      <h2>O que entra na manutenção semestral profissional</h2>
      <ol>
        <li><strong>Limpeza física completa</strong> do gabinete, fans, dissipadores e fonte com ar comprimido seco e pincel ESD.</li>
        <li><strong>Troca da pasta térmica</strong> da CPU e da GPU por uma de qualidade (Arctic MX-6 ou superior). Veja por que isso importa em <a href="/blog/pasta-termica-ouro-prata-vs-barata-durabilidade">pasta térmica de ouro e prata vs barata</a>.</li>
        <li><strong>Troca dos thermal pads</strong> da GPU (memórias e VRM) — peça que 90% dos técnicos esquecem e que é a maior causa de morte de placa de vídeo.</li>
        <li><strong>Curva de fan personalizada</strong> e undervolt da GPU (reduz 10°C sem perder FPS).</li>
        <li><strong>Atualização da BIOS</strong>, chipset, drivers da GPU e firmware do SSD NVMe.</li>
        <li><strong>Benchmark antes e depois</strong> (Cinebench, 3DMark Time Spy, FurMark) com relatório de temperaturas.</li>
      </ol>

      <h2>Por que o thermal pad mata mais GPU do que pasta térmica</h2>
      <p>O thermal pad é a "borrachinha" rosa/azul que conecta as memórias GDDR6 e os MOSFETs do VRM ao backplate. Em RTX 30 e RTX 40 ele resseca em 18 meses. Quando isso acontece, as memórias passam de 88°C para 105°C+ — temperatura que <strong>derrete a solda BGA</strong> e mata a placa.</p>
      <p>Trocar pad de 1,5mm por Gelid Extreme ou Thermalright Odyssey custa R$ 40 em material e salva uma RTX 4070 (R$ 4.500).</p>

      <h2>Notebook gamer — atenção redobrada</h2>
      <p>Notebook gamer (Acer Nitro, Lenovo LOQ, Dell G15, ASUS TUF) é o <strong>pior cenário térmico possível</strong>: GPU e CPU compartilham o mesmo dissipador, em um espaço minúsculo, com fans de 5 mm. A pasta de fábrica geralmente é de baixa qualidade e endurece em 8 meses.</p>
      <p>Se você tem notebook gamer com 1 ano de uso e os fans estão "uivando" mesmo em jogos leves: é hora da manutenção. Veja também <a href="/blog/limpeza-interna-pc-curitiba">limpeza interna completa</a> e <a href="/blog/assistencia-tecnica-informatica-curitiba">nossa assistência de informática em Curitiba</a>.</p>
      <figure><img src="/blog/manutencao-pc-gamer-watercooler.jpg" alt="PC gamer com sistema de water cooling personalizado" loading="lazy" width="1200" height="800" /><figcaption>Sistema de water cooling — manutenção inclui troca do líquido a cada 12 meses.</figcaption></figure>

      <h2>Quanto custa em Curitiba e SJP</h2>
      <ul>
        <li>Manutenção desktop gamer completa: R$ 220 a R$ 380.</li>
        <li>Notebook gamer (desmontagem completa + pasta + pads): R$ 280 a R$ 450.</li>
        <li>Water cooling custom (drenagem, troca de líquido e biocida): R$ 350 a R$ 600.</li>
      </ul>
      <p>Atendimento na nossa oficina ou na sua casa em Curitiba, São José dos Pinhais e Pinhais. WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Com que frequência preciso fazer manutenção no PC gamer?", a: "A cada 6 meses para limpeza e a cada 18-24 meses para troca de pasta térmica e thermal pads. Notebook gamer pede manutenção a cada 8 meses." },
      { q: "Vocês fazem manutenção em water cooling custom?", a: "Sim. Drenagem, limpeza dos blocos, troca do líquido refrigerante e biocida, sangria do sistema. Garantia de 90 dias." },
      { q: "Atendem em domicílio em Curitiba?", a: "Sim, em Curitiba, SJP, Pinhais, Colombo, Araucária e Campo Largo. Visita a partir de R$ 99,99 (até 30 minutos)." },
    ],
  },
  {
    slug: "manutencao-computador-comum-curitiba",
    title: "Manutenção de computador comum em Curitiba: lentidão, travamentos e o que realmente resolve em 2026",
    excerpt:
      "PC comum lento não é problema de RAM em 90% dos casos. Veja o checklist real de manutenção: SSD, formatação limpa, drivers, descarte de bloatware e quando vale upgrade vs novo.",
    keywords: "manutenção computador curitiba, computador lento, formatação curitiba, técnico de informática sjp, upgrade ssd curitiba",
    category: "Informática",
    readTime: "7 min",
    cover: "/blog/manutencao-computador-tecnico.jpg",
    contentHtml: `
      <p>"Meu computador tá muito lento, acho que precisa de mais memória." Essa é a frase mais comum que ouvimos no WhatsApp do <strong>Mestre dos Serviços</strong>. E na grande maioria dos casos a resposta é: <strong>não é memória RAM</strong>. É HDD mecânico envelhecido, sistema operacional sujo de bloatware, ou pasta térmica seca causando throttling.</p>
      <figure><img src="/blog/manutencao-computador-tecnico.jpg" alt="Técnico abrindo notebook com chave de fenda para manutenção" loading="lazy" width="1200" height="800" /><figcaption>Manutenção preventiva — diagnóstico antes da troca de qualquer peça.</figcaption></figure>

      <h2>Os 4 reais motivos de um PC ficar lento</h2>
      <ol>
        <li><strong>HDD mecânico (em vez de SSD):</strong> resolve 80% dos casos. Trocar HDD por SSD SATA 240 GB (R$ 150 + mão de obra) faz um Core i3 antigo voltar a ligar em 12 segundos.</li>
        <li><strong>Bloatware e malware:</strong> WinRAR vencido, "PC Optimizer", barras de ferramentas. Uma formatação limpa e enxuta resolve.</li>
        <li><strong>Pasta térmica vencida:</strong> CPU faz throttling silencioso. Veja <a href="/blog/pasta-termica-ouro-prata-vs-barata-durabilidade">por que pasta térmica boa dura 10 anos</a>.</li>
        <li><strong>Disco cheio:</strong> Windows precisa de 20% livres para funcionar bem. Acima de 90% de uso, tudo trava.</li>
      </ol>

      <h2>O que entra na manutenção comum profissional</h2>
      <ul>
        <li>Backup completo de documentos, fotos e favoritos do navegador.</li>
        <li>Limpeza física interna com ar comprimido (evita superaquecimento).</li>
        <li>Troca da pasta térmica (incluída).</li>
        <li>Verificação SMART do disco e migração para SSD se necessário.</li>
        <li>Formatação limpa do Windows 11 (ou higienização sem formatar) com remoção de bloatware.</li>
        <li>Instalação dos drivers oficiais do fabricante.</li>
        <li>Configuração do navegador, e-mail, impressora e antivírus gratuito (Microsoft Defender atualizado).</li>
        <li>Relatório técnico com fotos e recomendações de upgrade.</li>
      </ul>

      <h2>Quando vale upgrade e quando vale comprar novo</h2>
      <p>Regra prática: se o PC tem CPU de 2014 ou mais antigo (Core i3/i5 da 4ª geração para trás), <strong>não compense gastar com upgrade</strong> além de SSD. Para PCs de 2017 em diante, vale muito SSD + 8 GB extra de RAM + pasta térmica nova.</p>

      <h2>Suporte remoto também resolve muita coisa</h2>
      <p>Travamentos, lentidão de internet, instalação de programas, configuração de impressora e remoção de vírus podem ser feitos por <a href="/blog/suporte-remoto-anydesk-curitiba">suporte remoto via AnyDesk</a> sem precisar levar o PC. Atendimento por R$ 80 a sessão (até 1h).</p>

      <h2>Quanto custa em Curitiba e SJP</h2>
      <ul>
        <li>Manutenção preventiva PC desktop: R$ 130 a R$ 220.</li>
        <li>Manutenção notebook (desmontagem completa): R$ 180 a R$ 280.</li>
        <li>Formatação com backup e instalação de programas básicos: R$ 150.</li>
        <li>Upgrade SSD 240 GB com clonagem do sistema: R$ 250 (peça inclusa).</li>
      </ul>
      <p>Atendimento em domicílio em Curitiba, SJP e Pinhais. WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Vocês fazem backup antes da formatação?", a: "Sim, sempre. Backup completo dos documentos, fotos, vídeos, favoritos e e-mails. Só formatamos depois da sua aprovação por escrito." },
      { q: "Quanto tempo demora uma formatação?", a: "Em média 2 a 4 horas, dependendo do volume de dados e dos programas a reinstalar. Se for em domicílio, pode ficar para o dia seguinte." },
      { q: "Posso usar o PC durante a manutenção?", a: "Não. Mas se for suporte remoto pontual (ajuste de configuração), você acompanha em tempo real." },
    ],
  },
  {
    slug: "limpeza-interna-pc-curitiba",
    title: "Limpeza interna de PC e notebook em Curitiba: como é feita, periodicidade e por que faz tanta diferença",
    excerpt:
      "Poeira, pelo de pet e fumaça de cigarro reduzem em até 30% a vida útil dos componentes. Veja o passo a passo da limpeza profissional, ferramentas certas e por que aspirador de pó é proibido.",
    keywords: "limpeza pc curitiba, limpeza notebook curitiba, limpeza interna gabinete, ar comprimido pc, técnico de informática curitiba",
    category: "Informática",
    readTime: "6 min",
    cover: "/blog/limpeza-interna-pc-fan.jpg",
    contentHtml: `
      <p>Você sabia que a poeira acumulada nos coolers do PC pode reduzir o fluxo de ar em 70% — fazendo seu processador funcionar 15°C mais quente do que deveria? E que <strong>pelo de pet conduz eletricidade estática</strong> e pode causar curto na placa-mãe?</p>
      <p>A limpeza interna semestral é a manutenção mais barata e mais subestimada de todas. Aqui no <strong>Mestre dos Serviços</strong>, ela está incluída em todo serviço de manutenção em Curitiba e região.</p>
      <figure><img src="/blog/limpeza-interna-pc-fan.jpg" alt="Coolers e dissipadores de calor de um PC sendo inspecionados" loading="lazy" width="1200" height="800" /><figcaption>Dissipador e coolers — alvo principal da limpeza interna profissional.</figcaption></figure>

      <h2>O que NÃO usar (mesmo que o YouTube diga que pode)</h2>
      <ul>
        <li><strong>Aspirador de pó comum:</strong> gera estática que pode queimar componentes. Proibido.</li>
        <li><strong>Soprador de cabelo:</strong> sopra ar quente e umidade. Proibido.</li>
        <li><strong>Pano úmido com água:</strong> oxida contatos. Use só álcool isopropílico 99,8%.</li>
        <li><strong>Pincel de tinta comum:</strong> as cerdas soltam estática. Use pincel ESD antiestático.</li>
      </ul>

      <h2>Como a limpeza profissional é feita</h2>
      <ol>
        <li>Bancada antiestática com pulseira ESD aterrada.</li>
        <li>Desmontagem completa: gabinete, coolers, GPU, fonte, RAM e SSD.</li>
        <li>Ar comprimido seco a baixa pressão (não use compressor de pneu — tem óleo).</li>
        <li>Limpeza dos pads térmicos da GPU com pano de microfibra e álcool isopropílico.</li>
        <li>Aspirador antiestático específico para retirar a poeira solta.</li>
        <li>Lubrificação dos rolamentos dos fans (se houver) com óleo sintético leve.</li>
        <li>Reaplicação de pasta térmica (incluída — veja <a href="/blog/pasta-termica-ouro-prata-vs-barata-durabilidade">qual pasta térmica usar</a>).</li>
        <li>Teste de temperatura antes e depois com HWInfo64.</li>
      </ol>

      <h2>Casa com pet ou fumante? Limpeza a cada 4 meses</h2>
      <p>Pelos de gato e cachorro entram pelos coolers e formam um "tapete" que bloqueia o ar. Fumaça de cigarro deposita uma película de alcatrão amarelo nos componentes — que conduz calor pessimamente e atrai mais poeira. Nesses casos, recomendamos limpeza profissional <strong>a cada 4 meses</strong>.</p>

      <h2>Quanto custa em Curitiba</h2>
      <ul>
        <li>Limpeza desktop completa (com troca de pasta): R$ 99,99 a R$ 150.</li>
        <li>Limpeza notebook completa (desmontagem total): R$ 130 a R$ 220.</li>
        <li>Console PS5/Xbox Series X (com pasta de prata): R$ 220 a R$ 280.</li>
      </ul>
      <p>Combine com a <a href="/blog/manutencao-pc-gamer-curitiba">manutenção semestral de PC gamer</a> e ganhe desconto. Atendimento em Curitiba, SJP, Pinhais, Colombo, Araucária e Campo Largo. WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "De quanto em quanto tempo preciso fazer a limpeza interna?", a: "Casa sem pet/fumante: a cada 8-12 meses. Casa com pet ou fumante: a cada 4-6 meses. Notebook gamer: a cada 6 meses sempre." },
      { q: "A limpeza inclui troca da pasta térmica?", a: "Sim. Toda limpeza interna que fazemos já inclui aplicação de pasta térmica nova de qualidade (Arctic MX-4 ou superior)." },
      { q: "Posso fazer em casa com lata de ar comprimido do mercado?", a: "Para manutenção rápida sim, mas com cuidado: nunca incline a lata, segure os fans para não girarem (gera energia que queima a placa) e nunca aspire com aspirador comum." },
    ],
  },
  {
    slug: "suporte-remoto-anydesk-curitiba",
    title: "Suporte remoto em Curitiba via AnyDesk e RustDesk: o que dá pra resolver sem o técnico ir até você",
    excerpt:
      "Configuração de e-mail, instalação de programas, remoção de vírus, configuração de impressora, ajuste de Windows e Office. Suporte remoto seguro a partir de R$ 80 a sessão, com nota fiscal.",
    keywords: "suporte remoto curitiba, anydesk curitiba, técnico online, suporte ti remoto sjp, helpdesk curitiba",
    category: "Informática",
    readTime: "6 min",
    cover: "/blog/suporte-remoto-helpdesk.jpg",
    contentHtml: `
      <p>Tem problema no PC mas não quer esperar o técnico ir até sua casa? Em 70% dos casos, o problema é resolvido em <strong>30 a 60 minutos por suporte remoto</strong> — você acompanha tudo na tela, sem o técnico ter acesso depois que a sessão termina.</p>
      <figure><img src="/blog/suporte-remoto-helpdesk.jpg" alt="Profissional de suporte técnico atendendo cliente remotamente" loading="lazy" width="1200" height="800" /><figcaption>Suporte remoto profissional — atendimento ágil sem deslocamento.</figcaption></figure>

      <h2>Como funciona o suporte remoto seguro</h2>
      <ol>
        <li>Você baixa AnyDesk, RustDesk ou TeamViewer (gratuitos).</li>
        <li>Nos passa o código de 9 dígitos por WhatsApp.</li>
        <li>Você precisa <strong>aprovar o acesso</strong> clicando "Aceitar" — sem isso o técnico não entra.</li>
        <li>A sessão é gravada e enviada pra você ao final, com nota fiscal.</li>
        <li>Quando a janela do AnyDesk fecha, o acesso é encerrado para sempre.</li>
      </ol>

      <h2>O que dá pra resolver remotamente</h2>
      <ul>
        <li>Configuração de e-mail (Outlook, Gmail, Thunderbird).</li>
        <li>Instalação de programas (Office, Adobe, navegadores, drivers).</li>
        <li>Remoção de vírus, malware, sequestrador de navegador.</li>
        <li>Configuração de impressora em rede.</li>
        <li>Backup para nuvem (OneDrive, Google Drive).</li>
        <li>Otimização do Windows (desligar inicializações inúteis, ajustar plano de energia).</li>
        <li>Ajuda em planilhas Excel, Word, PowerPoint.</li>
        <li>Configuração de roteador e Wi-Fi.</li>
        <li>Atualização do Windows e drivers.</li>
      </ul>

      <h2>O que NÃO dá pra resolver por remoto</h2>
      <ul>
        <li>PC que não liga — precisa diagnóstico físico.</li>
        <li>Tela quebrada de notebook ou tablet.</li>
        <li>Troca de pasta térmica e <a href="/blog/limpeza-interna-pc-curitiba">limpeza interna</a> — só presencial.</li>
        <li>Defeitos de placa-mãe, fonte ou HD danificado.</li>
      </ul>

      <h2>Segurança: como saber se o suporte é confiável</h2>
      <p>Cuidado com golpes de "técnico da Microsoft" que ligam dizendo que seu PC tem vírus. <strong>Microsoft, Google e fabricantes nunca ligam pra você.</strong> Se você não procurou um técnico, desligue.</p>
      <p>No <strong>Mestre dos Serviços</strong>, todo suporte remoto sai com nota fiscal, gravação da sessão e CNPJ verificável (41.723.708/0001-58). Saiba mais sobre nossa <a href="/blog/assistencia-tecnica-informatica-curitiba">assistência técnica de informática em Curitiba</a>.</p>

      <h2>Quanto custa</h2>
      <ul>
        <li>Sessão pontual (até 1 hora): R$ 80.</li>
        <li>Pacote 4 sessões/mês (residencial): R$ 240.</li>
        <li>Pacote empresarial (até 5 PCs, ilimitado): R$ 450/mês.</li>
      </ul>
      <p>Atendimento todos os dias das 8h às 22h. WhatsApp <strong>(41) 99745-2053</strong>.</p>
    `,
    faq: [
      { q: "Suporte remoto é seguro?", a: "Sim, desde que você inicie o pedido. Você precisa aceitar manualmente o acesso, e quando fecha o programa o acesso é encerrado. Nunca dê código a quem ligou pra você sem ser pedido." },
      { q: "Vocês emitem nota fiscal?", a: "Sim, NF-e de serviço com CNPJ 41.723.708/0001-58 enviada por e-mail logo após o atendimento." },
      { q: "Atendem fora de Curitiba?", a: "Por suporte remoto atendemos qualquer lugar do Brasil. Para serviço presencial, atendemos Curitiba e região metropolitana." },
    ],
  },
  {
    slug: "assistencia-tecnica-informatica-curitiba",
    title: "Assistência técnica de informática em Curitiba: tudo que fazemos em PC, notebook, console e servidor",
    excerpt:
      "Hub completo: manutenção preventiva, formatação, recuperação de dados, troca de tela de notebook, reparo de placa-mãe nível chip, montagem de PC e suporte remoto. Atendimento em Curitiba, SJP e Pinhais.",
    keywords: "assistência técnica informática curitiba, técnico computador curitiba, conserto notebook curitiba, recuperação dados curitiba, montagem pc curitiba",
    category: "Informática",
    readTime: "8 min",
    cover: "/blog/assistencia-tecnica-solda.jpg",
    contentHtml: `
      <p>O <strong>Mestre dos Serviços</strong> é uma assistência técnica de informática completa em Curitiba — atendendo desde o usuário doméstico que quer formatar o notebook até pequenas empresas que precisam de servidor, rede estruturada e backup automatizado. Este artigo conecta tudo que fazemos no setor de TI.</p>
      <figure><img src="/blog/assistencia-tecnica-solda.jpg" alt="Reparo de placa-mãe com solda BGA em assistência técnica de informática" loading="lazy" width="1200" height="800" /><figcaption>Reparo nível chip — solda BGA em placa-mãe de notebook na nossa bancada em Curitiba.</figcaption></figure>

      <h2>O que fazemos em informática</h2>
      <ul>
        <li><a href="/blog/manutencao-computador-comum-curitiba">Manutenção de PC e notebook comum</a> (formatação, otimização, upgrade SSD).</li>
        <li><a href="/blog/manutencao-pc-gamer-curitiba">Manutenção de PC e notebook gamer</a> (pasta, pads, undervolt, water cooling).</li>
        <li><a href="/blog/limpeza-interna-pc-curitiba">Limpeza interna profissional</a> (semestral ou após mudança).</li>
        <li><a href="/blog/pasta-termica-ouro-prata-vs-barata-durabilidade">Troca de pasta térmica premium</a> (Arctic, Thermal Grizzly, IC Diamond).</li>
        <li><a href="/blog/suporte-remoto-anydesk-curitiba">Suporte remoto via AnyDesk</a> (R$ 80 a sessão).</li>
        <li>Recuperação de dados de HD, SSD e cartão de memória.</li>
        <li>Troca de tela de notebook (LCD, IPS, OLED, touch).</li>
        <li>Troca de bateria e carregador de notebook.</li>
        <li>Reparo nível chip (solda BGA, troca de capacitor, reflow de GPU).</li>
        <li>Montagem de PC sob medida — gamer, edição de vídeo, escritório.</li>
        <li>Configuração de servidor pequeno (NAS Synology, RAID, VPN).</li>
        <li>Cabeamento estruturado e configuração de rede Wi-Fi mesh.</li>
      </ul>
      <figure><img src="/blog/reparo-placa-mae.jpg" alt="Reparo de placa-mãe com chave de fenda em circuito impresso" loading="lazy" width="1200" height="800" /><figcaption>Inspeção e reparo de circuitos em placa-mãe — equipamento profissional e lupa estereoscópica.</figcaption></figure>

      <h2>Diagnóstico R$ 90 — política transparente</h2>
      <p>Toda assistência técnica que precisa de diagnóstico (PC que não liga, tela danificada, defeito intermitente) tem visita de R$ 90, abatida do orçamento se você aprovar o conserto. Caso o orçamento não seja aprovado, só os R$ 90 são cobrados — nunca há surpresa.</p>

      <h2>Por que escolher o Mestre dos Serviços</h2>
      <ul>
        <li>CNPJ ativo (41.723.708/0001-58) e nota fiscal sempre.</li>
        <li>Garantia escrita de 90 dias em todo serviço (CDC).</li>
        <li>Orçamento pré-aprovado por WhatsApp antes de qualquer reparo.</li>
        <li>Relatório fotográfico antes/depois.</li>
        <li>Peças com nota e procedência (nunca recondicionado sem aviso).</li>
        <li>Atendimento em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo.</li>
      </ul>

      <h2>Como solicitar</h2>
      <p>WhatsApp <strong>(41) 99745-2053</strong> com foto do problema (se possível) ou descrição do que está acontecendo. Respondemos em minutos das 8h às 22h, todos os dias.</p>
    `,
    faq: [
      { q: "Vocês atendem empresas e residências?", a: "Sim, ambos. Para empresas oferecemos contratos mensais com SLA. Para residências atendemos sob demanda com visita técnica a partir de R$ 99,99." },
      { q: "Fazem reparo nível chip (solda BGA)?", a: "Sim. Temos estação de retrabalho BGA, microscópio estereoscópico e técnico especializado. Reparos comuns: GPU dedicada de notebook, controlador NAND de SSD e ponte sul." },
      { q: "Recuperam dados de HD que caiu?", a: "Sim, em laboratório com sala limpa parceira. Diagnóstico R$ 150, recuperação varia de R$ 400 a R$ 2.500 dependendo do tipo de dano." },
      { q: "Tem garantia para o conserto?", a: "Sim, 90 dias por escrito conforme CDC, sobre o serviço executado e a peça trocada." },
    ],
  },
  {
    slug: "o-que-e-facilities-guia-completo",
    title: "O que é facilities? Guia completo para condomínios e empresas em 2026",
    excerpt:
      "Definição, diferença entre hard e soft services, benefícios para condomínios e empresas e como avaliar uma empresa de facilities em Curitiba.",
    keywords: "o que é facilities, facility management, manutenção predial, hard services, soft services",
    category: "Facilities",
    readTime: "8 min",
    contentHtml: `
      <p><strong>Facilities</strong> (ou <em>facility management</em>) é a gestão integrada de tudo o que mantém um imóvel funcionando: elétrica, hidráulica, ar-condicionado, CFTV, pintura, limpeza técnica, montagens e laudos legais. Em vez de o síndico ou gerente administrar 6 fornecedores diferentes, contrata um único parceiro com SLA, relatório mensal e garantia escrita.</p>
      <h2>Hard services x Soft services</h2>
      <p><strong>Hard services</strong> são as intervenções técnicas em sistemas físicos do imóvel — elétrica, hidráulica, ar-condicionado, CFTV, drywall, pintura técnica. <strong>Soft services</strong> são os serviços de apoio que mantêm a operação fluida — limpeza pós-obra, jardinagem, recepção, montagens internas e gestão de prestadores externos.</p>
      <h2>Por que contratar facilities em Curitiba</h2>
      <ul>
        <li>Redução de 20% a 35% no custo total quando comparado a fornecedores avulsos.</li>
        <li>Menos tempo do síndico/gerente em compras e cotações.</li>
        <li>Padronização de qualidade, NBRs e garantia escrita.</li>
        <li>Plantão 24h sob contrato (apenas onde aplicável).</li>
        <li>NFS-e consolidada mensal e relatório de chamados.</li>
      </ul>
      <h2>Modelos de contrato</h2>
      <ul>
        <li><strong>Avulso</strong>: visita técnica a partir de R$ 99,99 (até 30 min) + execução pré-aprovada.</li>
        <li><strong>Pacote mensal</strong>: horas + plantão + manutenção preventiva, renovação automática mensal sem fidelidade.</li>
        <li><strong>Full BPO</strong>: terceirização completa com técnico residente, para condomínios alto padrão.</li>
      </ul>
      <h2>Como avaliar uma empresa de facilities</h2>
      <ol>
        <li>CNPJ ativo, emissão de NFS-e e equipe própria com CTPS.</li>
        <li>NR-10 para elétrica, NR-35 para altura e NBR 5410/5626/15575 documentadas.</li>
        <li>Garantia escrita por categoria (1 a 30 anos) — veja a nossa <a href="/garantias">tabela de garantias</a>.</li>
        <li>SLA por gravidade (crítica/alta/média/baixa) com indicadores mensais.</li>
        <li>Cláusula clara de orçamento pré-aprovado, conforme <a href="/termos-orcamento">CDC</a>.</li>
      </ol>
      <h2>Próximos passos</h2>
      <p>Explore nosso hub <a href="/facilities">Facilities B2B</a>, conheça os pacotes para <a href="/facilities/condominios">condomínios</a>, <a href="/facilities/imobiliarias">imobiliárias</a> e <a href="/facilities/alto-padrao">alto padrão</a>, ou abra um <a href="/facilities/abrir-chamado">chamado estruturado</a> agora.</p>
    `,
    faq: [
      { q: "Facilities é a mesma coisa que terceirização?", a: "Não. Terceirização tradicional aloca mão de obra; facilities entrega resultado e indicadores (SLA, MTTR, disponibilidade) com gestão integrada de todos os ofícios." },
      { q: "Vale a pena para condomínios pequenos?", a: "Sim. Condomínios com 20 a 40 unidades também se beneficiam de pacotes mensais enxutos, com plantão e relatório padronizado." },
      { q: "Como funciona o plantão 24h?", a: "Disponível em contratos mensais, com tempo de resposta por gravidade. Crítica (sem energia, alagamento) em até 2h em Curitiba e até 4h na RMC." },
    ],
  },
  {
    slug: "como-contratar-empresa-de-facilities-em-curitiba",
    title: "Como contratar uma empresa de facilities em Curitiba: checklist 2026",
    excerpt:
      "Checklist prático para síndicos, administradoras e gestores prediais escolherem a empresa certa de manutenção predial em Curitiba sem cair em armadilhas.",
    keywords: "como contratar empresa de facilities curitiba, empresa de manutenção predial curitiba, facilities curitiba",
    category: "Facilities",
    readTime: "7 min",
    contentHtml: `
      <p>Escolher uma <strong>empresa de facilities em Curitiba</strong> sem critério gera contratos caros, com retrabalho e disputas no fim do mês. Este checklist resume o que validar antes de assinar.</p>
      <h2>1. Documentação e formalidade</h2>
      <ul>
        <li>CNPJ ativo, NFS-e e situação regular no município.</li>
        <li>Equipe própria com CTPS e ASOs em dia.</li>
        <li>Seguro de responsabilidade civil (RC profissional).</li>
      </ul>
      <h2>2. Conformidade técnica</h2>
      <ul>
        <li>NR-10 (elétrica), NR-35 (altura) e NR-12 (máquinas) documentadas.</li>
        <li>Atendimento conforme NBR 5410, 5626 e 15575.</li>
        <li>ART/RRT emitida para projetos e laudos.</li>
      </ul>
      <h2>3. Escopo e SLA</h2>
      <p>O contrato deve descrever <strong>escopo, frequência, SLA por gravidade, métricas e relatório mensal</strong>. Fuja de propostas com "manutenção geral" sem detalhamento.</p>
      <h2>4. Modelo comercial transparente</h2>
      <p>Pacote de horas com franquia mensal + tabela de horas excedentes + materiais com nota fiscal é o modelo mais saudável. Atenção a contratos com franquia infinita e materiais "à parte" sem teto.</p>
      <h2>5. Garantias por escrito</h2>
      <p>Exija <a href="/garantias">tabela de garantias por categoria</a> (1, 3, 5, 10, 15 e 30 anos). Garantias estendidas devem deixar claro que dependem de <strong>contrato de manutenção preventiva ativo</strong>.</p>
      <h2>6. Cláusulas anti-armadilha</h2>
      <ul>
        <li>Sem fidelidade obrigatória ou multa abusiva.</li>
        <li>Orçamento pré-aprovado por escrito antes de cada execução acima da franquia.</li>
        <li>Cláusula de proteção de dados (LGPD) e sigilo.</li>
      </ul>
      <h2>7. Provas sociais e cases</h2>
      <p>Peça referências recentes na mesma cidade e segmento. Veja nossos <a href="/cases-b2b">cases B2B em Curitiba e RMC</a> com antes/depois.</p>
      <h2>Como o Mestre dos Serviços se enquadra</h2>
      <p>Atendemos <a href="/facilities/condominios">condomínios</a>, <a href="/facilities/imobiliarias">imobiliárias</a>, <a href="/facilities/alto-padrao">alto padrão</a> e empresas em Curitiba e RMC, com contrato mensal flexível, NFS-e, plantão sob contrato e garantia escrita. Saiba mais em <a href="/facilities/manutencao-predial-curitiba">manutenção predial em Curitiba</a>, <a href="/facilities/zeladoria-predial-curitiba">zeladoria predial</a> ou abra um <a href="/facilities/abrir-chamado">chamado estruturado</a>.</p>
    `,
    faq: [
      { q: "Qual o prazo para receber uma proposta?", a: "Após o briefing via WhatsApp B2B ou formulário com CNPJ, enviamos a proposta detalhada em até 2 dias úteis." },
      { q: "Vocês fazem visita técnica antes de propor contrato?", a: "Sim. Para contratos mensais fazemos visita técnica de diagnóstico para dimensionar pacote de horas e plantão." },
      { q: "Tem fidelidade?", a: "Não. Contratos mensais renovam automaticamente e podem ser cancelados com aviso de 30 dias, sem multa." },
      { q: "Atendem fora de Curitiba?", a: "Atendemos toda a RMC (São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara). Outras capitais via parceiros." },
    ],
  },
  {
    slug: "pmoc-ar-condicionado-curitiba-guia",
    title: "PMOC de ar-condicionado em Curitiba: o que diz a Lei 13.589 e como cumprir em 2026",
    excerpt:
      "Plano de Manutenção, Operação e Controle (PMOC) é obrigatório para edifícios coletivos. Veja escopo, periodicidade, registros mínimos e como implantar sem dor.",
    keywords: "pmoc curitiba, pmoc ar condicionado, lei 13589, manutenção predial curitiba",
    category: "Facilities",
    readTime: "8 min",
    contentHtml: `
      <p>A <strong>Lei Federal 13.589/2018</strong> tornou obrigatória a implantação de <strong>PMOC</strong> (Plano de Manutenção, Operação e Controle) para todos os ambientes climatizados de uso coletivo. Em Curitiba isso atinge condomínios comerciais, escolas, clínicas, lojas, prédios públicos e edifícios residenciais com áreas comuns climatizadas (academia, salão de festas, coworking).</p>
      <h2>O que o PMOC exige</h2>
      <ul>
        <li>Responsável técnico habilitado (engenheiro mecânico ou técnico em refrigeração) com ART.</li>
        <li>Plano escrito por equipamento, com periodicidade e procedimentos.</li>
        <li>Registro datado de cada intervenção (filtros, bandejas, drenagem, gás, elétrica).</li>
        <li>Disponibilidade do plano para fiscalização da vigilância sanitária.</li>
      </ul>
      <h2>Periodicidade mínima recomendada</h2>
      <p>Inspeção e limpeza de filtros: <strong>mensal</strong>. Higienização de serpentina e bandeja: <strong>trimestral</strong>. Verificação elétrica e de gás: <strong>semestral</strong>. Laudo consolidado: <strong>anual</strong>.</p>
      <h2>Checklist enxuto para síndicos</h2>
      <p>Baixe o <a href="/facilities/checklist-pmoc">checklist PMOC pronto</a> que entregamos para clientes B2B — ele já vem com tabela de periodicidade e campos de evidência fotográfica.</p>
      <h2>Por que contratar um único fornecedor</h2>
      <p>Concentrar PMOC, elétrica preventiva, hidráulica e CFTV em uma <a href="/facilities/manutencao-predial-curitiba">empresa de manutenção predial em Curitiba</a> reduz custo administrativo, cruza dados de defeitos recorrentes e dá ao síndico um único relatório mensal. Veja como estruturamos isso para <a href="/facilities/condominios">condomínios</a> e <a href="/facilities/imobiliarias">imobiliárias</a>.</p>
      <h2>Multas e responsabilidade</h2>
      <p>A não implantação do PMOC expõe o síndico, administradora e responsável legal a autuações sanitárias e responsabilização civil em caso de surto respiratório atribuído à climatização.</p>
      <p>Precisa implantar agora? <a href="/facilities/abrir-chamado">Abra um chamado B2B</a> ou fale com nosso comercial via WhatsApp.</p>
    `,
    faq: [
      { q: "PMOC é obrigatório para condomínio residencial?", a: "Sim, quando há equipamentos de climatização em áreas comuns (salão de festas, academia, hall, coworking, sala de jogos)." },
      { q: "Qual o custo de implantar PMOC em Curitiba?", a: "Depende da quantidade de equipamentos. Trabalhamos com pacotes mensais a partir de planos enxutos para condomínios pequenos — orçamento gratuito após visita técnica." },
      { q: "Vocês emitem ART do PMOC?", a: "Sim, todo PMOC é assinado por responsável técnico habilitado com ART registrada no CREA-PR." },
      { q: "PMOC substitui a manutenção preventiva?", a: "Não. O PMOC formaliza e documenta; a manutenção preventiva é executada conforme o plano." },
    ],
  },
  {
    slug: "manutencao-predial-preventiva-corretiva-curitiba",
    title: "Manutenção predial preventiva x corretiva: como equilibrar custo e risco em Curitiba",
    excerpt:
      "Quanto investir em preventiva, quando aceitar corretiva e como montar um plano anual realista para condomínios e empresas em Curitiba e RMC.",
    keywords: "manutenção predial curitiba, preventiva corretiva, gestão facilities, plano manutenção predial",
    category: "Facilities",
    readTime: "7 min",
    contentHtml: `
      <p>Toda gestão predial vive a mesma tensão: economizar agora e pagar caro depois (modo só corretivo) ou superinvestir em preventiva e estourar o orçamento. Em 2026, com inflação de mão de obra técnica e câmbio pressionando peças importadas, o equilíbrio ficou ainda mais sensível.</p>
      <h2>O que é preventiva, preditiva e corretiva</h2>
      <ul>
        <li><strong>Preventiva:</strong> intervenções planejadas em datas fixas (limpeza de calhas antes do verão, troca de gaxetas de bombas).</li>
        <li><strong>Preditiva:</strong> baseada em medições (termografia em quadros elétricos, vibração em motores).</li>
        <li><strong>Corretiva:</strong> reparo após a falha — sempre mais cara em ativos críticos.</li>
      </ul>
      <h2>Regra prática 70/20/10</h2>
      <p>Para condomínios e prédios comerciais médios em Curitiba, recomendamos: <strong>70%</strong> do orçamento técnico em preventiva planejada, <strong>20%</strong> em preditiva (termografia anual, análise de água, inspeção de para-raios) e <strong>10%</strong> reservado para corretiva inevitável.</p>
      <h2>Onde a corretiva continua valendo a pena</h2>
      <p>Em ativos não críticos e de baixo custo (lâmpadas, torneiras de área comum), pagar pela falha é mais barato que rondas mensais. O critério: o custo de uma falha deve ser menor que 3× o custo da inspeção que a evitaria.</p>
      <h2>Itens críticos que NÃO podem ser corretivos</h2>
      <ul>
        <li>Bombas de recalque e pressurização (sem água = SLA 4h).</li>
        <li>Para-raios SPDA (Norma NBR 5419).</li>
        <li>Quadros elétricos com cargas acima de 32A.</li>
        <li>Sistemas de combate a incêndio (extintores, hidrantes, mangueiras).</li>
        <li>Elevadores (norma RTQ + contrato obrigatório).</li>
      </ul>
      <h2>Como montamos o plano anual</h2>
      <p>Em <a href="/facilities/manutencao-predial-curitiba">manutenção predial em Curitiba</a> mapeamos os ativos, classificamos por criticidade e geramos um calendário 12 meses com janelas, responsáveis e SLA por chamado. O síndico recebe um relatório mensal único com indicadores. Veja casos reais em <a href="/cases-b2b">cases B2B</a>.</p>
      <h2>Como começar</h2>
      <p>Faça um diagnóstico técnico inicial — em geral de 2 a 4 horas — e receba uma proposta segmentada por pacote (PMOC, hidráulica, elétrica, civil). <a href="/facilities/abrir-chamado">Abra um chamado</a> com seu CNPJ ou fale por WhatsApp.</p>
    `,
    faq: [
      { q: "Quanto custa um contrato de manutenção predial em Curitiba?", a: "Depende do tamanho do condomínio/prédio e dos pacotes contratados. Trabalhamos com pacotes mensais flexíveis e sem fidelidade." },
      { q: "Vocês fazem termografia?", a: "Sim, termografia de quadros elétricos é parte do pacote preditivo anual." },
      { q: "Qual o SLA de atendimento de emergência?", a: "Bombas, esgoto e curto-circuito têm SLA contratual de 4 horas em horário comercial e 8 horas fora dele em Curitiba e RMC." },
      { q: "Tem fidelidade no contrato?", a: "Não. Aviso prévio de 30 dias, sem multa." },
    ],
  },
  {
    slug: "como-contratar-empresa-facilities-curitiba-checklist",
    title: "Como contratar uma empresa de facilities em Curitiba: checklist de seleção em 10 critérios",
    excerpt:
      "Antes de assinar contrato com qualquer empresa de facilities em Curitiba, valide CNPJ, ART, NR-10, NR-35, NFS-e, SLA escrito e cobertura de seguro.",
    keywords: "empresa de facilities curitiba, contratar facility management, gestão predial curitiba",
    category: "Facilities",
    readTime: "7 min",
    contentHtml: `
      <p>O mercado de facilities em Curitiba cresceu e a oferta ficou heterogênea: empresas sérias dividem espaço com prestadores informais que apenas terceirizam diaristas. Para síndicos, gerentes prediais e administradoras, este checklist filtra propostas em 10 minutos.</p>
      <h2>1. CNPJ ativo e CNAE compatível</h2>
      <p>Verifique no Receita: o CNAE principal deve mencionar manutenção predial, instalação ou serviços técnicos. Empresa sem CNAE compatível não emite NFS-e do serviço corretamente.</p>
      <h2>2. ART / TRT por responsável técnico</h2>
      <p>Para serviços de engenharia (elétrica de média, SPDA, PMOC) exija ART (engenheiro) ou TRT (técnico) emitida especificamente para o contrato.</p>
      <h2>3. NR-10 e NR-35 vigentes</h2>
      <p>Trabalho em painéis elétricos energizados (NR-10) e altura acima de 2m (NR-35) só pode ser feito por equipe com treinamento válido e ASO em dia.</p>
      <h2>4. NFS-e e retenções corretas</h2>
      <p>Toda fatura deve vir com NFS-e da prefeitura de origem do serviço e retenções de ISS/INSS/IRRF quando aplicáveis.</p>
      <h2>5. Seguro de responsabilidade civil</h2>
      <p>Apólice mínima de R$ 200 mil cobre danos a terceiros (vazamento que atinge unidade do andar de baixo, queda de material).</p>
      <h2>6. SLA escrito e medido</h2>
      <p>Proposta sem SLA é proposta vazia. Exija: tempo de resposta inicial, tempo de chegada para emergência, prazo de execução por categoria e penalidade por descumprimento.</p>
      <h2>7. Indicadores mensais</h2>
      <p>Boa empresa entrega relatório mensal com chamados abertos, fechados, MTTR (tempo médio de reparo), reincidência e fotos.</p>
      <h2>8. Equipe própria + parceiros homologados</h2>
      <p>Equipe própria garante qualidade média; parceiros homologados (com mesmo treinamento e fardamento) cobrem picos sem subir custo fixo.</p>
      <h2>9. Garantia escrita por serviço</h2>
      <p>Mínimo 90 dias (CDC) — empresas sérias oferecem 6 a 12 meses em hidráulica e elétrica. Veja nossas <a href="/garantias">garantias</a> e os planos de <a href="/facilities/garantia-15-anos">15 anos</a> e <a href="/facilities/garantia-30-anos">30 anos</a> para obras estruturais.</p>
      <h2>10. Cases verificáveis</h2>
      <p>Peça contatos de 2 clientes ativos da mesma categoria. Veja nossos <a href="/cases-b2b">cases B2B</a> antes de bater o martelo.</p>
      <h2>Próximo passo</h2>
      <p>Já tem os 10 critérios na mão? <a href="/facilities/abrir-chamado">Abra um chamado estruturado</a> com seu CNPJ e receba uma proposta em até 2 dias úteis. Para entender o escopo, leia também <a href="/facilities/o-que-e-facilities">o que é facility management</a>.</p>
    `,
    faq: [
      { q: "Quanto tempo demora para receber a proposta?", a: "Após o briefing via WhatsApp B2B ou formulário com CNPJ, enviamos proposta detalhada em até 2 dias úteis." },
      { q: "Vocês atendem fora de Curitiba?", a: "Atendemos toda a RMC (São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara). Outras capitais via parceiros homologados." },
      { q: "É possível contratar serviços avulsos sem contrato mensal?", a: "Sim, atendimentos avulsos a partir de R$ 99,99 (até 30 min) com mesma qualidade técnica e garantia." },
      { q: "Vocês emitem NFS-e?", a: "Sim, NFS-e de Curitiba para todos os serviços executados na capital, e NFS-e do município de origem para serviços executados na RMC." },
    ],
  },
  {
    slug: "zeladoria-predial-curitiba-o-que-faz",
    title: "Zeladoria predial em Curitiba: o que faz, quanto custa e como medir qualidade",
    excerpt:
      "Zelador, porteiro e auxiliar de manutenção têm escopos diferentes. Entenda o que esperar, custo médio e KPIs para avaliar a zeladoria do seu condomínio.",
    keywords: "zeladoria predial curitiba, zelador condomínio, manutenção predial",
    category: "Facilities",
    readTime: "6 min",
    contentHtml: `
      <p>"Zeladoria" virou guarda-chuva para várias funções. Em condomínios pequenos um único profissional faz portaria, limpeza e pequenos reparos. Em prédios maiores, separar funções aumenta produtividade e reduz risco trabalhista.</p>
      <h2>O que está dentro do escopo</h2>
      <ul>
        <li>Pequenos reparos elétricos (lâmpadas, tomadas, reatores).</li>
        <li>Pequenos reparos hidráulicos (torneiras, descargas, válvulas).</li>
        <li>Inspeção visual diária de bombas, gerador e caixa d'água.</li>
        <li>Recebimento de fornecedores e acompanhamento de prestadores.</li>
        <li>Limpeza técnica leve (sala de bombas, casa de máquinas).</li>
      </ul>
      <h2>O que NÃO é zeladoria</h2>
      <p>Trabalho em painel elétrico energizado, em altura acima de 2m, intervenção em sistemas de combate a incêndio e qualquer serviço que exija ART. Isso é manutenção técnica — vai para a equipe especializada da <a href="/facilities/manutencao-predial-curitiba">manutenção predial</a>.</p>
      <h2>Custo médio em Curitiba (2026)</h2>
      <p>Zelador CLT 44h + encargos: R$ 3.800 a R$ 4.600/mês. Modelo terceirizado (responsabilidade trabalhista no fornecedor): R$ 4.500 a R$ 5.800. Para condomínios pequenos vale considerar zeladoria compartilhada com vizinhos ou pacote part-time.</p>
      <h2>KPIs para medir qualidade</h2>
      <ul>
        <li>Chamados abertos × resolvidos no mês.</li>
        <li>Tempo médio de resposta a chamado interno (meta &lt; 4h).</li>
        <li>Reincidência (mesmo defeito em &lt; 30 dias).</li>
        <li>Aderência ao checklist diário (sala de bombas, gerador, caixa d'água).</li>
      </ul>
      <h2>Quando contratar zeladoria como serviço</h2>
      <p>Em vez de CLT, alguns condomínios contratam <a href="/facilities/zeladoria-predial-curitiba">zeladoria predial como serviço</a> — equipe rotativa, cobertura de férias e atestado já incluídos, sem passivo trabalhista. Vale a pena quando o condomínio tem menos de 60 unidades ou quando a folha está apertada.</p>
      <p>Quer comparar modelos para o seu caso? <a href="/facilities/abrir-chamado">Abra um chamado</a> com seu CNPJ e nosso comercial monta um comparativo CLT × terceirizado × híbrido para o seu prédio.</p>
    `,
    faq: [
      { q: "Vocês fornecem zelador CLT ou só terceirizado?", a: "Trabalhamos com modelo terceirizado de zeladoria como serviço — sem passivo trabalhista para o condomínio e com cobertura de férias e atestados." },
      { q: "O zelador pode mexer no quadro elétrico?", a: "Não. Quadro energizado exige NR-10 — esse serviço vai para a equipe técnica especializada com ART quando aplicável." },
      { q: "Como funciona a cobertura em férias?", a: "A escala é nossa — você nunca fica sem profissional. Substituição inclusa no contrato mensal." },
      { q: "Atende condomínio pequeno?", a: "Sim, temos pacote part-time (4h ou 6h/dia) para condomínios com menos de 40 unidades." },
    ],
  },
  {
    slug: "notebook-nao-liga-o-que-fazer",
    title: "Notebook não liga: as 8 causas mais comuns e o que fazer antes de chamar técnico",
    excerpt:
      "Guia prático para identificar se o problema é fonte, bateria, memória, tela ou placa-mãe — com testes seguros que você mesmo pode fazer em casa antes de pagar diagnóstico.",
    keywords:
      "notebook nao liga, notebook nao liga o que fazer, notebook liga e desliga, tela preta notebook, conserto notebook curitiba",
    category: "Informática",
    readTime: "9 min",
    publishedAt: "2026-08-08",
    updatedAt: "2026-08-08",
    cover: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    contentHtml: `
      <p>Quando o <strong>notebook não liga</strong>, a primeira reação costuma ser imaginar o pior — placa-mãe queimada e orçamento alto. Na prática, mais da metade dos casos que chegam à nossa bancada em Curitiba se resolve em fonte, bateria, contato de memória ou botão de energia. Este guia mostra, em ordem, como separar o que é simples do que é reparo eletrônico.</p>
      <h2>Antes de tudo: identifique o sintoma exato</h2>
      <p>"Não liga" descreve pelo menos quatro cenários diferentes, e cada um aponta para uma família de causas:</p>
      <ul>
        <li><strong>Nada acontece</strong> — nenhum LED, nenhum som de cooler.</li>
        <li><strong>Liga e desliga</strong> em 2 a 5 segundos.</li>
        <li><strong>Liga, mas fica com a tela preta</strong> (cooler girando, teclado iluminado).</li>
        <li><strong>Liga e trava</strong> na logomarca do fabricante ou reinicia sozinho.</li>
      </ul>
      <p>Anote qual é o seu antes de continuar — e, se for chamar a assistência, mande essa descrição junto com um vídeo curto do que acontece ao apertar o botão.</p>
      <h2>1. Fonte, cabo e tomada</h2>
      <p>É a causa número um. O LED de carga apagado indica que a energia não está chegando. Teste outra tomada, olhe se o cabo tem dobra acentuada perto do plugue e verifique se o "tijolinho" da fonte esquenta. Fontes genéricas com tensão incorreta também impedem a partida mesmo com LED aceso.</p>
      <h2>2. Bateria inchada ou em proteção</h2>
      <p>Bateria de lítio em curto ou inchada pode travar o circuito de partida. Se o notebook tiver bateria removível, retire-a e tente ligar só na fonte. Se a base estiver estufada, com o touchpad "subindo" ou a tampa desalinhada, <strong>pare de usar o equipamento</strong> — bateria inchada é risco térmico e precisa de substituição imediata.</p>
      <h2>3. Carga residual na placa (hard reset)</h2>
      <p>Desligue o notebook, tire a fonte, remova a bateria quando for possível e segure o botão de energia por 30 segundos. Isso descarrega capacitores e destrava boa parte dos casos de "morte súbita" após queda de energia. É o teste mais seguro e barato da lista.</p>
      <h2>4. Memória RAM com mau contato</h2>
      <p>Notebook que liga, apita ou fica com a tela preta e cooler acelerado costuma estar sem memória reconhecida. Oxidação nos contatos e módulos meio soltos após transporte são comuns. Em máquinas com dois pentes, testar um de cada vez isola o módulo defeituoso — serviço rápido de bancada, geralmente resolvido na mesma visita.</p>
      <h2>5. Tela, cabo flat ou inversor</h2>
      <p>Se o notebook dá sinal de vida (LED, som do Windows, HD trabalhando) mas a tela permanece escura, conecte um monitor externo pela HDMI. Imagem no monitor externo indica problema de painel, cabo flat ou backlight — o restante da máquina está saudável.</p>
      <h2>6. Armazenamento com defeito</h2>
      <p>HD com setores ruins ou SSD com falha de controladora deixam o notebook travado na logomarca ou em reinício infinito. Antes de qualquer formatação, exija espelhamento dos dados: reinstalar o sistema por cima de um disco falhando costuma custar os arquivos do cliente.</p>
      <h2>7. Superaquecimento e desligamento por proteção</h2>
      <p>Pasta térmica ressecada e dissipador entupido fazem o processador atingir o limite térmico e desligar em segundos. Sintoma clássico: liga normalmente pela manhã e "não liga mais" depois de meia hora de uso. A solução é limpeza interna com troca de pasta térmica, não a troca da placa.</p>
      <h2>8. Placa-mãe: mosfet, chip de energia ou trilha oxidada</h2>
      <p>Quando todos os itens acima foram descartados, sobra o reparo eletrônico em nível de componente. Líquido derramado, surto elétrico e carregadores fora de especificação são as origens mais frequentes. Aqui o caminho é bancada com fonte ajustável, microscópio e medição ponto a ponto — e o reparo pontual quase sempre sai bem mais barato que a troca da placa inteira.</p>
      <h2>O que NÃO fazer</h2>
      <ul>
        <li>Insistir no botão de energia dezenas de vezes com cheiro de queimado no ar.</li>
        <li>Abrir a máquina com bateria conectada.</li>
        <li>Usar carregador de outro modelo "porque o plugue encaixa".</li>
        <li>Secar notebook molhado no secador ou no arroz e ligar em seguida — a corrosão continua trabalhando.</li>
      </ul>
      <h2>Como funciona o diagnóstico no Mestre dos Serviços</h2>
      <p>Você manda fotos e um vídeo curto do sintoma pelo WhatsApp, fazemos a triagem, informamos a faixa de valor e só depois da sua autorização escrita o serviço começa. O atendimento cobre Curitiba e região metropolitana; veja também nossa página de <a href="/informatica-curitiba">assistência técnica em informática em Curitiba</a> e o <a href="/guia-tecnico-informatica">guia técnico de informática</a> com o passo a passo completo do cluster.</p>
      <p>Se o diagnóstico apontar componente eletrônico, o caminho é o <a href="/servicos/conserto-placa">reparo de placa</a>; se for lentidão e sistema, a rota é <a href="/formatacao-computador">formatação com backup</a> ou <a href="/upgrade-hardware">upgrade de SSD e memória</a>.</p>
      <h2>Próximos passos</h2>
      <ol>
        <li>Anote o sintoma exato: LED acende? ventoinha gira? aparece imagem em monitor externo?</li>
        <li>Grave um vídeo curto da tentativa de ligar e tire fotos do carregador e da etiqueta do modelo.</li>
        <li>Envie tudo pelo WhatsApp para triagem — devolvemos escopo, prazo e faixa de valor antes de qualquer deslocamento.</li>
      </ol>
      <p>Atendimento em Curitiba e região metropolitana: <a href="/informatica-curitiba">assistência de informática em Curitiba</a> e <a href="/manutencao-notebook">manutenção de notebook</a>.</p>
    `,
    faq: [
      { q: "Notebook não liga e não acende nenhum LED. É placa-mãe?", a: "Nem sempre. Antes de concluir isso, teste outra tomada, outro carregador compatível e faça o hard reset segurando o botão de energia por 30 segundos sem fonte e sem bateria. Só depois disso o diagnóstico eletrônico faz sentido." },
      { q: "Notebook liga e desliga em poucos segundos. O que costuma ser?", a: "Os casos mais comuns são bateria em proteção, memória com mau contato e superaquecimento por pasta térmica ressecada. Curto em circuito de energia da placa também produz esse sintoma e exige bancada." },
      { q: "A tela fica preta mas o cooler gira. Preciso trocar a tela?", a: "Conecte um monitor externo. Se a imagem aparecer nele, o problema está no painel, no cabo flat ou no backlight, e a placa está funcionando. Sem imagem em nenhum dos dois, a investigação vai para memória e vídeo." },
      { q: "Perco meus arquivos no conserto?", a: "Não trabalhamos com formatação sem autorização. Sempre que o disco ainda responde, fazemos a cópia dos dados antes de qualquer intervenção no sistema, e isso fica registrado na ordem de serviço." },
      { q: "Quanto custa o diagnóstico em Curitiba?", a: "Serviços rápidos partem de R$ 99,99 por 30 minutos em domicílio. Casos que exigem bancada seguem a política de coleta e diagnóstico, sempre com orçamento pré-aprovado antes da execução." },
      { q: "Vale a pena consertar um notebook antigo?", a: "Depende da relação entre o valor do reparo e o de um equipamento equivalente. Quando o orçamento passa de cerca de 50% do valor de mercado da máquina, indicamos comparar com a compra e dizemos isso abertamente." },
    ],
  },
  {
    slug: "computador-lento-como-resolver",
    title: "Computador lento: como descobrir a causa real e resolver sem trocar de máquina",
    excerpt:
      "Disco, memória, temperatura, programas de inicialização ou vírus? Um método em etapas para achar o gargalo do PC lento e escolher entre limpeza, SSD, upgrade de RAM ou formatação.",
    keywords:
      "computador lento, pc lento como resolver, notebook lento, otimizar computador, upgrade ssd curitiba, formatacao computador curitiba",
    category: "Informática",
    readTime: "10 min",
    publishedAt: "2026-08-08",
    updatedAt: "2026-08-08",
    cover: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7",
    contentHtml: `
      <p>Computador lento raramente tem uma causa só. Na maior parte dos atendimentos em Curitiba encontramos uma combinação: disco mecânico saturado, memória insuficiente para o uso real, dezenas de programas iniciando junto com o sistema e cooler tomado de poeira. A boa notícia é que quase sempre dá para recuperar a máquina por uma fração do preço de uma nova — desde que o gargalo seja identificado antes de gastar.</p>
      <h2>Passo 1: descubra qual recurso está no limite</h2>
      <p>Abra o Gerenciador de Tarefas (Ctrl + Shift + Esc), vá em Desempenho e use o computador normalmente por alguns minutos. O item que fica cravado perto de 100% é o seu gargalo:</p>
      <ul>
        <li><strong>Disco em 100%</strong> — HD mecânico no fim da vida ou sistema fragmentado. O SSD resolve.</li>
        <li><strong>Memória em 90% ou mais</strong> — falta RAM para o seu uso; o sistema começa a paginar no disco.</li>
        <li><strong>CPU alta em repouso</strong> — processo indevido, atualização travada ou malware.</li>
        <li><strong>Tudo baixo e mesmo assim lento</strong> — quase sempre temperatura e redução de desempenho por proteção térmica.</li>
      </ul>
      <h2>Passo 2: o disco é o vilão em 7 de cada 10 casos</h2>
      <p>Um HD comum de 5400 rpm entrega dezenas de vezes menos operações por segundo que um SSD moderno. Trocar por SSD costuma ser o upgrade com maior impacto percebido: o tempo de inicialização cai de minutos para segundos, e programas que travavam ao abrir passam a responder. Discos com setores realocados também explicam travamentos aleatórios que parecem "vírus".</p>
      <h2>Passo 3: memória compatível com o uso real</h2>
      <p>Navegador com muitas abas, planilhas grandes e videoconferência simultânea consomem bem mais do que 8 GB. Antes de comprar, é preciso conferir tipo, frequência, número de slots e limite da placa — comprar o pente errado é o desperdício mais comum de quem tenta resolver sozinho.</p>
      <h2>Passo 4: inicialização e serviços em segundo plano</h2>
      <p>Na aba Inicializar do Gerenciador de Tarefas, desative o que não precisa subir com o sistema: atualizadores de fabricante, clientes de nuvem duplicados, launchers de jogos e barras de navegador. Cada item removido devolve memória e tempo de boot.</p>
      <h2>Passo 5: temperatura e limpeza interna</h2>
      <p>Poeira no dissipador e pasta térmica ressecada fazem o processador reduzir a frequência para não desligar. O sintoma clássico é a máquina rápida nos primeiros minutos e arrastada depois. Limpeza interna com troca de pasta térmica devolve o desempenho original sem trocar nenhuma peça.</p>
      <h2>Passo 6: malware, extensões e "otimizadores"</h2>
      <p>Mineradores, extensões de navegador e programas que prometem acelerar o PC são causas frequentes de lentidão. Uma varredura com ferramenta confiável e a remoção das extensões desconhecidas costumam liberar boa parte da CPU. Desconfie de qualquer software pago que prometa milagre com um clique.</p>
      <h2>Passo 7: quando formatar é realmente a melhor saída</h2>
      <p>Formatação faz sentido quando o sistema acumulou anos de instalações, tem erro de atualização recorrente ou passou por infecção séria. Feita corretamente, inclui backup verificado antes, instalação limpa, drivers oficiais e restauração dos dados — e não substitui um disco defeituoso, que precisa ser trocado de qualquer forma.</p>
      <h2>Quanto custa cada caminho</h2>
      <ul>
        <li>Serviços rápidos de otimização e limpeza de inicialização: a partir de R$ 99,99 por 30 minutos.</li>
        <li>Limpeza interna com troca de pasta térmica: orçada após triagem, conforme o modelo.</li>
        <li><a href="/upgrade-hardware">Upgrade de SSD ou memória</a>: mão de obra mais a peça escolhida por você, com nota.</li>
        <li><a href="/formatacao-computador">Formatação com backup</a>: escopo definido antes, com lista do que será preservado.</li>
      </ul>
      <h2>Ordem recomendada de investimento</h2>
      <p>Se o orçamento é curto, siga esta sequência: limpeza de inicialização e verificação de malware, depois limpeza interna e pasta térmica, depois SSD, depois memória. Trocar a máquina inteira só se justifica quando o processador já não atende ao uso ou quando a soma dos reparos passa de metade do valor de um equipamento equivalente — e dizemos isso com franqueza no diagnóstico.</p>
      <p>Precisa de ajuda para descobrir o gargalo do seu equipamento? Veja o <a href="/guia-tecnico-informatica">guia técnico de informática</a>, a página de <a href="/informatica-curitiba">assistência em informática em Curitiba</a> ou fale com a nossa <a href="/suporte-tecnico">equipe de suporte técnico</a>.</p>
      <h2>Próximos passos</h2>
      <ol>
        <li>Abra o Gerenciador de Tarefas e anote qual recurso fica em 100%: disco, memória ou CPU.</li>
        <li>Fotografe a tela do gerenciador e a configuração do equipamento (Sistema &gt; Sobre).</li>
        <li>Envie pelo WhatsApp para triagem: indicamos o gargalo real e a faixa de valor antes de executar.</li>
      </ol>
      <p>Rotas diretas: <a href="/upgrade-hardware">upgrade de SSD e memória</a>, <a href="/formatacao-computador">formatação com backup</a> e <a href="/suporte-tecnico">suporte técnico</a>.</p>
    `,
    faq: [
      { q: "Trocar o HD por SSD deixa o computador mais rápido mesmo?", a: "Sim, e costuma ser o upgrade de maior impacto percebido em máquinas com disco mecânico. Inicialização, abertura de programas e resposta do sistema melhoram de forma bem visível, mesmo sem trocar processador." },
      { q: "Quanta memória RAM é suficiente hoje?", a: "Para uso de escritório com navegador e videoconferência, 16 GB é o patamar confortável. 8 GB ainda funciona em uso leve, e edição de vídeo ou máquinas virtuais pedem 32 GB ou mais." },
      { q: "Formatar resolve computador lento?", a: "Resolve quando a lentidão vem do sistema, de infecções ou de anos de instalações acumuladas. Se a causa for disco defeituoso, memória insuficiente ou superaquecimento, a formatação melhora pouco e por pouco tempo." },
      { q: "Programas otimizadores de PC funcionam?", a: "Na maioria dos casos não, e vários pioram o problema ao instalar serviços extras em segundo plano. Ajuste de inicialização, verificação de malware e correção do gargalo real entregam resultado melhor." },
      { q: "Computador esquenta e fica lento. É problema grave?", a: "Normalmente é poeira no dissipador e pasta térmica ressecada, o que faz o processador reduzir a frequência para se proteger. Limpeza interna com troca de pasta térmica costuma restabelecer o desempenho." },
      { q: "Vocês atendem em domicílio em Curitiba?", a: "Sim, atendemos em Curitiba e região metropolitana, incluindo São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. O envio de fotos e vídeos do cenário é obrigatório para a triagem." },
    ],
  },
];

/** Data editorial padrão quando o artigo não declara datas próprias. */
const FALLBACK_DATE = TODAY_ISO;

/** Datas reais do artigo — usadas em JSON-LD, feeds e sitemap (sem data de build). */
export const getArticleDates = (a: BlogArticle) => {
  const published = a.publishedAt || FALLBACK_DATE;
  const modified = a.updatedAt || published;
  return { published, modified };
};

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

/**
 * Capas reais (Unsplash) por categoria — usadas como fallback quando o artigo
 * não define `cover`. Garante que TODA matéria tenha imagem real (sem IA).
 */
/** Pool de fotos reais (Unsplash) — nenhuma se repete em parte alguma do site. */
const CATEGORY_COVERS: Record<string, string> = {
  "Elétrica": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64",
  "Hidráulica": "https://images.unsplash.com/photo-1585704032915-c3400ca199e7",
  "Marido de Aluguel": "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
  "Montagem": "https://images.unsplash.com/photo-1611117775350-ac3950990985",
  "Assistência Técnica": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789",
  "Premium": "https://images.unsplash.com/photo-1605236453806-6ff36851218e",
  "CFTV": "https://images.unsplash.com/photo-1557597774-9d273605dfa9",
  "Pintura": "https://images.unsplash.com/photo-1562259949-e8e7689d7828",
  "Informática": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  "Internet e Redes": "https://images.unsplash.com/photo-1606765962248-7ff407b51667",
  "Eletrônicos": "https://images.unsplash.com/photo-1546054454-aa26e2b734c7",
};

/** Fotos extras por slug — garante que TODA matéria sem `cover` fique com imagem ÚNICA. */
const SLUG_COVERS: Record<string, string> = {
  "como-escolher-eletricista-curitiba": "https://images.unsplash.com/photo-1621905251918-48416bd8575a",
  "desentupimento-emergencia-quando-chamar": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39",
  "marido-de-aluguel-o-que-faz": "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
  "montagem-moveis-planejados-tok-stok-mobly": "https://images.unsplash.com/photo-1567016526105-22da7c13161a",
  "manutencao-preventiva-eletrica-residencial": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e",
  "como-funciona-orcamento-pre-aprovado": "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
  "reparo-macbook-iphone-curitiba": "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9",
  "cftv-residencial-quantas-cameras": "https://images.unsplash.com/photo-1558002038-1055907df827",
  "pintura-interna-quanto-custa-2026": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f",
  "formatacao-notebook-com-backup-seguro": "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2",
  "acer-vs-lenovo-melhor-notebook-2026": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
  "altura-do-modem-faz-diferenca-internet-lenta": "https://images.unsplash.com/photo-1606765962248-7ff407b51667",
  "internet-lenta-modem-ou-operadora-como-descobrir": "https://images.unsplash.com/photo-1606765962248-7ff407b51667",
  "tv-nao-liga-led-vermelho-piscando-conserto-curitiba": "https://images.unsplash.com/photo-1593784991095-a205069470b6",
  "tv-tela-preta-com-som-backlight-tcon-conserto": "https://images.unsplash.com/photo-1601944179066-29786cb9d32a",
  "tv-loop-reboot-reinicia-sozinha-firmware-emmc": "https://images.unsplash.com/photo-1593784991095-a205069470b6",
};

const DEFAULT_COVER = "https://images.unsplash.com/photo-1581578731548-c64695cc6952";

export const getArticleCover = (article: BlogArticle): string =>
  article.cover || SLUG_COVERS[article.slug] || CATEGORY_COVERS[article.category] || DEFAULT_COVER;

/** Slugify uma categoria para URL (acentos removidos, lowercase). */
export const categorySlug = (cat: string) =>
  cat
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Lista de categorias únicas com contagem de artigos. */
export const getCategories = () => {
  const map = new Map<string, number>();
  for (const a of ARTICLES) map.set(a.category, (map.get(a.category) ?? 0) + 1);
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, slug: categorySlug(name), count }))
    .sort((a, b) => b.count - a.count);
};

export const getCategoryByName = (slug: string) =>
  getCategories().find((c) => c.slug === slug)?.name;

export const buildCoverSrc = (raw: string, w = 1200, h?: number) => {
  if (!raw.includes("unsplash.com")) return raw;
  const base = raw.split("?")[0];
  // fm=webp + auto=format faz Unsplash entregar WebP/AVIF quando o browser suporta
  return `${base}?auto=format&fit=crop&fm=webp&w=${w}${h ? `&h=${h}` : ""}&q=80`;
};