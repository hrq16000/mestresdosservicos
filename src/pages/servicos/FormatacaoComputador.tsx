import { Helmet } from "react-helmet-async";
import { Monitor, Check, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const FormatacaoComputador = () => {
  const services = [
    "Formatação completa do sistema operacional",
    "Instalação do Windows 10 ou 11",
    "Instalação de drivers atualizados",
    "Instalação de programas essenciais",
    "Configuração de antivírus",
    "Backup completo dos seus arquivos",
    "Otimização do sistema",
    "Remoção de vírus e malware",
  ];

  const benefits = [
    "Computador mais rápido e estável",
    "Sistema operacional atualizado",
    "Proteção contra vírus",
    "Seus arquivos preservados",
    "Garantia de 30 dias",
    "Atendimento em domicílio",
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Formatação de Computador",
    "description": "Serviço de formatação de computador em Curitiba e região. Inclui instalação do Windows, drivers, programas e backup de dados.",
    "url": "https://mestredosservicos.com.br/formatacao-computador",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053",
    },
    "areaServed": [
      { "@type": "City", "name": "Curitiba" },
      { "@type": "City", "name": "São José dos Pinhais" },
      { "@type": "City", "name": "Pinhais" },
      { "@type": "City", "name": "Colombo" },
    ],
    "offers": {
      "@type": "Offer",
      "price": "99.99",
      "priceCurrency": "BRL",
    },
  };

  return (
    <>
      <Helmet>
        <title>Formatação de Computador Curitiba | A partir de R$ 99,99 | Mestre dos Serviços</title>
        <meta name="description" content="Formatação de computador em Curitiba e região. Windows 10/11, backup de dados, instalação de programas. Atendimento em domicílio. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://mestredosservicos.com.br/formatacao-computador" />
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
                  <Monitor className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Formatação de Computador
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">A partir de R$ 99,99</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Formatação completa com instalação do Windows, drivers atualizados, programas essenciais e backup dos seus arquivos. Atendimento em domicílio em Curitiba e região.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="https://wa.me/5541997452053?text=Olá! Preciso de formatação de computador." target="_blank" rel="noopener noreferrer">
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

          {/* O que inclui */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  O Que Está Incluído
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

          {/* Benefícios */}
          <section className="py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Benefícios</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="bg-card rounded-xl p-4 shadow-card border border-border/50">
                      <Check className="h-6 w-6 text-secondary mx-auto mb-2" />
                      <span className="text-sm font-medium text-foreground">{benefit}</span>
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
                Computador lento? Formate agora!
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Serviço completo a partir de <strong>R$ 99,99</strong>
              </p>
              <a href="https://wa.me/5541997452053?text=Olá! Preciso de formatação de computador." target="_blank" rel="noopener noreferrer">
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

export default FormatacaoComputador;
