import { Helmet } from "react-helmet-async";
import { Headphones, Check, MessageCircle, Phone, Clock, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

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
    "url": "https://mestredosservicos.com.br/suporte-tecnico",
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
        <link rel="canonical" href="https://mestredosservicos.com.br/suporte-tecnico" />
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
                  <Headphones className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Suporte Técnico em Informática
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">Remoto ou Presencial</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Suporte técnico especializado para resolver seus problemas de computador. Atendimento remoto rápido ou visita em domicílio em Curitiba e região.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="https://wa.me/5541997452053?text=Olá! Preciso de suporte técnico." target="_blank" rel="noopener noreferrer">
                    <Button variant="hero" size="lg" className="w-full sm:w-auto gap-2">
                      <MessageCircle className="h-5 w-5" />
                      Solicitar Suporte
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
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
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
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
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

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Precisa de Suporte Agora?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                A partir de <strong>R$ 99,99</strong> por atendimento
              </p>
              <a href="https://wa.me/5541997452053?text=Olá! Preciso de suporte técnico urgente." target="_blank" rel="noopener noreferrer">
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

export default SuporteTecnico;
