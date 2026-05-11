import { Helmet } from "react-helmet-async";
import { Armchair, MessageCircle, Phone, Check, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const MontagemMoveisPinheirinho = () => {
  const services = [
    "Montagem de guarda-roupas",
    "Montagem de camas box e beliches",
    "Montagem de estantes e racks",
    "Montagem de mesas de jantar",
    "Montagem de escrivaninhas",
    "Montagem de cômodas",
    "Desmontagem para mudança",
    "Remontagem pós-mudança",
    "Móveis planejados",
    "Móveis modulados",
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Montagem de Móveis no Pinheirinho",
    "description": "Montagem e desmontagem de móveis no Pinheirinho, Curitiba. Guarda-roupas, camas, estantes, móveis planejados.",
    "url": "https://mestredosservicos.com.br/montagem-moveis-pinheirinho-curitiba",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053"
    },
    "areaServed": {
      "@type": "Place",
      "name": "Pinheirinho, Curitiba, PR"
    }
  };

  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Pinheirinho Curitiba | Montador Profissional | Mestre dos Serviços</title>
        <meta name="description" content="Montagem de móveis no Pinheirinho, Curitiba. Guarda-roupas, camas, estantes, móveis planejados. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://mestredosservicos.com.br/montagem-moveis-pinheirinho-curitiba" />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <section className="bg-hero py-16 md:py-24">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Armchair className="h-8 w-8 text-secondary" />
                </div>
                <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
                  Montagem de Móveis no Pinheirinho
                </h1>
                <p className="text-secondary text-xl font-semibold mb-2">Curitiba - PR</p>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Montador profissional de móveis no bairro Pinheirinho. Atendemos casas e apartamentos.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="https://wa.me/5541997452053?text=Olá! Preciso de montagem de móveis no Pinheirinho." target="_blank" rel="noopener noreferrer">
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

          <nav className="bg-muted/30 py-3 border-b border-border/50">
            <div className="container">
              <ol className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
                <li><Link to="/" className="hover:text-primary">Início</Link></li>
                <span>/</span>
                <li><Link to="/montagem-moveis" className="hover:text-primary">Montagem de Móveis</Link></li>
                <span>/</span>
                <li><Link to="/montagem-moveis-curitiba" className="hover:text-primary">Curitiba</Link></li>
                <span>/</span>
                <li className="text-foreground">Pinheirinho</li>
              </ol>
            </div>
          </nav>

          <section className="py-16 bg-background">
            <div className="container">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                Serviços de Montagem no Pinheirinho
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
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
          </section>

          <section className="py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Outras Regiões Atendidas
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {["Capão Raso", "Xaxim", "Novo Mundo", "Sítio Cercado", "Tatuquara", "Campo de Santana"].map((bairro) => (
                    <div key={bairro} className="flex items-center gap-2 bg-card rounded-xl p-4 border border-border/50">
                      <MapPin className="h-4 w-4 text-secondary" />
                      <span className="text-foreground text-sm">{bairro}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Móvel chegou no Pinheirinho?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">Orçamento grátis pelo WhatsApp!</p>
              <a href="https://wa.me/5541997452053?text=Olá! Preciso de montagem de móveis no Pinheirinho." target="_blank" rel="noopener noreferrer">
                <Button variant="default" size="xl" className="gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Chamar Montador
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

export default MontagemMoveisPinheirinho;
