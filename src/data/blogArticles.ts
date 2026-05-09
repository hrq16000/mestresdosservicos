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
    excerpt: "Entenda a autorização inicial de R$ 300,00 para diagnóstico, prazos médios de reparo e a política de cancelamento de R$ 90,00.",
    keywords: "orçamento técnico, conserto eletrodoméstico curitiba",
    category: "Assistência Técnica",
    readTime: "4 min",
    contentHtml: `
      <p>O modelo de <strong>orçamento pré-aprovado</strong> evita surpresas para o cliente e protege o tempo do técnico. Funciona assim:</p>
      <h2>1. Autorização de R$ 300,00 para diagnóstico</h2>
      <p>Ao agendar o serviço, o cliente autoriza R$ 300,00 referentes ao diagnóstico técnico (deslocamento + análise + relatório). Esse valor é integralmente abatido se o reparo for aprovado.</p>
      <h2>2. Orçamento detalhado em até 24h</h2>
      <p>Após a análise, o técnico envia o orçamento por escrito (peças, mão de obra, prazo, garantia).</p>
      <h2>3. Cliente aprova ou desiste</h2>
      <p>Se aprovar, o reparo segue. Se desistir, é cobrada a taxa de cancelamento de R$ 90,00 (cobrindo deslocamento e tempo do técnico). O equipamento é devolvido sem alteração.</p>
      <p>Esse modelo está em conformidade com o <strong>CDC (art. 40)</strong> — orçamento prévio é direito do consumidor.</p>
    `,
    faq: [
      { q: "O que acontece se eu aprovar o orçamento?", a: "Os R$ 300,00 da autorização inicial são abatidos do valor final do reparo." },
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
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);