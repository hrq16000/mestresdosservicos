import { Helmet } from "react-helmet-async";
import { Wifi, Check, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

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

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Configuração de Rede Wi-Fi",
    "description": "Instalação e configuração de redes Wi-Fi em Curitiba. Roteadores, mesh, repetidores, cabeamento estruturado.",
    "url": "https://mestredosservicos.com.br/rede-wifi",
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
        <title>Configuração de Rede Wi-Fi Curitiba | Instalação de Roteador | Mestre dos Serviços</title>
        <meta name="description" content="Instalação e configuração de rede Wi-Fi em Curitiba. Roteador, mesh, repetidor, cabeamento. Resolva internet lenta. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://mestredosservicos.com.br/rede-wifi" />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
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
                  <a href="https://wa.me/5541997452053?text=Olá! Preciso de configuração de rede Wi-Fi." target="_blank" rel="noopener noreferrer">
                    <Button variant="hero" size="lg" className="w-full sm:w-auto gap-2">
                      <MessageCircle className="h-5 w-5" />
                      Solicitar Orçamento
                    </Button>
                  </a>
                  <a href="tel:+5541997452053">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                      <Phone className="h-5 w-5" />
                      (41) 99745-2053
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Serviços */}
          <section className="py-16 bg-background">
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
              </div>
            </div>
          </section>

          {/* Problemas que resolvemos */}
          <section className="py-16 bg-muted/50">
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

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Internet lenta ou instável?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Configuração a partir de <strong>R$ 99,99</strong>
              </p>
              <a href="https://wa.me/5541997452053?text=Olá! Minha internet está lenta e preciso de ajuda." target="_blank" rel="noopener noreferrer">
                <Button variant="default" size="xl" className="gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Chamar no WhatsApp
                </Button>
              </a>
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
