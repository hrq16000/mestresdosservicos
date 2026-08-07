import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { HardDrive, MessageCircle, Check, Phone, Shield, Clock, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";
import BusinessTrustStrip from "@/components/enterprise/BusinessTrustStrip";
import SupportModelComparison from "@/components/enterprise/SupportModelComparison";
import ThirdPartyLimits from "@/components/enterprise/ThirdPartyLimits";
import BusinessInlineCTA from "@/components/enterprise/BusinessInlineCTA";

const TOC = [
  { id: "servicos-backup", label: "Serviços de backup" },
  { id: "beneficios-backup", label: "Por que fazer backup" },
  { id: "conceitos-backup", label: "Sincronização, backup e recuperação" },
  { id: "restauracao-backup", label: "Teste de restauração" },
  { id: "responsabilidades-backup", label: "Responsabilidades" },
  { id: "empresas-backup", label: "Backup em empresas" },
  { id: "terceiros-backup", label: "Nuvem e sistemas de terceiros" },
  { id: "faq-backup", label: "Perguntas frequentes" },
];

const BackupDados = () => {
  const services = [
    "Backup em HD externo",
    "Backup em nuvem",
    "Backup de fotos e vídeos",
    "Backup de documentos",
    "Backup de e-mails",
    "Backup de WhatsApp",
    "Backup automatizado",
    "Backup empresarial",
    "Recuperação de backup",
    "Sincronização de arquivos",
    "Criptografia de dados",
    "Backup de servidor",
  ];

  const benefits = [
    { icon: Shield, title: "Redução de risco", description: "Cópia separada dos arquivos que a perda afetaria mais" },
    { icon: Clock, title: "Rotina definida", description: "Frequência combinada conforme o volume e o uso" },
    { icon: Award, title: "Retenção e versões", description: "Quantas cópias manter e por quanto tempo" },
    { icon: Users, title: "Responsável claro", description: "Quem confere a cópia e quem autoriza mudanças" },
  ];

  const faq = [
    {
      q: "Vocês garantem que nenhum arquivo será perdido?",
      a: "Não é possível prometer isso. O backup reduz o risco de perda, mas depende do estado do equipamento, do espaço disponível e da rotina ser mantida. Informamos no diagnóstico o que é recuperável e o que já está comprometido.",
    },
    {
      q: "Qual a diferença entre backup avulso e recorrente?",
      a: "No avulso, copiamos e organizamos os dados em uma visita, com valor informado antes da execução. No recorrente, combinamos revisões periódicas da rotina e conferência das cópias, com escopo definido por escrito.",
    },
    {
      q: "Vocês administram a conta de nuvem da empresa?",
      a: "Configuramos a rotina e o cliente de sincronização, mas a conta, o plano e a política de retenção pertencem à empresa e ao fornecedor da nuvem. Não alteramos contratos nem acessamos ambientes sem autorização formal.",
    },
    {
      q: "Quanto custa o diagnóstico?",
      a: "O diagnóstico padrão é R$ 99,99 por até 30 minutos. Serviços com deslocamento e execução seguem o valor mínimo de R$ 300,00, sempre informado antes de qualquer execução.",
    },
    {
      q: "Preciso enviar fotos ou vídeos antes?",
      a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento — é o que permite avaliar equipamento, mídia e cenário antes do deslocamento.",
    },
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Backup de Dados",
    "description": "Serviço profissional de backup de dados em Curitiba e região. Backup em nuvem, HD externo, recuperação de arquivos.",
    "url": "https://www.mestredosservicos.com.br/backup-dados",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053"
    },
    "areaServed": "Curitiba e Região Metropolitana",
    "offers": {
      "@type": "Offer",
      "price": "99.99",
      "priceCurrency": "BRL"
    }
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Backup de Dados em Curitiba",
    description:
      "Backup de dados para residências e empresas em Curitiba: cópia local, nuvem, rotina recorrente e limites de sistemas de terceiros.",
    url: "https://www.mestredosservicos.com.br/backup-dados",
    inLanguage: "pt-BR",
    isPartOf: {
      "@type": "WebSite",
      name: "Mestre dos Serviços",
      url: "https://www.mestredosservicos.com.br",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
      { "@type": "ListItem", position: 2, name: "Serviços", item: "https://www.mestredosservicos.com.br/servicos" },
      { "@type": "ListItem", position: 3, name: "Informática Curitiba", item: "https://www.mestredosservicos.com.br/informatica" },
      { "@type": "ListItem", position: 4, name: "Backup de Dados", item: "https://www.mestredosservicos.com.br/backup-dados" },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Backup de Dados Curitiba | Proteção de Arquivos | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Serviço profissional de backup de dados em Curitiba. Backup em nuvem, HD externo, automatizado. Proteja suas fotos, documentos e arquivos importantes. WhatsApp: (41) 99745-2053"
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/backup-dados" />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16 md:py-24">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <HardDrive className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Backup de Dados
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">Proteja seus arquivos importantes</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Serviço profissional de backup para residências e empresas. Não perca suas fotos, documentos e arquivos importantes.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <WhatsAppCTAButton placement="hero" variant="hero" size="xl" noticeClassName="text-primary-foreground/70" />
                </div>
                <BusinessTrustStrip tone="onDark" className="mt-8 text-left" />
              </div>
            </div>
          </section>

          <section className="py-6 bg-background">
            <div className="container max-w-4xl">
              <PageTableOfContents items={TOC} />
            </div>
          </section>

          {/* Services */}
          <section id="servicos-backup" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Serviços de Backup
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services.map((service, index) => (
                    <div key={index} className="flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50">
                      <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-foreground">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section id="beneficios-backup" className="scroll-mt-24 py-16 bg-muted/50">
            <div className="container">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
                Por Que Fazer Backup?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {benefits.map((benefit, index) => (
                  <div key={index} className="bg-card rounded-xl p-6 text-center shadow-card border border-border/50">
                    <div className="w-12 h-12 mx-auto mb-4 bg-secondary/20 rounded-xl flex items-center justify-center">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Sincronização x backup x recuperação */}
          <section id="conceitos-backup" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                  Sincronização, backup e recuperação não são a mesma coisa
                </h2>
                <p className="text-muted-foreground mb-8">
                  Confundir os três conceitos é o motivo mais comum de perda de arquivo mesmo com “tudo na nuvem”.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      t: "Sincronização",
                      d: "Replica alterações entre pastas e dispositivos. Também pode replicar exclusões, sobrescrita e arquivos corrompidos.",
                    },
                    {
                      t: "Backup",
                      d: "Mantém cópias separadas, com versões ou retenção definidas na estratégia combinada.",
                    },
                    {
                      t: "Recuperação de dados",
                      d: "É uma tentativa posterior à perda ou falha, sem resultado garantido e com custo próprio.",
                    },
                  ].map((c) => (
                    <article key={c.t} className="rounded-xl border border-border bg-card p-5 shadow-card">
                      <h3 className="font-semibold mb-2">{c.t}</h3>
                      <p className="text-sm text-muted-foreground">{c.d}</p>
                    </article>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-6">
                  Quando o arquivo já foi perdido, o caminho é outro:{" "}
                  <Link to="/recuperacao-dados" className="text-primary underline underline-offset-4">
                    recuperação de dados
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Teste de restauração */}
          <section id="restauracao-backup" className="scroll-mt-24 py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-4xl mx-auto space-y-6">
                <h2 className="font-display text-2xl md:text-3xl font-bold">Teste de restauração</h2>
                <EditorialCallout variant="verificamos" title="Quando uma cópia pode ser considerada confiável">
                  <p>
                    Um backup só pode ser considerado confiável quando existe uma cópia separada e o processo
                    de restauração é testado. Antes disso, a cópia é uma expectativa, não uma garantia.
                  </p>
                </EditorialCallout>
                <EditorialCallout variant="limites" title="Do que o teste depende">
                  <ul className="space-y-1">
                    {[
                      "Disponibilidade do equipamento e janela de parada",
                      "Permissões e credenciais fornecidas pela empresa",
                      "Tamanho dos dados e tempo de transferência",
                      "Ambiente e aplicação em que o arquivo será aberto",
                      "Fornecedor externo da nuvem ou do sistema",
                      "Escopo contratado para aquele atendimento",
                    ].map((i) => (
                      <li key={i}>• {i}</li>
                    ))}
                  </ul>
                </EditorialCallout>
              </div>
            </div>
          </section>

          {/* Responsabilidades */}
          <section id="responsabilidades-backup" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                  Quem responde por cada parte
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      t: "Empresa",
                      items: [
                        "Definir quais arquivos são importantes",
                        "Autorizar a configuração e o escopo",
                        "Manter acessos e credenciais",
                        "Indicar o responsável interno",
                        "Comunicar mudanças no ambiente",
                      ],
                    },
                    {
                      t: "Técnico",
                      items: [
                        "Configurar o escopo autorizado",
                        "Registrar limitações encontradas",
                        "Testar a restauração quando contratado",
                        "Orientar sobre frequência e retenção",
                      ],
                    },
                    {
                      t: "Fornecedor externo",
                      items: [
                        "Disponibilidade da plataforma",
                        "Armazenamento, conta e licença",
                        "Políticas de retenção do serviço",
                        "Recuperação dentro da própria plataforma",
                      ],
                    },
                  ].map((col) => (
                    <section key={col.t} className="rounded-xl border border-border bg-muted/40 p-5">
                      <h3 className="font-semibold mb-3">{col.t}</h3>
                      <ul className="space-y-1.5">
                        {col.items.map((i) => (
                          <li key={i} className="text-sm text-muted-foreground">• {i}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
                <p className="text-sm text-foreground/85 mt-6 rounded-xl border border-secondary/40 bg-secondary/10 p-4">
                  Não trabalhamos com armazenamento próprio, proteção absoluta, conformidade automática,
                  recuperação garantida nem acompanhamento contínuo sem contratação. Credenciais perdidas
                  junto ao fornecedor externo dependem do próprio fornecedor.
                </p>
              </div>
            </div>
          </section>

          {/* Backup em empresas — sistema visual empresarial */}
          <section id="empresas-backup" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto space-y-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2">
                    Backup para empresas
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                    Cópia de dados em ambiente de trabalho
                  </h2>
                  <p className="text-muted-foreground">
                    Em empresa, o que muda não é a cópia em si, e sim a rotina, o registro do que foi copiado
                    e quem responde por cada parte do ambiente.
                  </p>
                </div>
                <SupportModelComparison
                  models={[
                    {
                      title: "Atendimento avulso",
                      summary: "Cópia e organização dos dados em uma visita pontual.",
                      items: [
                        "Levantamento do que precisa ser copiado",
                        "Valor informado antes da execução autorizada",
                        "Relação do que foi copiado ao final",
                      ],
                    },
                    {
                      title: "Atendimento recorrente",
                      summary: "Revisões combinadas para manter a rotina viva.",
                      items: [
                        "Conferência periódica das cópias e do espaço disponível",
                        "Ajuste da rotina quando o volume de dados cresce",
                        "Escopo e periodicidade definidos por escrito antes de começar",
                      ],
                    },
                  ]}
                  note="Atendimento recorrente não significa suporte ilimitado nem garantia de recuperação: o escopo combinado define o que está incluído."
                />
                <div id="terceiros-backup" className="scroll-mt-24">
                  <h3 className="font-display text-xl font-bold mb-4">Nuvem e sistemas de terceiros</h3>
                  <ThirdPartyLimits
                    canCheck={[
                      "Rotina de cópia local e em mídia externa",
                      "Cliente de sincronização instalado na máquina",
                      "Espaço disponível, integridade da mídia e histórico da rotina",
                    ]}
                    vendorDependent={[
                      "Plano, cota e retenção contratados com o provedor de nuvem",
                      "Backup interno de ERP e sistemas administrados por terceiros",
                      "Restauração dependente de suporte do próprio fabricante",
                    ]}
                    notWithoutAuth={[
                      "Acesso a contas corporativas sem autorização formal",
                      "Cópia de dados pessoais de terceiros sem base legal",
                      "Exclusão de arquivos originais após a cópia",
                    ]}
                    moreTo="/recuperacao-dados"
                    moreLabel="Ver recuperação de dados quando o arquivo já foi perdido"
                  />
                </div>
                <BusinessInlineCTA
                  title="Precisa estruturar o backup da empresa?"
                  description="Descreva o ambiente e envie fotos ou vídeos pelo WhatsApp — a mídia é obrigatória para iniciar o atendimento."
                  label="Descrever a necessidade da empresa"
                  service="Backup de dados para empresas"
                />
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq-backup" className="scroll-mt-24 py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-3xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">
                  Perguntas frequentes sobre backup
                </h2>
                <div className="space-y-4">
                  {faq.map((f) => (
                    <div key={f.q} className="bg-card rounded-xl p-5 border border-border/50 shadow-card">
                      <h3 className="font-semibold mb-2">{f.q}</h3>
                      <p className="text-sm text-muted-foreground">{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Related Links */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Serviços Relacionados
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <a href="/informatica" className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">TI & Informática</span>
                  </a>
                  <a href="/formatacao-computador" className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Formatação de Computador</span>
                  </a>
                  <a href="/suporte-tecnico" className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Suporte Técnico</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Proteja seus dados agora!
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Serviços a partir de <strong>R$ 99,99</strong>
              </p>
              <WhatsAppCTAButton placement="final" variant="default" size="xl" noticeClassName="text-secondary-foreground/80" />
            </div>
          </section>
        </main>
        <PriceWhatsAppCTA />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default BackupDados;
