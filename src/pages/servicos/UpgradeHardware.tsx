import { Helmet } from "react-helmet-async";
import { Cpu, Check, Clock, Award, Users } from "lucide-react";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import TrustStrip from "@/components/TrustStrip";
import PageTableOfContents from "@/components/PageTableOfContents";
import EditorialCallout from "@/components/EditorialCallout";

const TOC = [
  { id: "tipos", label: "Tipos de upgrade" },
  { id: "compatibilidade", label: "Compatibilidade e limites" },
  { id: "vantagens", label: "Vantagens do upgrade" },
  { id: "relacionados", label: "Serviços relacionados" },
];

const UpgradeHardware = () => {
  const services = [
    "Upgrade de memória RAM",
    "Instalação de SSD",
    "Troca de HD para SSD",
    "Upgrade de placa de vídeo",
    "Upgrade de processador",
    "Instalação de placa-mãe",
    "Upgrade de fonte",
    "Instalação de cooler",
    "Instalação de memória em notebook",
    "Troca de HD de notebook",
    "Montagem de PC gamer",
    "Consultoria de upgrade",
  ];

  const benefits = [
    { icon: Cpu, title: "Resposta Mais Fluida", description: "Ganho conforme o gargalo identificado no equipamento" },
    { icon: Clock, title: "Instalação Rápida", description: "Upgrade em até 2 horas" },
    { icon: Award, title: "Peças de Qualidade", description: "Componentes com garantia" },
    { icon: Users, title: "Consultoria Grátis", description: "Orientação do melhor upgrade" },
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Upgrade de Hardware",
    "description": "Serviço de upgrade de hardware em Curitiba. Memória RAM, SSD, placa de vídeo, processador. Acelere seu computador.",
    "url": "https://www.mestredosservicos.com.br/upgrade-hardware",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053"
    },
    "areaServed": "Curitiba e Região Metropolitana",
    "offers": {
      "@type": "Offer",
      "price": "79.99",
      "priceCurrency": "BRL"
    }
  };

  return (
    <>
      <Helmet>
        <title>Upgrade de Hardware Curitiba | RAM, SSD, Placa de Vídeo | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Upgrade de hardware em Curitiba. Instalação de memória RAM, SSD, placa de vídeo. Acelere seu computador! A partir de R$ 79,99. WhatsApp: (41) 99745-2053"
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/upgrade-hardware" />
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
                  <Cpu className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Upgrade de Hardware
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">Acelere seu computador</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Instalação profissional de memória RAM, SSD, placa de vídeo e outros componentes. Transforme seu PC antigo em uma máquina potente.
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
          <section id="tipos" className="scroll-mt-24 py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Tipos de Upgrade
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

                <div id="compatibilidade" className="scroll-mt-24 grid gap-4 md:grid-cols-2 mt-10">
                  <EditorialCallout variant="verificamos" title="Quando o upgrade pode ajudar">
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Disco mecânico ainda em uso como sistema principal.</li>
                      <li>Memória insuficiente para o uso do dia a dia.</li>
                      <li>Travamentos ao abrir muitos programas ao mesmo tempo.</li>
                    </ul>
                  </EditorialCallout>
                  <EditorialCallout variant="autorizar" title="Compatibilidade antes da compra">
                    <p>
                      Conferimos o modelo, o padrão de memória, os slots livres e o espaço interno
                      antes de qualquer indicação de peça. Você decide entre clonagem do sistema atual
                      ou instalação limpa, e o valor é informado antes da execução.
                    </p>
                  </EditorialCallout>
                  <EditorialCallout variant="limites" title="O que ainda pode limitar o desempenho" className="md:col-span-2">
                    <p>
                      Memória soldada, limite máximo suportado pela placa, geração do processador,
                      refrigeração e o próprio estado do sistema continuam pesando no resultado. Por
                      isso não trabalhamos com promessa de velocidade: fazemos testes antes e depois e
                      informamos o que muda de fato. Se a causa for defeito, o caminho é{" "}
                      <a href="/manutencao-notebook" className="underline">manutenção com diagnóstico</a>.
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
          <section id="vantagens" className="scroll-mt-24 py-16 bg-muted/50">
            <div className="container">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
                Vantagens do Upgrade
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
                  <a href="/manutencao-notebook" className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Manutenção de Notebook</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Quer um PC mais rápido?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Instalação a partir de <strong>R$ 79,99</strong> (peças à parte)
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

export default UpgradeHardware;
