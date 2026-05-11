import { Helmet } from "react-helmet-async";
import { Database, MessageCircle, Check, Phone, Shield, Clock, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const RecuperacaoDados = () => {
  const services = [
    "Recuperação de HD com defeito",
    "Recuperação de SSD",
    "Recuperação de pendrive",
    "Recuperação de cartão de memória",
    "Recuperação de fotos apagadas",
    "Recuperação de documentos",
    "Recuperação de vídeos",
    "Recuperação após formatação",
    "Recuperação de HD externo",
    "Recuperação de RAID",
    "Diagnóstico de mídia danificada",
    "Recuperação de partições",
  ];

  const benefits = [
    { icon: Shield, title: "Diagnóstico Preciso", description: "Avaliação completa antes do serviço" },
    { icon: Clock, title: "Atendimento Rápido", description: "Urgências atendidas em até 24h" },
    { icon: Award, title: "Alta Taxa de Sucesso", description: "Recuperamos a maioria dos casos" },
    { icon: Users, title: "Sigilo Total", description: "Seus dados tratados com confidencialidade" },
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Recuperação de Dados",
    "description": "Serviço especializado em recuperação de dados em Curitiba. HD, SSD, pendrive, cartão de memória. Diagnóstico gratuito.",
    "url": "https://mestredosservicos.com.br/recuperacao-dados",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053"
    },
    "areaServed": "Curitiba e Região Metropolitana",
    "offers": {
      "@type": "Offer",
      "price": "149.99",
      "priceCurrency": "BRL"
    }
  };

  return (
    <>
      <Helmet>
        <title>Recuperação de Dados Curitiba | HD, SSD, Pendrive | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Recuperação de dados em Curitiba. Recuperamos arquivos de HD, SSD, pendrive, cartão de memória. Fotos, documentos, vídeos. Diagnóstico gratuito. WhatsApp: (41) 99745-2053"
        />
        <link rel="canonical" href="https://mestredosservicos.com.br/recuperacao-dados" />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16 md:py-24">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Database className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Recuperação de Dados
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">Não perca seus arquivos importantes</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Serviço especializado em recuperação de arquivos de HD, SSD, pendrive e cartão de memória. Diagnóstico gratuito e sigilo total.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://wa.me/5541997452053?text=Olá! Preciso de serviço de recuperação de dados."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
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

          {/* Services */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Tipos de Recuperação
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
          <section className="py-16 bg-muted/50">
            <div className="container">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
                Por Que Nos Escolher?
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
                  <a href="/backup-dados" className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Backup de Dados</span>
                  </a>
                  <a href="/formatacao-computador" className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Formatação de Computador</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Perdeu arquivos importantes?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Diagnóstico gratuito! Serviços a partir de <strong>R$ 149,99</strong>
              </p>
              <a
                href="https://wa.me/5541997452053?text=Olá! Preciso de serviço de recuperação de dados."
                target="_blank"
                rel="noopener noreferrer"
              >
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

export default RecuperacaoDados;
