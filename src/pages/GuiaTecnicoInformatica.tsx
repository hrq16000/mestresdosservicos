import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { ChevronRight, Cpu, HardDrive, Wifi, ShieldCheck, Thermometer, Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import InformaticaClusterLinks from "@/components/InformaticaClusterLinks";

const SITE = "https://www.mestredosservicos.com.br";
const URL = `${SITE}/guia-tecnico-informatica`;

const SUMARIO = [
  { id: "diagnostico", label: "Como diagnosticar antes de gastar" },
  { id: "nao-liga", label: "Equipamento não liga" },
  { id: "lentidao", label: "Lentidão e travamentos" },
  { id: "rede", label: "Internet, Wi-Fi e rede" },
  { id: "dados", label: "Dados, backup e segurança" },
  { id: "temperatura", label: "Temperatura e limpeza" },
  { id: "quando-chamar", label: "Quando chamar um técnico" },
  { id: "faq", label: "Perguntas frequentes" },
  { id: "proximos-passos", label: "Próximos passos" },
];

const BLOCOS = [
  {
    id: "nao-liga",
    icon: Cpu,
    title: "Equipamento não liga",
    body: [
      "Separe o sintoma real: nada acontece, liga e desliga em segundos, liga com tela preta ou trava na logomarca. Cada um aponta para uma família diferente de causas.",
      "Testes seguros em ordem: outra tomada e outro carregador compatível, hard reset de 30 segundos sem fonte e sem bateria, teste com monitor externo e verificação de módulos de memória.",
      "Bateria inchada, cheiro de queimado ou contato com líquido interrompem os testes caseiros. A partir daí o caminho é bancada com fonte ajustável e medição ponto a ponto.",
    ],
    link: { to: "/blog/notebook-nao-liga-o-que-fazer", label: "Guia completo: notebook não liga" },
  },
  {
    id: "lentidao",
    icon: HardDrive,
    title: "Lentidão e travamentos",
    body: [
      "Use o Gerenciador de Tarefas e observe qual recurso fica no limite: disco em 100% indica HD no fim da vida, memória saturada indica falta de RAM, CPU alta em repouso indica processo indevido.",
      "Ordem de investimento com melhor retorno: limpeza de inicialização, verificação de malware, limpeza interna com pasta térmica, SSD e por último memória.",
      "Formatação resolve quando a causa é o sistema. Não substitui disco defeituoso nem compensa memória insuficiente.",
    ],
    link: { to: "/blog/computador-lento-como-resolver", label: "Guia completo: computador lento" },
  },
  {
    id: "rede",
    icon: Wifi,
    title: "Internet, Wi-Fi e rede",
    body: [
      "Antes de trocar roteador, teste com cabo direto no modem. Se a velocidade normaliza, o problema é cobertura ou interferência, não a operadora.",
      "Posição do roteador, canais congestionados em 2,4 GHz e paredes de concreto explicam a maior parte das quedas em apartamentos e escritórios.",
      "Ambientes com muitos usuários pedem projeto: pontos cabeados, mesh bem posicionado e separação de redes para visitantes e equipamentos.",
    ],
    link: { to: "/rede-wifi", label: "Configuração de redes e Wi-Fi" },
  },
  {
    id: "dados",
    icon: ShieldCheck,
    title: "Dados, backup e segurança",
    body: [
      "Backup só existe quando foi testado. Cópia que nunca foi restaurada é expectativa, não proteção.",
      "O padrão prático continua sendo três cópias, em dois meios diferentes, com uma fora do local de trabalho.",
      "Antes de qualquer formatação ou reparo em disco que ainda responde, exija a cópia dos dados registrada na ordem de serviço.",
    ],
    link: { to: "/backup-dados", label: "Backup de dados" },
  },
  {
    id: "temperatura",
    icon: Thermometer,
    title: "Temperatura e limpeza",
    body: [
      "Máquina rápida nos primeiros minutos e arrastada depois é sinal clássico de redução de desempenho por proteção térmica.",
      "Poeira no dissipador e pasta térmica ressecada resolvem-se com limpeza interna, sem troca de peças.",
      "Notebooks usados sobre cama, sofá ou almofada obstruem a entrada de ar e aceleram o problema.",
    ],
    link: { to: "/manutencao-notebook", label: "Manutenção de notebook" },
  },
];

const FAQ = [
  {
    q: "Como saber se o problema do computador é hardware ou software?",
    a: "Se a falha aparece antes do sistema carregar — não liga, apita, trava na logomarca ou reinicia sozinho — a suspeita principal é hardware. Se o equipamento inicia normalmente e a falha é lentidão, erro de programa ou travamento em uso, a investigação começa pelo software.",
  },
  {
    q: "Vale mais a pena consertar ou trocar o equipamento?",
    a: "A referência prática é comparar o orçamento com o valor de mercado de um equipamento equivalente. Acima de cerca de metade desse valor, indicamos avaliar a troca, e dizemos isso abertamente no diagnóstico.",
  },
  {
    q: "Qual upgrade dá mais ganho de desempenho?",
    a: "Em máquinas com disco mecânico, a troca por SSD é o upgrade de maior impacto percebido. Depois vem memória, quando o uso real satura a capacidade instalada.",
  },
  {
    q: "Preciso levar o equipamento ou vocês vão até mim?",
    a: "A maior parte dos serviços é feita em domicílio em Curitiba e região metropolitana. Casos que exigem bancada, como reparo eletrônico, seguem a política de coleta com diagnóstico.",
  },
  {
    q: "Como funciona o orçamento?",
    a: "A triagem é feita por WhatsApp com fotos e vídeos do cenário, obrigatórios para avaliar o caso. Em seguida informamos escopo e faixa de valor, e a execução só começa após sua autorização.",
  },
  {
    q: "Quanto custam os serviços rápidos de informática?",
    a: "Serviços rápidos partem de R$ 99,99 por 20 minutos. Serviços com peça, bancada ou escopo maior são orçados após a triagem, sempre com aprovação prévia.",
  },
  {
    q: "Meu notebook liga mas a tela fica preta — o que isso indica?",
    a: "Tela preta com ventoinha girando costuma apontar para vídeo, cabo flat ou memória mal encaixada. O teste que separa os casos é ligar um monitor externo: se a imagem aparece nele, o problema está na tela ou no flat; se não aparece, a investigação vai para memória, vídeo ou placa-mãe.",
  },
  {
    q: "Formatar o computador apaga meus arquivos?",
    a: "A formatação recria o sistema e apaga a partição escolhida. Por isso, fazemos backup verificado dos arquivos antes de qualquer instalação limpa e conferimos a restauração com você ao final do serviço.",
  },
  {
    q: "Quanto tempo demora uma formatação com backup?",
    a: "Na maior parte dos casos, entre duas e quatro horas, dependendo do volume de dados e da velocidade do disco. Máquinas com disco mecânico e muitos arquivos podem levar mais tempo — informamos a estimativa ainda na triagem.",
  },
  {
    q: "O Wi-Fi cai só em alguns cômodos. É problema do provedor?",
    a: "Quase sempre não. Queda localizada é cobertura: posição do roteador, paredes, interferência de canal ou equipamento antigo. A solução costuma ser reposicionamento, troca de canal, repetidor bem posicionado ou sistema mesh, avaliado no local.",
  },
  {
    q: "Vocês atendem empresas e condomínios?",
    a: "Sim. Atendemos chamados avulsos e contratos recorrentes de suporte, redes e backup para escritórios, clínicas, comércios e condomínios em Curitiba e região metropolitana, com escopo e valor autorizados antes da execução.",
  },
  {
    q: "É seguro entregar o equipamento com meus dados dentro?",
    a: "Sim. Registramos a ordem de serviço, trabalhamos apenas no escopo autorizado e não acessamos arquivos pessoais além do necessário para o reparo. Quando há risco de perda de dados, o backup é feito antes de qualquer intervenção.",
  },
];

const GuiaTecnicoInformatica = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE },
      { "@type": "ListItem", position: 2, name: "TI & Informática", item: `${SITE}/informatica` },
      { "@type": "ListItem", position: 3, name: "Guia técnico de informática", item: URL },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Guia técnico de informática: diagnóstico, manutenção e upgrades",
    description:
      "Guia prático para diagnosticar computadores e notebooks: equipamento que não liga, lentidão, rede, backup, temperatura e quando chamar um técnico.",
    inLanguage: "pt-BR",
    datePublished: "2026-08-08",
    dateModified: "2026-08-08",
    author: { "@type": "Organization", name: "Mestre dos Serviços", url: SITE },
    publisher: {
      "@type": "Organization",
      name: "Mestre dos Serviços",
      logo: { "@type": "ImageObject", url: `${SITE}/logo.jpg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  };

  return (
    <>
      <Helmet>
        <title>Guia Técnico de Informática: Diagnóstico e Manutenção</title>
        <meta
          name="description"
          content="Guia técnico de informática: como diagnosticar computador que não liga, lentidão, falhas de rede, backup e superaquecimento — e quando chamar um técnico em Curitiba."
        />
        <meta
          name="keywords"
          content="guia tecnico informatica, diagnostico computador, notebook nao liga, computador lento, manutencao de computador curitiba"
        />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content="Guia Técnico de Informática | Mestre dos Serviços" />
        <meta
          property="og:description"
          content="Diagnóstico passo a passo de computadores e notebooks antes de contratar serviço."
        />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={URL} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="bg-primary text-primary-foreground py-12 md:py-16">
            <div className="container">
              <nav aria-label="Breadcrumb" className="text-xs text-primary-foreground/70 mb-4 flex items-center gap-1 flex-wrap">
                <Link to="/" className="hover:underline">Início</Link>
                <ChevronRight className="h-3 w-3" />
                <Link to="/informatica" className="hover:underline">TI &amp; Informática</Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-primary-foreground">Guia técnico</span>
              </nav>
              <h1 className="font-display text-3xl md:text-5xl font-bold max-w-3xl">
                Guia técnico de informática: diagnóstico, manutenção e upgrades
              </h1>
              <p className="mt-4 text-primary-foreground/85 max-w-2xl">
                Um método em etapas para descobrir o que está errado no computador ou notebook antes de gastar —
                escrito pela nossa equipe técnica em Curitiba, com base nos atendimentos do dia a dia.
              </p>
              <div className="mt-6">
                <WhatsAppCTAButton
                  placement="hero"
                  defaultService="Informática — diagnóstico"
                  variant="hero"
                  size="lg"
                  noticeClassName="text-primary-foreground/70"
                />
              </div>
            </div>
          </section>

          <section className="py-10 bg-background">
            <div className="container grid lg:grid-cols-[260px_1fr] gap-10">
              <aside className="lg:sticky lg:top-24 self-start">
                <h2 className="font-display text-sm font-bold uppercase tracking-wide text-muted-foreground mb-3">
                  Neste guia
                </h2>
                <ul className="space-y-2 text-sm">
                  {SUMARIO.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="text-foreground/80 hover:text-primary">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>

              <div className="max-w-3xl">
                <section id="diagnostico" className="scroll-mt-24">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-3 flex items-center gap-2">
                    <Search className="h-6 w-6" /> Como diagnosticar antes de gastar
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    Todo atendimento bem-feito começa com a mesma pergunta: qual é o sintoma exato e desde quando ele
                    aparece. Descrições genéricas como "não funciona" levam a trocas de peça desnecessárias. Registre o
                    que acontece, em que momento, com qual mensagem na tela e se houve queda de energia, atualização ou
                    contato com líquido antes da falha.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    Com esse relato, a triagem separa três grupos: falhas de alimentação e hardware, falhas de sistema e
                    falhas de rede. Cada grupo tem uma sequência de testes própria, descrita abaixo. Em todos eles, o
                    princípio é o mesmo: testar do mais barato e reversível para o mais caro e definitivo.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Na nossa operação, o envio de fotos e vídeos do cenário é obrigatório justamente para encurtar essa
                    etapa e evitar orçamento no escuro. Depois da triagem, o escopo e o valor são informados por escrito
                    e a execução só começa com sua autorização.
                  </p>
                </section>

                {BLOCOS.map((b) => (
                  <section key={b.id} id={b.id} className="scroll-mt-24 mt-12">
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-3 flex items-center gap-2">
                      <b.icon className="h-6 w-6" /> {b.title}
                    </h2>
                    {b.body.map((p) => (
                      <p key={p} className="text-muted-foreground leading-relaxed mb-3">
                        {p}
                      </p>
                    ))}
                    <Link to={b.link.to} className="text-sm text-primary font-semibold hover:underline">
                      {b.link.label} →
                    </Link>
                  </section>
                ))}

                <section id="quando-chamar" className="scroll-mt-24 mt-12">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-3">
                    Quando chamar um técnico
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                    <li>Cheiro de queimado, estufamento de bateria ou contato com líquido.</li>
                    <li>Equipamento que não dá nenhum sinal após troca de tomada e carregador.</li>
                    <li>Arquivos importantes em disco que apresenta ruído ou some do sistema.</li>
                    <li>Rede corporativa com quedas recorrentes afetando vários usuários.</li>
                    <li>Qualquer intervenção interna em equipamento ainda na garantia do fabricante.</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-3">
                    Para empresas, o caminho é a{" "}
                    <Link to="/assistencia-tecnica-empresas-curitiba" className="text-primary hover:underline">
                      assistência técnica para empresas
                    </Link>
                    , com chamados recorrentes e escopo autorizado antes da execução.
                  </p>
                </section>

                <section id="faq" className="scroll-mt-24 mt-12">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                    Perguntas frequentes
                  </h2>
                  <dl className="space-y-3">
                    {FAQ.map((f) => (
                      <div key={f.q} className="rounded-xl border border-border bg-card p-4">
                        <dt className="font-semibold text-foreground mb-1">{f.q}</dt>
                        <dd className="text-sm text-muted-foreground leading-relaxed">{f.a}</dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <section id="proximos-passos" className="scroll-mt-24 mt-12">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-3">
                    Próximos passos
                  </h2>
                  <p className="text-muted-foreground mb-5 max-w-2xl">
                    Se o diagnóstico deste guia apontou o caminho, o passo seguinte é a triagem. Envie
                    fotos e vídeos do equipamento e do sintoma pelo WhatsApp — com esse material
                    definimos escopo e faixa de valor antes de qualquer deslocamento ou cobrança.
                  </p>
                  <div className="rounded-2xl border border-border bg-card p-5 md:p-6">
                    <ol className="space-y-2 text-sm text-muted-foreground mb-5 list-decimal pl-5">
                      <li>Descreva o sintoma e quando ele começou.</li>
                      <li>Envie fotos do equipamento e um vídeo curto da falha acontecendo.</li>
                      <li>Receba escopo, prazo e faixa de valor — só então autorize a execução.</li>
                    </ol>
                    <WhatsAppCTAButton
                      defaultService="Informática"
                      defaultCity="Curitiba"
                      placement="final"
                      showNotice
                      surface="guia_informatica_proximos_passos"
                    />
                    <p className="text-xs text-muted-foreground mt-4">
                      Prefere ler antes de contratar?{" "}
                      <Link to="/informatica-curitiba" className="underline font-medium">
                        assistência de informática em Curitiba
                      </Link>
                      ,{" "}
                      <Link to="/formatacao-computador" className="underline font-medium">
                        formatação com backup
                      </Link>{" "}
                      e{" "}
                      <Link to="/upgrade-hardware" className="underline font-medium">
                        upgrade de SSD e memória
                      </Link>
                      .
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </section>

          <InformaticaClusterLinks currentPath="/guia-tecnico-informatica" limit={6} />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default GuiaTecnicoInformatica;