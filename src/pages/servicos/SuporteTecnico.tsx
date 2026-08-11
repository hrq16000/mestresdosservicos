import { Helmet } from "react-helmet-async";
import { Headphones, Check, Clock, Shield, Users, MonitorSmartphone, Repeat, Wifi, ClipboardCheck, Workflow, AlertTriangle } from "lucide-react";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import EnterpriseHero from "@/components/enterprise/EnterpriseHero";
import EnterpriseSchemas from "@/components/enterprise/EnterpriseSchemas";
import PageTableOfContents from "@/components/PageTableOfContents";
import BusinessScopeIndicators from "@/components/enterprise/BusinessScopeIndicators";
import SupportModelComparison from "@/components/enterprise/SupportModelComparison";
import ThirdPartyLimits from "@/components/enterprise/ThirdPartyLimits";
import BusinessInlineCTA from "@/components/enterprise/BusinessInlineCTA";
import InformaticaClusterLinks from "@/components/InformaticaClusterLinks";

const ESCOPO = [
  { icon: MonitorSmartphone, label: "Computadores e usuários" },
  { icon: Wifi, label: "Remoto e presencial" },
  { icon: Repeat, label: "Avulso ou recorrente" },
  { icon: ClipboardCheck, label: "Escopo autorizado antes da execução" },
];

const FLUXO = [
  "Solicitação pelo WhatsApp com fotos e vídeos",
  "Triagem do cenário e das informações enviadas",
  "Impacto na operação e equipamentos afetados",
  "Definição da modalidade: remoto ou presencial",
  "Diagnóstico do que pode ser verificado",
  "Autorização do escopo e do valor",
  "Execução conforme o autorizado",
  "Registro do que foi feito e orientação final",
];

const IMPACTO = [
  "Um usuário afetado ou vários usuários parados",
  "Equipamento usado por toda a operação",
  "Rede, Wi-Fi ou impressão indisponível",
  "Arquivos de trabalho inacessíveis",
  "Acesso a sistema externo interrompido",
  "Existe alternativa temporária enquanto o problema não é resolvido",
];

const FAQ = [
  {
    q: "O suporte remoto resolve qualquer problema?",
    a: "Não. O acesso remoto resolve o que depende de sistema operacional, configuração, programas e rede. Falha física, tela quebrada, fonte, disco com defeito e problemas de energia exigem atendimento presencial ou bancada.",
  },
  {
    q: "Preciso enviar fotos e vídeos antes do atendimento?",
    a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento. É o que permite avaliar o cenário antes do deslocamento ou da sessão remota.",
  },
  {
    q: "Quanto custa o diagnóstico?",
    a: "O diagnóstico padrão é de R$ 99,99 e cobre até 30 minutos de avaliação. O valor do serviço é informado antes da execução e o valor mínimo de serviço é de R$ 300,00.",
  },
  {
    q: "O técnico precisa da minha senha?",
    a: "Não. A credencial é digitada por você durante a sessão. Não armazenamos senhas e não pedimos código de autenticação em duas etapas por mensagem.",
  },
  {
    q: "Vocês dão suporte ao meu sistema de gestão?",
    a: "Atuamos no computador, no sistema operacional, na rede, na impressão e na instalação do cliente do sistema. Erro interno do software, licença e parametrização são do fornecedor responsável.",
  },
];

const TOC = [
  { id: "o-que-resolvemos", label: "O que podemos resolver" },
  { id: "como-funciona", label: "Como funciona o suporte remoto" },
  { id: "modalidades", label: "Avulso e recorrente" },
  { id: "fluxo", label: "Fluxo do atendimento" },
  { id: "impacto", label: "Impacto e prioridade" },
  { id: "terceiros", label: "Sistemas de terceiros" },
  { id: "limites", label: "Limites do atendimento remoto" },
  { id: "faq", label: "Perguntas frequentes" },
];

const LIMITES = [
  "Falha física (fonte, tela, disco, placa) não é resolvida remotamente — vai para atendimento presencial ou bancada.",
  "Não damos suporte funcional a sistemas de terceiros: erro interno, licença e parametrização são do fornecedor.",
  "Não instalamos software sem licença comprovada.",
  "Não recuperamos dados sem backup validado previamente; a avaliação é feita antes de qualquer procedimento.",
  "Não mantemos acesso remoto permanente: a sessão é iniciada por você e encerrada ao fim do atendimento.",
];

