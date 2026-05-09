import { Link } from "react-router-dom";
import { Armchair } from "lucide-react";
import LocationCard from "./LocationCard";

const LocationsSection = () => {
  const locations = [
    {
      city: "Curitiba",
      href: "/curitiba",
      neighborhoods: ["Centro", "Batel", "Água Verde", "Portão", "Santa Felicidade", "Boa Vista"],
    },
    {
      city: "São José dos Pinhais",
      href: "/sao-jose-dos-pinhais",
      neighborhoods: ["Centro", "Afonso Pena", "Aristocrata", "Boneca do Iguaçu", "Pedro Moro"],
    },
    {
      city: "Pinhais",
      href: "/pinhais",
      neighborhoods: ["Centro", "Estância Pinhais", "Vargem Grande", "Emiliano Perneta"],
    },
    {
      city: "Colombo",
      href: "/colombo",
      neighborhoods: ["Centro", "Maracanã", "Roça Grande", "Atuba"],
    },
    {
      city: "Araucária",
      href: "/araucaria",
      neighborhoods: ["Centro", "Costeira", "Chapada", "Iguaçu"],
    },
    {
      city: "Campo Largo",
      href: "/campo-largo",
      neighborhoods: ["Centro", "Jardim Bom Pastor", "Vila Solene"],
    },
  ];

  const montagemMoveisLinks = [
    { city: "Curitiba", href: "/montagem-moveis-curitiba" },
    { city: "São José dos Pinhais", href: "/montagem-moveis-sao-jose-dos-pinhais" },
    { city: "Pinhais", href: "/montagem-moveis-pinhais" },
    { city: "Colombo", href: "/montagem-moveis-colombo" },
    { city: "Araucária", href: "/montagem-moveis-araucaria" },
    { city: "Campo Largo", href: "/montagem-moveis-campo-largo" },
  ];

  return (
    <section id="regioes" className="py-10 md:py-16 bg-muted/50 scroll-mt-20">
      <div className="container">
        <div className="text-center mb-12">
          <span className="inline-block bg-secondary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Cobertura
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Atendemos Toda a Região Metropolitana
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Serviços profissionais em Curitiba e cidades vizinhas. Encontre atendimento especializado no seu bairro.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((location) => (
            <LocationCard key={location.href} {...location} />
          ))}
        </div>

        {/* Montagem de Móveis */}
        <div className="mt-12 pt-12 border-t border-border/50">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Armchair className="h-7 w-7 text-primary" />
            <h3 className="font-display text-xl md:text-2xl font-bold text-foreground">
              Montagem de Móveis por Cidade
            </h3>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {montagemMoveisLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="flex items-center gap-2 bg-card rounded-lg px-4 py-2 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all"
              >
                <Armchair className="h-4 w-4 text-secondary" />
                <span className="text-sm font-medium text-foreground">{link.city}</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link
              to="/montagem-moveis"
              className="text-primary hover:text-primary/80 font-medium text-sm underline underline-offset-4"
            >
              Ver todos os serviços de montagem →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;
