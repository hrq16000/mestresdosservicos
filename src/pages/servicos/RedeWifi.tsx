import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Wifi, Check } from "lucide-react";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import TrustStrip from "@/components/TrustStrip";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";
import SupportModelComparison from "@/components/enterprise/SupportModelComparison";
import ThirdPartyLimits from "@/components/enterprise/ThirdPartyLimits";
import BusinessInlineCTA from "@/components/enterprise/BusinessInlineCTA";
import BusinessTrustStrip from "@/components/enterprise/BusinessTrustStrip";

const TOC = [
  { id: "servicos-rede", label: "Nossos serviços" },
  { id: "contextos-rede", label: "Em casa e no escritório" },
  { id: "cobertura", label: "Cobertura, velocidade e operadora" },
  { id: "problemas", label: "Problemas que resolvemos" },
  { id: "perifericos", label: "Impressoras e periféricos" },
  { id: "empresas-rede", label: "Redes em empresas" },
  { id: "terceiros-rede", label: "Operadora e sistemas de terceiros" },
  { id: "faq-rede", label: "Perguntas frequentes" },
];

const RedeWifi = () => {
  const services = [
    "Instalação de roteadores Wi-Fi",
    "Configuração de rede mesh",
    "Instalação de repetidores de sinal",
    "Cabeamento estruturado (rede cabeada)",
    "Configuração de segurança da rede",
    "Resolução de internet lenta",
    "Configuração de smart TV e dispositivos",
    "Instalação de access points",
  ];

  const problems = [
    "Internet lenta ou instável",
    "Wi-Fi não alcança todos os cômodos",
    "Muitos dispositivos na rede",
    "Problemas de conexão em jogos",
    "Smart TV não conecta",
    "Trabalho remoto com quedas",
  ];

  const dispositivosRede = [
    {
      t: "Impressoras em rede",
      d: "Colocamos a impressora na rede (Wi-Fi ou cabo), fixamos IP, instalamos o driver oficial do fabricante e compartilhamos com os computadores e celulares da casa ou do escritório.",
    },
    {
      t: "Scanners e multifuncionais",
      d: "Configuramos digitalização em rede e pastas de destino. O suporte é de conexão e software — não abrimos o equipamento.",
    },
    {
      t: "Smart TVs, consoles e streaming",
      d: "Conexão à rede, priorização de banda e ajuste de canal/faixa (2,4 GHz x 5 GHz) para reduzir travamento.",
    },
    {
      t: "Câmeras, NVR e automação",
      d: "Endereçamento na rede local, acesso remoto pelo app do fabricante e segmentação do tráfego.",
    },
    {
      t: "Computadores e pastas compartilhadas",
      d: "Compartilhamento de arquivos e de impressora entre máquinas Windows na mesma rede.",
    },
  ];

  const limitesRede = [
    "Não fazemos reparo mecânico de impressoras (tracionador, cabeça de impressão, engrenagem, atolamento recorrente).",
    "Não fazemos reparo eletrônico de placas de impressora, scanner ou periférico.",
    "Não recarregamos cartuchos, não trocamos toner defeituoso nem fazemos manutenção de peças de consumo.",
    "Não garantimos velocidade de internet — a banda contratada é responsabilidade da sua operadora.",
    "Periférico com defeito físico é encaminhado à assistência da marca; nosso escopo é rede, driver e configuração.",
  ];

  const faq = [
    {
      q: "Vocês consertam impressora?",
      a: "Não. Atendemos a impressora apenas como dispositivo de rede: conexão Wi-Fi ou cabo, IP fixo, driver oficial, digitalização e compartilhamento entre os computadores. Defeito mecânico ou eletrônico (atolamento recorrente, cabeça de impressão, placa) é encaminhado à assistência da marca.",
    },
    {
      q: "A impressora some da rede toda hora. Isso vocês resolvem?",
      a: "Sim, quando a causa é de rede. Normalmente é IP dinâmico mudando, faixa 2,4 GHz x 5 GHz ou isolamento de clientes no roteador. Fixamos o endereço e reinstalamos o driver oficial. Se o equipamento estiver com falha de hardware, informamos no diagnóstico.",
    },
    {
      q: "Dá para compartilhar a impressora entre vários computadores?",
      a: "Sim. Configuramos a impressora em rede para todos os computadores e celulares autorizados, sem depender de um PC ligado como servidor, quando o modelo tem Wi-Fi ou porta de rede.",
    },
    {
      q: "Vocês configuram periféricos como scanner, leitor de código e câmera IP?",
      a: "Configuramos a parte de rede e software: endereçamento, acesso pelo app, driver oficial e permissões. Reparo físico do periférico não faz parte do escopo.",
    },
    {
      q: "Quanto custa o diagnóstico?",
      a: "O diagnóstico padrão é R$ 99,99 por até 30 minutos. Serviços com deslocamento e execução seguem o valor mínimo de R$ 300,00, informado antes de qualquer execução.",
    },
    {
      q: "Preciso enviar fotos ou vídeos antes?",
      a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento — é o que permite avaliar o cenário da rede e dos equipamentos antes do deslocamento.",
    },
  ];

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
      { "@type": "ListItem", position: 4, name: "Redes e Wi-Fi", item: "https://www.mestredosservicos.com.br/rede-wifi" },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Configuração de Rede Wi-Fi",
    "description": "Instalação e configuração de redes Wi-Fi em Curitiba. Roteadores, mesh, repetidores, cabeamento estruturado.",
    "url": "https://www.mestredosservicos.com.br/rede-wifi",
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

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Configuração de Rede Wi-Fi em Curitiba",
    description:
      "Instalação e configuração de redes Wi-Fi para residências e empresas em Curitiba: roteador, mesh, cabeamento, impressoras e periféricos em rede.",
    url: "https://www.mestredosservicos.com.br/rede-wifi",
    inLanguage: "pt-BR",
    isPartOf: {
      "@type": "WebSite",
      name: "Mestre dos Serviços",
      url: "https://www.mestredosservicos.com.br",
    },
  };

  return (
    <>
      <Helmet>
        <title>Configuração de Rede Wi-Fi Curitiba | Instalação de Roteador | Mestre dos Serviços</title>
        <meta name="description" content="Instalação e configuração de rede Wi-Fi em Curitiba. Roteador, mesh, repetidor, cabeamento. Resolva internet lenta. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/rede-wifi" />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16 md:py-24">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Wifi className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Configuração de Rede Wi-Fi
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">Internet rápida em toda sua casa</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Instalação e configuração de redes Wi-Fi para residências e empresas. Roteadores, sistema mesh, repetidores e cabeamento estruturado.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <WhatsAppCTAButton placement="hero" variant="hero" size="xl" noticeClassName="text-primary-foreground/70" />
                </div>
                <TrustStrip tone="onDark" className="mt-8 text-left" />
              </div>
            </div>
          </section>

          <section className="py-6 bg-background">
            <div className="container max-w-4xl">
              <PageTableOfContents items={TOC} />
            </div>
          </section>

          {/* Serviços */}
          <section id="servicos-rede" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Nossos Serviços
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

                <div id="contextos-rede" className="scroll-mt-24 mt-10 grid gap-4 md:grid-cols-2">
                  {[
                    {
                      t: "Em casa ou home office",
                      d: "Uso doméstico e trabalho remoto no mesmo ambiente.",
                      items: [
                        "Cobertura em quartos, fundos e áreas externas",
                        "Quedas durante chamadas e reuniões",
                        "Roteador da operadora x roteador próprio",
                        "Interferência de vizinhos e de aparelhos",
                        "Celulares, TVs e dispositivos conectados",
                      ],
                      to: "#cobertura",
                      link: "Ver cobertura, velocidade e operadora",
                    },
                    {
                      t: "No escritório ou empresa",
                      d: "Vários usuários e equipamentos compartilhados na mesma rede.",
                      items: [
                        "Uso simultâneo por várias estações",
                        "Impressoras e scanners compartilhados em rede",
                        "Access points e distribuição de sinal",
                        "Cabeamento e organização do rack",
                        "Continuidade do trabalho durante mudanças de layout",
                      ],
                      to: "#empresas-rede",
                      link: "Ver rede para empresas",
                    },
                  ].map((c) => (
                    <article key={c.t} className="rounded-xl border border-border bg-card p-5 shadow-card">
                      <h3 className="font-semibold mb-1">{c.t}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{c.d}</p>
                      <ul className="space-y-1.5 mb-3">
                        {c.items.map((i) => (
                          <li key={i} className="text-sm text-muted-foreground">• {i}</li>
                        ))}
                      </ul>
                      <a href={c.to} className="text-sm text-primary underline underline-offset-4">
                        {c.link}
                      </a>
                    </article>
                  ))}
                </div>

                <div id="cobertura" className="scroll-mt-24 grid gap-4 md:grid-cols-2 mt-10">
                  <EditorialCallout variant="verificamos" title="Cobertura não é a mesma coisa que velocidade">
                    <p>
                      Medimos sinal por ambiente, canal, faixa (2,4 GHz x 5 GHz) e interferência.
                      Ampliar cobertura com mesh, access point ou cabeamento resolve queda e alcance —
                      não aumenta a banda contratada.
                    </p>
                  </EditorialCallout>
                  <EditorialCallout variant="limites" title="O que depende da operadora">
                    <p>
                      Velocidade contratada, estabilidade do link externo, IP público e falha na rua
                      são responsabilidade do provedor. Nesses casos indicamos a evidência do teste
                      para você abrir o chamado com a operadora.
                    </p>
                  </EditorialCallout>
                </div>

              </div>
            </div>
          </section>

          {/* Problemas que resolvemos */}
          <section id="problemas" className="scroll-mt-24 py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Problemas que Resolvemos</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {problems.map((problem, index) => (
                    <div key={index} className="bg-card rounded-xl p-4 shadow-card border border-border/50">
                      <span className="text-sm font-medium text-foreground">{problem}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Impressoras e periféricos como dispositivos de rede */}
          <section id="perifericos" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                  Impressoras e periféricos: suporte como dispositivos em rede
                </h2>
                <p className="text-muted-foreground mb-8">
                  Atendemos impressoras, scanners, câmeras e demais periféricos <strong>apenas na camada de rede,
                  driver e configuração</strong>. Não fazemos reparo mecânico nem eletrônico desses equipamentos.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dispositivosRede.map((d) => (
                    <div key={d.t} className="bg-muted/50 rounded-xl p-5 border border-border/50">
                      <h3 className="font-semibold mb-1">{d.t}</h3>
                      <p className="text-sm text-muted-foreground">{d.d}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-xl border border-destructive/30 bg-destructive/5 p-5">
                  <h3 className="font-semibold mb-3">O que não fazemos</h3>
                  <ul className="space-y-2">
                    {limitesRede.map((l) => (
                      <li key={l} className="text-sm text-muted-foreground">• {l}</li>
                    ))}
                  </ul>
                </div>

                <p className="text-sm text-muted-foreground mt-6">
                  Precisa de suporte para uma empresa?{" "}
                  <Link to="/assistencia-tecnica-empresas-curitiba" className="text-primary underline underline-offset-4">
                    Veja o hub de assistência técnica para empresas em Curitiba
                  </Link>{" "}
                  ou o{" "}
                  <Link to="/suporte-tecnico" className="text-primary underline underline-offset-4">
                    suporte técnico remoto
                  </Link>.
                </p>
              </div>
            </div>
          </section>

          {/* Redes em empresas — sistema visual empresarial */}
          <section id="empresas-rede" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto space-y-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2">
                    Rede para empresas
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                    Rede corporativa: atendimento avulso ou recorrente
                  </h2>
                  <p className="text-muted-foreground">
                    Escritórios, recepções e consultórios dependem da rede para trabalhar. O escopo é o mesmo
                    (cobertura, cabeamento, dispositivos), mas a forma de atendimento muda conforme a operação.
                  </p>
                </div>
                <BusinessTrustStrip />
                <SupportModelComparison
                  models={[
                    {
                      title: "Atendimento avulso",
                      summary: "Para uma demanda pontual: falha, mudança de layout ou instalação nova.",
                      items: [
                        "Diagnóstico da rede antes de qualquer execução",
                        "Valor informado antes de autorizar o serviço",
                        "Registro do que foi medido e alterado",
                      ],
                    },
                    {
                      title: "Atendimento recorrente",
                      summary: "Para empresas que preferem revisões combinadas ao longo do tempo.",
                      items: [
                        "Revisão periódica de cobertura, canais e equipamentos",
                        "Histórico das intervenções feitas no ambiente",
                        "Escopo e periodicidade definidos por escrito antes de começar",
                      ],
                    },
                  ]}
                  note="Atendimento recorrente não significa suporte ilimitado: o escopo combinado define o que está incluído em cada visita."
                />
                <div id="terceiros-rede" className="scroll-mt-24">
                  <h3 className="font-display text-xl font-bold mb-4">
                    Operadora e sistemas de terceiros
                  </h3>
                  <ThirdPartyLimits
                    canCheck={[
                      "Sinal por ambiente, canal e interferência",
                      "Configuração do roteador, mesh e access points",
                      "Cabeamento, patch panel e pontos de rede",
                      "Dispositivos em rede: impressoras, câmeras, TVs",
                    ]}
                    vendorDependent={[
                      "Velocidade e estabilidade do link contratado",
                      "Falha externa na rua ou no equipamento da operadora",
                      "Sistemas de gestão e ERP hospedados por terceiros",
                      "Firewall ou VPN administrados por outro fornecedor",
                    ]}
                    notWithoutAuth={[
                      "Alterar configuração de equipamento sob contrato de terceiros",
                      "Reparo interno de impressora, scanner ou periférico",
                      "Acesso a servidores sem autorização formal da empresa",
                    ]}
                    moreTo="/suporte-tecnico"
                    moreLabel="Ver como funciona o suporte técnico para empresas"
                  />
                </div>
                <BusinessInlineCTA
                  title="Rede instável no seu escritório?"
                  description="Descreva o ambiente e envie fotos ou vídeos pelo WhatsApp — a mídia é obrigatória para iniciar o atendimento."
                  label="Descrever a necessidade da empresa"
                  service="Redes e Wi-Fi para empresas"
                />
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq-rede" className="scroll-mt-24 py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-3xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">
                  Perguntas frequentes sobre redes, impressoras e periféricos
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

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Internet lenta ou instável?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Configuração a partir de <strong>R$ 99,99</strong>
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

export default RedeWifi;