const SuporteTecnico = () => {
  const services = [
    "Suporte remoto via acesso à distância",
    "Suporte presencial em domicílio",
    "Resolução de problemas de internet",
    "Configuração de email e programas",
    "Remoção de vírus e malware",
    "Instalação de impressoras",
    "Configuração de backup",
    "Orientação e treinamento básico",
  ];

  const highlights = [
    { icon: Clock, title: "Atendimento Rápido", description: "Resposta em minutos" },
    { icon: Shield, title: "Acesso Seguro", description: "Conexão criptografada" },
    { icon: Users, title: "Técnicos Experientes", description: "Profissionais qualificados" },
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Suporte Técnico em Informática",
    "description": "Suporte técnico remoto e presencial em Curitiba. Resolução de problemas de computador, internet, vírus.",
    "url": "https://www.mestredosservicos.com.br/suporte-tecnico",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053",
    },
    "offers": {
      "@type": "Offer",
      "price": "99.99",
      "priceCurrency": "BRL",
    },
  };

  return (
    <>
      <Helmet>
        <title>Suporte Técnico em Informática Curitiba | Remoto e Presencial | Mestre dos Serviços</title>
        <meta name="description" content="Suporte técnico em informática em Curitiba. Atendimento remoto e presencial. Resolução de problemas de PC, internet, vírus. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/suporte-tecnico" />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>
      <EnterpriseSchemas
        path="/suporte-tecnico"
        name="Suporte técnico em informática em Curitiba"
        description="Suporte técnico remoto e presencial em Curitiba: computador, rede, impressão, vírus e backup, com valor informado antes da execução."
        breadcrumbs={[
          { name: "Serviços", path: "/servicos" },
          { name: "Informática Curitiba", path: "/informatica" },
          { name: "Suporte Técnico" },
        ]}
        faq={FAQ}
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <EnterpriseHero
            icon={Headphones}
            eyebrow="Remoto ou presencial · Curitiba e região"
            title="Suporte técnico em informática"
            ctaService="Suporte técnico"
            ctaLabel="Descrever o problema"
            breadcrumbs={[
              { label: "Início", to: "/" },
              { label: "Serviços", to: "/servicos" },
              { label: "Informática Curitiba", to: "/informatica" },
              { label: "Suporte Técnico" },
            ]}
            summary={
              <>
                <p>
                  Atendimento remoto para o que depende de configuração, programas e rede; visita presencial
                  quando o problema é físico. Curitiba e Região Metropolitana.
                </p>
                <p>
                  Diagnóstico padrão de <strong>R$ 99,99</strong> (até 30 min), valor informado antes da execução
                  e valor mínimo de serviço de <strong>R$ 300,00</strong>. O envio de fotos e vídeos pelo WhatsApp
                  é obrigatório para iniciar o atendimento.
                </p>
              </>
            }
            footer={<BusinessScopeIndicators indicators={ESCOPO} tone="onDark" />}
          />

          <div className="container max-w-4xl pt-8">
            <PageTableOfContents items={TOC} />
          </div>

          {/* Highlights */}
          <section className="py-12 bg-muted/50">
            <div className="container">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {highlights.map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 mx-auto mb-3 bg-secondary/20 rounded-xl flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Serviços */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 id="o-que-resolvemos" className="font-display text-2xl md:text-3xl font-bold text-center mb-8 scroll-mt-24">
                  O Que Podemos Resolver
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

          {/* Como funciona */}
          <section className="py-16 bg-muted/30">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 id="como-funciona" className="font-display text-2xl md:text-3xl font-bold text-center mb-8 scroll-mt-24">
                  Como Funciona o Suporte Remoto
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 bg-card rounded-xl p-5 border border-border/50">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold">1</span>
                    </div>
                    <p className="text-foreground pt-2">Entre em contato pelo WhatsApp e descreva o problema</p>
                  </div>
                  <div className="flex items-start gap-4 bg-card rounded-xl p-5 border border-border/50">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold">2</span>
                    </div>
                    <p className="text-foreground pt-2">Enviamos um link seguro para acesso remoto ao seu computador</p>
                  </div>
                  <div className="flex items-start gap-4 bg-card rounded-xl p-5 border border-border/50">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold">3</span>
                    </div>
                    <p className="text-foreground pt-2">Nosso técnico resolve o problema enquanto você acompanha</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Limites */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto space-y-14">
                <div>
                  <h2 id="modalidades" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
                    Atendimento avulso e recorrente
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    A modalidade define como o chamado é aberto, avaliado e autorizado.
                  </p>
                  <SupportModelComparison
                    models={[
                      {
                        title: "Atendimento avulso",
                        summary: "Demanda pontual, aberta por chamado, com escopo avaliado caso a caso.",
                        items: [
                          "Escopo definido por chamado",
                          "Agenda conforme disponibilidade",
                          "Diagnóstico padrão de R$ 99,99 (até 30 min)",
                          "Autorização antes da execução",
                          "Cobrança conforme o serviço realizado",
                        ],
                      },
                      {
                        title: "Atendimento recorrente",
                        summary: "Necessidades frequentes, com levantamento inicial e histórico dos equipamentos.",
                        items: [
                          "Levantamento inicial do cenário",
                          "Múltiplos equipamentos acompanhados",
                          "Histórico por equipamento e por chamado",
                          "Verificações preventivas combinadas",
                          "Regras definidas no escopo contratado",
                        ],
                      },
                    ]}
                    note="O atendimento recorrente não significa suporte ilimitado. Frequência, prioridade, modalidades e responsabilidades precisam ser definidas no escopo contratado."
                  />
                </div>

                <div>
                  <h2 id="fluxo" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24 flex items-center gap-2">
                    <Workflow className="h-6 w-6 text-primary" aria-hidden /> Fluxo do atendimento
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    As etapas não acontecem necessariamente em uma única visita: parte depende do que for verificado
                    e do que for autorizado.
                  </p>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FLUXO.map((step, i) => (
                      <li key={step} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                        <span className="w-7 h-7 shrink-0 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        <span className="text-sm text-foreground leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h2 id="impacto" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24 flex items-center gap-2">
                    <AlertTriangle className="h-6 w-6 text-primary" aria-hidden /> Impacto na operação e prioridade
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Descrever o impacto ajuda a organizar a triagem do chamado.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {IMPACTO.map((i) => (
                      <li key={i} className="rounded-xl border border-border bg-muted/30 p-4 text-sm text-foreground">{i}</li>
                    ))}
                  </ul>
                  <p className="mt-4 rounded-xl border border-secondary/40 bg-secondary/10 p-4 text-sm text-foreground">
                    O impacto informado ajuda na triagem, mas prazo e prioridade dependem de disponibilidade, escopo e
                    eventual contratação específica.
                  </p>
                  <BusinessInlineCTA
                    className="mt-8"
                    title="Chamado de empresa?"
                    description="Descreva o equipamento, o usuário afetado e o impacto, com fotos e vídeos do cenário."
                    label="Solicitar suporte para a empresa"
                    service="Suporte técnico empresarial"
                  />
                </div>

                <div>
                  <h2 id="terceiros" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
                    O que depende de fornecedor, autorização ou especialização
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    A separação de responsabilidade é dita antes para evitar expectativa incorreta.
                  </p>
                  <ThirdPartyLimits
                    canCheck={[
                      "Computador e sistema operacional",
                      "Rede local e conectividade",
                      "Acesso local e configurações",
                      "Mensagem de erro exibida",
                      "Permissões já disponíveis no equipamento",
                    ]}
                    vendorDependent={[
                      "Erro interno do sistema contratado",
                      "Licença e ativação",
                      "Servidor externo e indisponibilidade da plataforma",
                      "Conta, autenticação e recuperação de acesso",
                      "Integrações entre plataformas",
                    ]}
                    notWithoutAuth={[
                      "Alteração de política interna",
                      "Redefinição de credencial de terceiros",
                      "Qualquer forma de bypass",
                      "Modificação de sistema corporativo",
                      "Acesso administrativo indevido",
                    ]}
                    moreTo="/backup-dados"
                    moreLabel="Backup e segurança dos dados"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-muted/30">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 id="limites" className="font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24">
                  Limites do atendimento remoto
                </h2>
                <p className="text-muted-foreground mb-6">
                  O escopo é dito antes do atendimento para evitar expectativa incorreta.
                </p>
                <ul className="space-y-3">
                  {LIMITES.map((item) => (
                    <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-4">
                      <Shield className="h-4 w-4 mt-1 shrink-0 text-secondary" aria-hidden />
                      <span className="text-foreground text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 id="faq" className="font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24">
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
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Precisa de Suporte Agora?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                A partir de <strong>R$ 99,99</strong> por atendimento
              </p>
              <WhatsAppCTAButton placement="final" variant="default" size="xl" noticeClassName="text-secondary-foreground/80" />
            </div>
          </section>

          <InformaticaClusterLinks currentPath="/suporte-tecnico" />
        </main>
        <PriceWhatsAppCTA />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default SuporteTecnico;
