import { Home, Store, Factory, Building2, Building, Stethoscope } from "lucide-react";

const ClientTypes = () => {
  const clients = [
    { icon: Home, label: "Residências" },
    { icon: Store, label: "Lojas" },
    { icon: Factory, label: "Indústrias" },
    { icon: Building2, label: "Escritórios" },
    { icon: Building, label: "Condomínios" },
    { icon: Stethoscope, label: "Clínicas" },
  ];

  return (
    <section className="py-12 bg-background border-y border-border/50">
      <div className="container">
        <p className="text-center text-muted-foreground mb-8 font-medium">
          Atendemos todo tipo de cliente
        </p>
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <client.icon className="h-8 w-8" />
              <span className="text-sm font-medium">{client.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientTypes;
