import { Helmet } from "react-helmet-async";
import { ShieldCheck, Check, Shield, Clock, Award, Users } from "lucide-react";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import TrustStrip from "@/components/TrustStrip";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";

const TOC = [
  { id: "protecao", label: "Serviços de proteção" },
  { id: "sinais", label: "Sinais que merecem atenção" },
  { id: "motivos", label: "Por que remover vírus" },
  { id: "relacionados", label: "Serviços relacionados" },
];

const LimpezaVirus = () => {
  const services = [
    "Remoção de vírus",
    "Remoção de malware",
    "Remoção de spyware",
    "Remoção de ransomware",
    "Remoção de adware",
    "Limpeza de trojans",
    "Desinfecção completa",
    "Instalação de antivírus",
    "Configuração de firewall",
    "Proteção em tempo real",
    "Varredura completa do sistema",
    "Orientação de segurança",
  ];

  const benefits = [
    { icon: Shield, title: "Limpeza Orientada", description: "Remoção das ameaças identificadas no diagnóstico" },
    { icon: Clock, title: "Atendimento Rápido", description: "Resolução em até 24h" },
    { icon: Award, title: "Antivírus Premium", description: "Instalação de proteção profissional" },
    { icon: Users, title: "Suporte Pós-Serviço", description: "Orientação para evitar novos vírus" },
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Limpeza de Vírus",
    "description": "Serviço profissional de remoção de vírus e malware em Curitiba. Proteção completa para seu computador.",
    "url": "https://www.mestredosservicos.com.br/limpeza-virus",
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

  return (
    <>
      <Helmet>
        <title>Remoção de Vírus Curitiba | Limpeza de Malware | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Remoção profissional de vírus e malware em Curitiba. Limpeza completa, instalação de antivírus, proteção em tempo real. A partir de R$ 99,99. WhatsApp: (41) 99745-2053"
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/limpeza-virus" />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16 md:py-24">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <ShieldCheck className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Limpeza de Vírus
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">Proteção completa para seu computador</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Remoção profissional de vírus, malware, spyware e ransomware. Instalação de antivírus e configuração de proteção.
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

          {/* Services */}
          <section id="protecao" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Serviços de Proteção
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

                <div id="sinais" className="scroll-mt-24 grid gap-4 md:grid-cols-2 mt-10">
                  <EditorialCallout variant="verificamos" title="Sinais que merecem atenção">
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Anúncios e abas abrindo sozinhos no navegador.</li>
                      <li>Página inicial ou buscador trocados sem sua ação.</li>
                      <li>Programas instalados que você não reconhece.</li>
                      <li>Lentidão repentina com disco ou rede sempre em uso.</li>
                    </ul>
                  </EditorialCallout>
                  <EditorialCallout variant="autorizar" title="Cuidados com senhas e contas">
                    <p>
                      Depois da limpeza, troque as senhas usadas no equipamento e ative verificação em
                      duas etapas. Não pedimos suas senhas para executar o serviço.
                    </p>
                  </EditorialCallout>
                  <EditorialCallout variant="limites" title="Limites da remoção" className="md:col-span-2">
                    <p>
                      Nenhuma limpeza garante segurança absoluta nem impede reinfecção futura: o
                      resultado depende do que já foi executado no equipamento e do uso posterior.
                      Casos com arquivos criptografados por ransomware podem não ter reversão, e
                      recuperação de contas invadidas é feita pelo próprio provedor. Quando o sistema
                      já está comprometido demais, indicamos{" "}
                      <a href="/formatacao-computador" className="underline">formatação com backup</a>.
                    </p>
                  </EditorialCallout>
                </div>

                <div className="mt-10 text-center">
                  <WhatsAppCTAButton placement="mid" size="xl" label="Descrever meu problema" />
                </div>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section id="motivos" className="scroll-mt-24 py-16 bg-muted/50">
            <div className="container">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
                Por Que Remover Vírus?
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

          {/* Related Links */}
          <section id="relacionados" className="scroll-mt-24 py-16 bg-background">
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
                Computador lento ou com vírus?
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

export default LimpezaVirus;
