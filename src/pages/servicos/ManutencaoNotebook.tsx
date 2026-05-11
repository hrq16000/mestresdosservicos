import { Helmet } from "react-helmet-async";
import { Laptop, Check, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const ManutencaoNotebook = () => {
  const services = [
    "Formatação e instalação de Windows",
    "Troca de tela de notebook",
    "Troca de teclado",
    "Substituição de bateria",
    "Upgrade de memória RAM",
    "Troca de HD por SSD",
    "Limpeza interna e troca de pasta térmica",
    "Reparo de placa-mãe",
    "Troca de dobradiças",
    "Conserto de entrada de carregador",
  ];

  const brands = [
    "Dell", "HP", "Lenovo", "Asus", "Acer", "Samsung",
    "LG", "Apple MacBook", "Sony Vaio", "Positivo",
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Manutenção de Notebook",
    "description": "Serviço de manutenção e conserto de notebook em Curitiba. Troca de tela, teclado, bateria, upgrade de SSD e RAM.",
    "url": "https://mestredosservicos.com.br/manutencao-notebook",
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
        <title>Manutenção de Notebook Curitiba | Conserto e Upgrade | Mestre dos Serviços</title>
        <meta name="description" content="Manutenção de notebook em Curitiba. Troca de tela, teclado, bateria, upgrade SSD e RAM. Dell, HP, Lenovo, Asus. Atendimento em domicílio. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://mestredosservicos.com.br/manutencao-notebook" />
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
                  <Laptop className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Manutenção de Notebook
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">Todas as marcas e modelos</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Conserto e manutenção de notebook em Curitiba. Troca de tela, teclado, bateria, upgrade de SSD e memória RAM. Atendimento em domicílio.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="https://wa.me/5541997452053?text=Olá! Preciso de manutenção de notebook." target="_blank" rel="noopener noreferrer">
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

          {/* Marcas */}
          <section className="py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Marcas que Atendemos</h2>
                <div className="flex flex-wrap justify-center gap-4">
                  {brands.map((brand, index) => (
                    <span key={index} className="bg-card px-4 py-2 rounded-full text-foreground font-medium border border-border/50">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Notebook com problema?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Orçamento gratuito e sem compromisso
              </p>
              <a href="https://wa.me/5541997452053?text=Olá! Preciso de manutenção de notebook." target="_blank" rel="noopener noreferrer">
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

export default ManutencaoNotebook;
