import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import {
  Cpu, Clock, ShieldCheck, ClipboardCheck, PackageCheck, AlertTriangle,
  Gamepad2, Briefcase, Building2, MonitorCog,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import PcBuildWizard from "@/components/PcBuildWizard";
import EnterpriseHero from "@/components/enterprise/EnterpriseHero";
import BusinessScopeIndicators from "@/components/enterprise/BusinessScopeIndicators";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/servicos/montagem-de-pc`;
const CITY = "Curitiba";

/** Escopo auditado — apenas o que e executado de fato. Sem promessa de FPS. */
const escopo = [
  "Montagem física completa do desktop ou PC Gamer, a partir das peças escolhidas",
  "Avaliação de compatibilidade entre placa-mãe, processador, memória, armazenamento e placa de vídeo",
  "Dimensionamento de fonte e verificação de consumo do conjunto",
  "Instalação e validação da refrigeração (air cooler ou water cooler) e aplicação de pasta térmica",
  "Organização de cabos e conferência de fluxo de ar do gabinete",
  "Configuração de BIOS/UEFI: ordem de boot, perfil de memória (XMP/EXPO) e curvas de ventoinha",
  "Instalação do sistema operacional e dos drivers oficiais do fabricante",
  "Testes finais de memória, temperatura sob carga e estabilidade antes da entrega",
];

const naoIncluso = [
  "Overclock de processador, memória ou placa de vídeo",
  "Promessa de FPS, pontuação em benchmark ou desempenho em jogo específico",
  "Fornecimento de peças sem orçamento prévio aprovado",
  "Reparo eletrônico em nível de componente (placa-mãe, GPU) — esse atendimento é de assistência especializada",
];

const precoTabela = [
  { item: "Avaliação de compatibilidade da lista de peças (remota ou presencial)", price: "R$ 99,99", duration: "até 20 min" },
  { item: "Montagem completa de desktop / PC Gamer com testes finais", price: "Avaliação técnica", duration: "3h a 5h" },
  { item: "Migração de peças de um gabinete para outro", price: "Avaliação técnica", duration: "2h a 4h" },
  { item: "Instalação de sistema, drivers oficiais e testes (sem montagem)", price: "Avaliação técnica", duration: "1h30 a 3h" },
];

const checklistEntrega = [
  { t: "BIOS/UEFI", d: "Boot configurado, perfil XMP/EXPO da memória ativo, data/hora e curvas de ventoinha ajustadas." },
  { t: "Drivers oficiais", d: "Chipset, rede, áudio e vídeo instalados a partir do site do fabricante — nunca de repositórios de terceiros." },
  { t: "Teste de memória", d: "MemTest executado até a conclusão dos ciclos, sem erros registrados." },
  { t: "Teste de temperatura", d: "Leitura de temperatura de CPU e GPU sob carga, comparada ao limite especificado pelo fabricante." },
  { t: "Teste de estabilidade", d: "Teste de stress prolongado para verificar se o conjunto se mantém estável, sem travamento ou desligamento." },
  { t: "Conferência final", d: "Portas, áudio, rede, armazenamento reconhecido e inicialização limpa validados na sua frente ou em vídeo." },
];

const politicaPecas = [
  { t: "Compatibilidade", d: "Conferimos a lista antes de montar. Se alguma peça for incompatível, avisamos e paramos a montagem — não substituímos nada por conta própria." },
  { t: "Procedência", d: "Aceitamos peças fornecidas por você, novas ou usadas, de qualquer loja. Registramos em foto o estado de cada item recebido." },
  { t: "Integridade", d: "Peça que chegar com dano visível, lacre violado ou defeito de fábrica é fotografada e reportada antes de qualquer instalação." },
  { t: "Prazo de troca", d: "O prazo de troca de peça fornecida por você é o do fornecedor onde comprou. Emitimos laudo técnico descrevendo o defeito para apoiar sua solicitação de troca ou garantia." },
];

const provider = {
  "@type": "LocalBusiness",
  name: "Mestre dos Serviços",
  url: SITE,
  telephone: "+5541997452053",
  address: { "@type": "PostalAddress", addressLocality: CITY, addressRegion: "PR", addressCountry: "BR" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Montagem de computador e PC Gamer",
  name: `Montagem de computador e PC Gamer em ${CITY}`,
  description:
    "Montagem de desktop e PC Gamer em Curitiba: avaliação de compatibilidade, dimensionamento de fonte, refrigeração, BIOS/UEFI, drivers oficiais e testes de memória, temperatura e estabilidade antes da entrega. Aceitamos peças fornecidas pelo cliente.",
  provider,
  areaServed: { "@type": "City", name: CITY },
  url: URL,
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceCurrency: "BRL",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "BRL",
      minPrice: "99.99",
      description: "Avaliação de compatibilidade a partir de R$ 99,99. Montagem completa sob avaliação técnica, pois varia conforme o conjunto de peças.",
    },
  },
};

const faqs = [
  {
    q: "Vocês montam workstation para trabalho profissional?",
    a: "Sim. Montamos estações de trabalho para cargas mais exigentes, como desenho técnico, modelagem, renderização, edição, análise de dados e desenvolvimento. A configuração é definida a partir do levantamento de requisitos: programas usados, tamanho dos arquivos, quantidade de aplicações simultâneas, monitores, armazenamento e necessidade de expansão.",
  },
  {
    q: "É possível garantir desempenho em um programa específico?",
    a: "Não. A montagem correta não garante desempenho específico em um programa. A configuração deve ser definida a partir dos requisitos da aplicação, do tipo de projeto e do orçamento disponível — sem promessa de FPS, tempo de renderização ou certificação.",
  },
  {
    q: "Vocês montam PC Gamer do zero com as peças que eu comprar?",
    a: "Sim. Montamos desktops e PCs Gamer completos a partir das peças escolhidas por você. Antes de montar, conferimos a compatibilidade entre placa-mãe, processador, memória, armazenamento e placa de vídeo, além do dimensionamento da fonte.",
  },
  {
    q: "Vocês aceitam peças que eu já tenho ou comprei em outra loja?",
    a: "Aceitamos peças fornecidas pelo cliente, novas ou usadas, de qualquer procedência. Registramos em foto o estado de cada item no recebimento e avisamos antes de montar se algo estiver incompatível ou com dano visível.",
  },
  {
    q: "Qual a diferença entre garantia da peça e garantia da mão de obra?",
    a: "Peça fornecida por você: a garantia da peça é do fornecedor onde você comprou; nossa responsabilidade cobre a montagem e a configuração que executamos. Peça adquirida através da Mestre dos Serviços: garantia da peça e da mão de obra ficam conosco.",
  },
  {
    q: "Qual o prazo para trocar uma peça que chegou com defeito?",
    a: "O prazo é o do fornecedor onde a peça foi comprada. Assim que identificamos o defeito, emitimos um laudo técnico descrevendo o problema para você acionar a troca ou a garantia junto à loja.",
  },
  {
    q: "Quais testes vocês fazem antes de entregar o computador?",
    a: "Executamos teste de memória (MemTest), leitura de temperatura de CPU e GPU sob carga e teste de estabilidade prolongado. Também conferimos BIOS/UEFI, drivers oficiais, portas, áudio, rede e reconhecimento do armazenamento.",
  },
  {
    q: "Vocês fazem overclock?",
    a: "Não. Overclock está fora do escopo deste serviço e é uma exclusão expressa da garantia de montagem e configuração. Ativamos apenas o perfil de memória homologado pelo fabricante (XMP/EXPO).",
  },
  {
    q: "Vocês garantem determinado FPS ou pontuação em benchmark?",
    a: "Não trabalhamos com promessa de desempenho. O resultado depende das peças escolhidas, do jogo e das configurações usadas. O que garantimos é a montagem correta, a configuração adequada e a estabilidade comprovada em teste.",
  },
  {
    q: "Quanto custa a montagem?",
    a: "A avaliação de compatibilidade da lista de peças parte de R$ 99,99 (até 20 minutos). O valor da montagem completa depende de avaliação técnica, pois varia conforme o conjunto de peças, o tipo de refrigeração e o gabinete. Envie fotos e a lista pelo WhatsApp para receber o valor.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE },
    { "@type": "ListItem", position: 2, name: "Serviços", item: `${SITE}/servicos` },
    { "@type": "ListItem", position: 3, name: "Informática em Curitiba", item: `${SITE}/informatica-curitiba` },
    { "@type": "ListItem", position: 4, name: "Montagem de computador e PC Gamer", item: URL },
  ],
};

/** Indicadores de escopo de execução — não descrevem plano, recorrência ou suporte contínuo. */
const indicadoresEscopo = [
  { icon: ClipboardCheck, label: "Escopo fechado por montagem" },
  { icon: PackageCheck, label: "Peças do cliente aceitas" },
  { icon: ShieldCheck, label: "Testes conferidos antes da entrega" },
  { icon: Clock, label: "Serviço por execução, sem mensalidade" },
];

const TOC = [
  { id: "escopo", label: "O que está incluso" },
  { id: "contextos", label: "Para quem é indicado" },
  { id: "compatibilidade", label: "Compatibilidade" },
  { id: "bios", label: "BIOS e drivers" },
  { id: "valores", label: "Valores e tempo estimado" },
  { id: "politica-pecas", label: "Peças fornecidas por você" },
  { id: "garantia", label: "Garantia delimitada" },
  { id: "checklist", label: "Checklist antes da entrega" },
  { id: "faq", label: "Perguntas frequentes" },
];

/** Contextos de uso — orientam a conversa, não criam página nem configuração fechada. */
const contextosUso = [
  {
    icon: MonitorCog,
    t: "Uso geral",
    d: "Estudo, navegação, trabalho de escritório e multitarefa do dia a dia.",
    itens: ["Prioridade em armazenamento rápido e memória suficiente", "Refrigeração simples costuma bastar", "Gabinete compacto é viável"],
  },
  {
    icon: Gamepad2,
    t: "PC Gamer",
    d: "Jogos, com peso maior na placa de vídeo e na dissipação de calor.",
    itens: ["Placa de vídeo e fonte dimensionadas juntas", "Refrigeração conforme o consumo do conjunto", "Espaço para expansão futura no gabinete"],
  },
  {
    icon: Briefcase,
    t: "Workstation",
    d: "Arquivos grandes, programas exigentes e várias aplicações abertas.",
    itens: ["Memória conforme o tamanho dos projetos", "Armazenamento separado para sistema, projetos e cópias", "GPU somente quando a aplicação usa aceleração compatível"],
  },
  {
    icon: Building2,
    t: "Empresa",
    d: "Estação de trabalho padronizada, com manutenção e cópia previstas desde a montagem.",
    itens: ["Configuração repetível entre estações", "Suporte a múltiplos monitores", "Rotina de manutenção e backup definida"],
  },
];

/** Pontos verificados antes de montar. Resumo, não manual técnico. */
const compatibilidade = [
  ["Socket e chipset", "A placa-mãe precisa aceitar o processador escolhido, inclusive a geração."],
  ["Memória", "Tipo, velocidade e quantidade de módulos suportados pela placa e pelo processador."],
  ["Fonte", "Potência e conectores compatíveis com o consumo real do conjunto."],
  ["Conectores", "Vídeo, armazenamento, painel frontal e alimentação da placa de vídeo."],
  ["Dimensões e gabinete", "Altura do cooler, comprimento da placa de vídeo e espaço para os cabos."],
  ["Refrigeração", "Compatível com o socket e com a carga térmica prevista."],
  ["Armazenamento", "Interface, formato e quantidade de portas disponíveis."],
  ["Firmware", "Versão de BIOS que reconhece o processador e a memória escolhidos."],
];

const webPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: `Montagem de computador e PC Gamer em ${CITY}`,
  description:
    "Montagem de desktop e PC Gamer com avaliação de compatibilidade, configuração de BIOS/UEFI, drivers oficiais e testes de memória, temperatura e estabilidade antes da entrega.",
  url: URL,
  inLanguage: "pt-BR",
  isPartOf: { "@type": "WebSite", name: "Mestre dos Serviços", url: SITE },
};

const MontagemDePc = () => (
  <>
    <Helmet>
      <title>Montagem de PC Gamer e Computador em Curitiba | Testes Antes da Entrega</title>
      <meta
        name="description"
        content="Montagem de computador e PC Gamer em Curitiba com avaliação de compatibilidade, BIOS/UEFI, drivers oficiais e testes de memória, temperatura e estabilidade. Aceitamos peças do cliente. WhatsApp."
      />
      <link rel="canonical" href={URL} />
      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
      <script type="application/ld+json">{JSON.stringify(webPage)}</script>
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <EnterpriseHero
          icon={Cpu}
          eyebrow="Serviço por execução · Curitiba e região"
          title="Montagem de computador e PC Gamer em Curitiba"
          ctaService="Montagem de PC"
          ctaLabel="Enviar a lista de peças"
          breadcrumbs={[
            { label: "Início", to: "/" },
            { label: "Serviços", to: "/servicos" },
            { label: "Informática em Curitiba", to: "/informatica-curitiba" },
            { label: "Montagem de PC" },
          ]}
          summary={
            <>
              <p className="text-secondary font-semibold">
                Montagem, configuração e testes documentados antes da entrega.
              </p>
              <p>
                Trabalhamos com as peças que você escolher, conferimos a compatibilidade antes de montar e só entregamos
                depois de validar memória, temperatura e estabilidade. Sem promessa de desempenho: o que combinamos é o
                procedimento, não o número no benchmark.
              </p>
            </>
          }
          footer={<BusinessScopeIndicators indicators={indicadoresEscopo} tone="onDark" />}
        />

        <div className="container max-w-4xl pt-8">
          <PageTableOfContents items={TOC} />
        </div>

        <section className="py-10 border-b bg-muted/30">
          <div className="container max-w-3xl mx-auto text-center">
            <h2 className="font-display text-2xl font-bold mb-2">
              Mini-orçamento: responda 4 perguntas e a mensagem sai pronta
            </h2>
            <p className="text-muted-foreground text-sm md:text-base mb-6">
              Uso pretendido, configuração, origem das peças e cidade/bairro entram automaticamente na mensagem do
              WhatsApp, com o aceite dos termos registrado antes do envio. Você também pode baixar o checklist de
              entrega que aplicamos em toda montagem — o mesmo arquivo é enviado no WhatsApp após o atendimento.
            </p>
            <PcBuildWizard defaultCity={CITY} />
            <p className="text-xs text-muted-foreground mt-4">
              Ao enviar, geramos uma pré-Ordem de Serviço em PDF com protocolo — prova de abertura do atendimento.{" "}
              <Link to="/servicos/montagem-de-pc/como-funciona" className="underline text-primary">
                Veja as etapas e os prazos do atendimento
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border bg-card p-6">
              <h2 id="escopo" className="font-display text-xl font-bold mb-4 scroll-mt-24">O que está incluso no serviço</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {escopo.map((i) => (
                  <li key={i} className="flex gap-2"><span className="text-secondary">•</span><span>{i}</span></li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="h-5 w-5 text-muted-foreground" />
                <h2 className="font-display text-xl font-bold">O que não fazemos</h2>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {naoIncluso.map((i) => (
                  <li key={i} className="flex gap-2"><span>•</span><span>{i}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-14 bg-muted/40">
          <div className="container max-w-4xl">
            <h2 id="contextos" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              Para quem é indicado
            </h2>
            <p className="text-muted-foreground mb-6">
              O procedimento é o mesmo em todos os casos; o que muda é onde o orçamento é concentrado. Não existe
              configuração universal — o conjunto é definido a partir do seu uso.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {contextosUso.map((c) => {
                const Icon = c.icon;
                return (
                  <article key={c.t} className="rounded-xl border bg-card p-5">
                    <h3 className="mb-1 flex items-center gap-2 font-semibold">
                      <Icon className="h-4 w-4 text-secondary" aria-hidden /> {c.t}
                    </h3>
                    <p className="mb-3 text-sm text-muted-foreground">{c.d}</p>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {c.itens.map((i) => (
                        <li key={i} className="flex gap-2"><span aria-hidden className="text-secondary">•</span><span>{i}</span></li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
            <EditorialCallout variant="limites" title="Desempenho depende do conjunto" className="mt-6">
              <p>
                O resultado final depende das peças escolhidas, do software usado e das configurações aplicadas. A
                montagem correta garante que o conjunto funcione de forma estável — não um número de FPS, um tempo de
                renderização ou uma pontuação em benchmark.
              </p>
            </EditorialCallout>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="compatibilidade" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              Compatibilidade verificada antes da montagem
            </h2>
            <p className="text-muted-foreground mb-6">
              A conferência acontece com a lista de peças em mãos, antes de qualquer parafuso. Se algo não fecha,
              avisamos e paramos — nada é substituído por conta própria.
            </p>
            <dl className="grid gap-3 sm:grid-cols-2">
              {compatibilidade.map(([t, d]) => (
                <div key={t} className="rounded-xl border bg-card p-4">
                  <dt className="font-semibold text-sm">{t}</dt>
                  <dd className="text-sm text-muted-foreground mt-1">{d}</dd>
                </div>
              ))}
            </dl>
            <EditorialCallout variant="verificamos" title="Compatibilidade antes da compra" className="mt-6">
              <p>
                A avaliação da lista pode ser feita antes de você comprar as peças, de forma remota ou presencial. É o
                momento mais barato para descobrir uma incompatibilidade — depois da compra, a troca passa a depender do
                prazo da loja. Consulte também a{" "}
                <Link to="/tabela-de-precos" className="underline text-primary">tabela de preços</Link> e o{" "}
                <Link to="/servicos/manutencao-de-computador" className="underline text-primary">
                  escopo da manutenção de computador
                </Link>.
              </p>
            </EditorialCallout>
          </div>
        </section>

        <section className="py-14 bg-muted/40">
          <div className="container max-w-4xl">
            <h2 id="bios" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
              BIOS e drivers: quando uma atualização pode ser necessária
            </h2>
            <p className="text-muted-foreground mb-6">
              Atualizar firmware não é rotina. Só é feito quando existe motivo técnico e com a sua autorização
              registrada.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                ["Compatibilidade", "A placa-mãe saiu de fábrica com uma versão que não reconhece o processador ou a memória escolhidos."],
                ["Estabilidade", "Há correção publicada pelo fabricante para um comportamento que aparece no conjunto montado."],
                ["Suporte ao componente", "Um componente novo passou a ser suportado apenas a partir de determinada versão."],
                ["Versão", "Trabalhamos com a versão indicada pelo fabricante da placa, não com a mais recente por padrão."],
                ["Risco", "Atualização de firmware interrompida pode inutilizar a placa. Por isso não é feita sem necessidade."],
                ["Autorização", "A decisão é sua, informada do motivo e do risco antes da execução."],
              ].map(([t, d]) => (
                <li key={t} className="rounded-xl border bg-card p-4">
                  <p className="font-semibold text-sm">{t}</p>
                  <p className="text-sm text-muted-foreground mt-1">{d}</p>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground mt-3">
              Os drivers são sempre obtidos no site oficial do fabricante do componente.
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 id="valores" className="font-display text-2xl md:text-3xl font-bold text-center mb-8 scroll-mt-24">Valores e tempo estimado</h2>
            <div className="rounded-xl border bg-card overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-4 text-sm font-semibold">Serviço</th>
                    <th className="p-4 text-sm font-semibold">Valor</th>
                    <th className="p-4 text-sm font-semibold">Tempo estimado</th>
                  </tr>
                </thead>
                <tbody>
                  {precoTabela.map((r) => (
                    <tr key={r.item} className="border-t">
                      <td className="p-4">{r.item}</td>
                      <td className="p-4 font-semibold text-primary">{r.price}</td>
                      <td className="p-4 text-muted-foreground"><span className="flex items-center gap-2"><Clock className="h-4 w-4" />{r.duration}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              O valor da montagem depende de avaliação técnica e varia conforme o conjunto de peças, o tipo de refrigeração e o
              gabinete. Peças não estão inclusas. Enviar fotos e a lista de componentes pelo WhatsApp é obrigatório para
              orçamento.
            </p>
          </div>
        </section>

        <section className="py-14 bg-muted/40">
          <div className="container max-w-4xl">
            <div className="flex items-center justify-center gap-2 mb-3">
              <PackageCheck className="h-6 w-6 text-secondary" />
              <h2 id="politica-pecas" className="font-display text-2xl md:text-3xl font-bold text-center scroll-mt-24">Política para peças fornecidas pelo cliente</h2>
            </div>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
              Você pode fornecer todas as peças. As regras abaixo valem para qualquer componente que não tenha sido
              adquirido através da Mestre dos Serviços.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {politicaPecas.map((p) => (
                <div key={p.t} className="rounded-xl border bg-card p-5">
                  <h3 className="font-semibold mb-2">{p.t}</h3>
                  <p className="text-sm text-muted-foreground">{p.d}</p>
                </div>
              ))}
            </div>
            <EditorialCallout variant="autorizar" title="Peças fornecidas pelo cliente" className="mt-6">
              <p>
                Conferimos procedência, acessórios e integridade de cada item no recebimento, com registro em foto.
                Peça usada pode ter defeito prévio não visível, e defeito de fabricação não é de nossa
                responsabilidade — nesse caso emitimos laudo técnico para você acionar o fornecedor. A garantia da peça
                continua sendo de quem vendeu; a nossa cobre a montagem e a configuração. Regras completas e prazos de
                troca na{" "}
                <Link to="/politica-pecas-do-cliente" className="underline text-primary">
                  política de peças do cliente
                </Link>.
              </p>
            </EditorialCallout>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <div className="flex items-center justify-center gap-2 mb-6">
              <ShieldCheck className="h-6 w-6 text-secondary" />
              <h2 id="garantia" className="font-display text-2xl md:text-3xl font-bold text-center scroll-mt-24">Garantia delimitada</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">Garantia de montagem</h3>
                <p className="text-sm text-muted-foreground">
                  Cobre encaixe, fixação, cabeamento interno, aplicação de pasta térmica e instalação da refrigeração
                  executados por nós.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">Garantia de configuração</h3>
                <p className="text-sm text-muted-foreground">
                  Cobre BIOS/UEFI, instalação do sistema e drivers oficiais. Reconfiguramos sem custo se algo do que
                  ajustamos deixar de funcionar.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">Garantia da peça</h3>
                <p className="text-sm text-muted-foreground">
                  Peça fornecida por você: garantia do fornecedor onde comprou. Peça adquirida através da Mestre dos
                  Serviços: garantia de peça e de mão de obra conosco.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">Garantia do fabricante</h3>
                <p className="text-sm text-muted-foreground">
                  Defeito de fabricação é tratado pelo fabricante ou pela loja, no prazo deles. Emitimos laudo técnico
                  descrevendo o defeito para apoiar a solicitação.
                </p>
              </div>
            </div>
            <div className="mt-5 rounded-xl border border-dashed bg-card p-5 text-sm text-muted-foreground">
              <strong className="text-foreground">Exclusões:</strong> overclock de qualquer componente, uso inadequado,
              violação de lacre, abertura por terceiros, danos causados por rede elétrica, líquidos ou transporte feito
              pelo cliente, e desempenho em jogos ou benchmarks.
            </div>
          </div>
        </section>

        <section className="py-14 bg-muted/40">
          <div className="container max-w-4xl">
            <div className="flex items-center justify-center gap-2 mb-6">
              <ClipboardCheck className="h-6 w-6 text-secondary" />
              <h2 id="checklist" className="font-display text-2xl md:text-3xl font-bold text-center scroll-mt-24">Checklist final antes da entrega</h2>
            </div>
            <ol className="space-y-3">
              {checklistEntrega.map((c, i) => (
                <li key={c.t} className="flex gap-4 rounded-xl border bg-card p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-sm font-bold text-secondary">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{c.t}</h3>
                    <p className="text-sm text-muted-foreground">{c.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-xs text-muted-foreground mt-3">
              O checklist é conferido item a item na entrega. Nenhuma etapa mede ou promete FPS.
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-3xl">
            <h2 id="faq" className="font-display text-2xl md:text-3xl font-bold text-center mb-8 scroll-mt-24">Perguntas frequentes</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <details key={f.q} className="bg-card rounded-xl border p-5">
                  <summary className="cursor-pointer font-semibold">{f.q}</summary>
                  <p className="mt-3 text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-muted/40">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Workstation e estações de trabalho pesadas</h2>
            <p className="text-muted-foreground mb-6">
              Montamos também máquinas para uso profissional intenso — edição de vídeo, CAD, modelagem 3D, renderização,
              contabilidade com múltiplos sistemas abertos e desenvolvimento. O trabalho é o mesmo do PC Gamer: montagem,
              compatibilidade, refrigeração, BIOS/UEFI, drivers oficiais e testes finais. <strong>Não prometemos desempenho
              em software específico</strong> — indicamos peças conforme o requisito publicado pelo fabricante do programa.
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">Checklist de requisitos (antes do orçamento)</h3>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li>• Quais programas serão usados e a versão de cada um</li>
                  <li>• Requisito oficial publicado pelo fabricante do software</li>
                  <li>• Tamanho médio dos arquivos e projetos em uso simultâneo</li>
                  <li>• Necessidade de placa de vídeo profissional ou de vídeo integrado</li>
                  <li>• Quantidade de monitores e resolução de cada um</li>
                  <li>• Volume de armazenamento e política de backup</li>
                  <li>• Necessidade de rede cabeada e de acesso a pastas compartilhadas</li>
                  <li>• Horas de uso contínuo por dia (define refrigeração e fonte)</li>
                </ul>
              </div>
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">Critérios de validação na entrega</h3>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li>• MemTest concluído sem erro</li>
                  <li>• Temperatura de CPU e GPU sob carga dentro do limite do fabricante</li>
                  <li>• Teste de estabilidade prolongado sem travamento ou desligamento</li>
                  <li>• Drivers oficiais instalados a partir do site do fabricante</li>
                  <li>• Todos os monitores reconhecidos na resolução nativa</li>
                  <li>• Armazenamento reconhecido e rede funcionando</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-3">
                  <strong>Exclusões:</strong> não garantimos tempo de renderização, contagem de FPS, compatibilidade com
                  licença ou plugin de terceiros, nem suporte funcional ao software. Certificação de driver profissional
                  (ex.: ISV) depende do fabricante da placa, não de nós.
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-5 mt-5">
              <div className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold mb-2">O que define cada componente</h3>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li>• <strong>Processador:</strong> tipo de carga e duração das tarefas.</li>
                  <li>• <strong>Memória:</strong> volume de projetos, arquivos e aplicações simultâneas.</li>
                  <li>• <strong>Placa de vídeo:</strong> relevante só quando a aplicação usa aceleração gráfica compatível.</li>
                  <li>• <strong>Armazenamento:</strong> sistema, programas, arquivos, cache, projetos e backup.</li>
                  <li>• <strong>Fonte e refrigeração:</strong> compatíveis com o conjunto e com a carga prevista.</li>
                </ul>
              </div>
              <div className="rounded-xl border bg-muted/40 p-5">
                <h3 className="font-semibold mb-2">Levantamento antes de indicar peças</h3>
                <p className="text-sm text-muted-foreground">
                  Não existe configuração universal. Consideramos programas utilizados, tamanho dos arquivos, aplicações
                  simultâneas, quantidade e resolução dos monitores, uso de CPU, memória e GPU, armazenamento,
                  necessidade de expansão, orçamento, vida útil esperada e compatibilidade entre as peças.
                </p>
                <p className="text-sm text-muted-foreground mt-3">
                  <strong>A montagem correta não garante desempenho específico em um programa.</strong> A configuração
                  deve ser definida a partir dos requisitos da aplicação, do tipo de projeto e do orçamento disponível.
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-5">
              Máquinas para uso empresarial?{" "}
              <Link to="/assistencia-tecnica-empresas-curitiba" className="text-primary underline underline-offset-4">
                Hub de assistência técnica para empresas em Curitiba
              </Link>{" "}
              ·{" "}
              <Link to="/suporte-tecnico" className="text-primary underline underline-offset-4">Suporte técnico remoto</Link>{" "}
              ·{" "}
              <Link to="/rede-wifi" className="text-primary underline underline-offset-4">Redes e Wi-Fi</Link>{" "}
              ·{" "}
              <Link to="/guias/como-escolher-uma-workstation" className="text-primary underline underline-offset-4">
                Guia: como escolher uma workstation
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-2">Serviços relacionados</h2>
            <p className="text-sm text-muted-foreground mb-5">
              Cada página abaixo trata de uma necessidade diferente — escolha a que corresponde ao seu caso para não
              pagar por um serviço maior do que o necessário.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <Link to="/servicos/manutencao-de-computador" className="rounded-xl border bg-card p-5 hover:border-secondary transition-colors">
                <h3 className="font-semibold mb-1">Manutenção de computador</h3>
                <p className="text-sm text-muted-foreground">
                  Para máquina já montada que está lenta, travando, superaquecendo ou não liga. Limpeza, diagnóstico e reparo.
                </p>
              </Link>
              <Link to="/servicos/upgrade-ssd-ram" className="rounded-xl border bg-card p-5 hover:border-secondary transition-colors">
                <h3 className="font-semibold mb-1">Upgrade de SSD e memória RAM</h3>
                <p className="text-sm text-muted-foreground">
                  Para quem quer melhorar o computador atual sem montar outro: troca de HD por SSD, ampliação de RAM e clonagem.
                </p>
              </Link>
              <Link to="/informatica-curitiba" className="rounded-xl border bg-card p-5 hover:border-secondary transition-colors">
                <h3 className="font-semibold mb-1">Informática em Curitiba</h3>
                <p className="text-sm text-muted-foreground">
                  Página-pilar com todo o atendimento de TI: suporte, redes, formatação e assistência a computadores.
                </p>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 bg-secondary">
          <div className="container text-center">
            <ShieldCheck className="h-10 w-10 text-secondary-foreground mx-auto mb-3" />
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-2">
              Envie a lista de peças e receba o orçamento
            </h2>
            <p className="text-secondary-foreground/80 mb-6">
              O envio de fotos e vídeos das peças ou do equipamento é obrigatório para iniciar o atendimento.
            </p>
            <WhatsAppCTAButton placement="final" variant="default" size="xl" noticeClassName="text-secondary-foreground/80" />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  </>
);

export default MontagemDePc;