import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import LocationCard from "@/components/LocationCard";
import { MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Locais = () => {
  const locations = [
    {
      city: "Curitiba",
      href: "/curitiba",
      neighborhoods: ["Centro", "Batel", "Água Verde", "Portão", "Santa Felicidade", "Boa Vista", "Cajuru", "Boqueirão", "Xaxim"],
    },
    {
      city: "São José dos Pinhais",
      href: "/sao-jose-dos-pinhais",
      neighborhoods: ["Centro", "Afonso Pena", "Aristocrata", "Boneca do Iguaçu", "Pedro Moro", "Cidade Jardim", "Cruzeiro"],
    },
    {
      city: "Pinhais",
      href: "/pinhais",
      neighborhoods: ["Centro", "Estância Pinhais", "Vargem Grande", "Emiliano Perneta", "Weissópolis", "Maria Antonieta"],
    },
    {
      city: "Colombo",
      href: "/colombo",
      neighborhoods: ["Centro", "Maracanã", "Roça Grande", "Atuba", "Santa Terezinha", "Alto Maracanã"],
    },
    {
      city: "Araucária",
      href: "/araucaria",
      neighborhoods: ["Centro", "Costeira", "Chapada", "Iguaçu", "Cachoeira", "Thomaz Coelho"],
    },
    {
      city: "Campo Largo",
      href: "/campo-largo",
      neighborhoods: ["Centro", "Jardim Bom Pastor", "Vila Solene", "Jardim das Américas"],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Regiões Atendidas | Mestre dos Serviços Curitiba e Região</title>
        <meta
          name="description"
          content="Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e região. Marido de aluguel, elétrica, hidráulica e mais."
        />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16">
            <div className="container text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <MapPin className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                Regiões Atendidas
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
                Atendemos toda Curitiba e Região Metropolitana com serviços profissionais 
                de qualidade. Encontre atendimento especializado no seu bairro.
              </p>
            </div>
          </section>

          {/* Locations Grid */}
          <section className="py-16 bg-muted/50">
            <div className="container">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {locations.map((location) => (
                  <LocationCard key={location.href} {...location} />
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Não encontrou sua região?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Entre em contato conosco. Podemos atender outras regiões!
              </p>
              <a
                href="https://wa.me/5541997452053?text=Olá! Gostaria de saber se vocês atendem minha região."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="default" size="xl" className="gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Consultar Atendimento
                </Button>
              </a>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Locais;
