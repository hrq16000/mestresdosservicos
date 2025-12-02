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

  return (
    <section className="py-16 md:py-24 bg-muted/50">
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
      </div>
    </section>
  );
};

export default LocationsSection;
