import { Armchair, MessageCircle, Phone, Check, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import LocalBusinessSchema from "./LocalBusinessSchema";

interface FurnitureAssemblyPageTemplateProps {
  neighborhood: string;
  city: string;
  citySlug: string;
}

const FurnitureAssemblyPageTemplate = ({
  neighborhood,
  city,
  citySlug,
}: FurnitureAssemblyPageTemplateProps) => {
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
    "Móveis de escritório",
  ];

  const whatsappMessage = encodeURIComponent(`Olá! Preciso de montagem de móveis no ${neighborhood}, ${city}.`);
  const cityUrl = `/montagem-moveis-${citySlug}`;

  // Nearby neighborhoods based on city
  const nearbyNeighborhoods: Record<string, string[]> = {
    curitiba: ["Batel", "Água Verde", "Centro", "Portão", "Boa Vista", "Cajuru"],
    "sao-jose-dos-pinhais": ["Centro", "Afonso Pena", "Guatupê", "Cidade Jardim", "Cruzeiro", "Pedro Moro"],
    colombo: ["Centro", "Maracanã", "Atuba", "Roça Grande", "Osasco", "Palmital"],
    pinhais: ["Centro", "Vargem Grande", "Weissópolis", "Emiliano Perneta", "Estância Pinhais"],
    araucaria: ["Centro", "Chapada", "Iguaçu", "Costeira", "Thomaz Coelho"],
    "campo-largo": ["Centro", "Ferraria", "Rondinha", "São Silvestre", "Jardim Bom Pastor"],
  };

  const nearby = nearbyNeighborhoods[citySlug] || [];

  return (
    <div className="min-h-screen flex flex-col">
      <LocalBusinessSchema
        name={`Montagem de Móveis - ${neighborhood}, ${city}`}
        description={`Montador profissional de móveis no ${neighborhood} em ${city}. Guarda-roupas, camas, estantes e mais.`}
        city={city}
        neighborhood={neighborhood}
        url={`https://mestredosservicos.com.br${cityUrl}`}
        service="Montagem de Móveis"
      />
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-hero py-16 md:py-24">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <Armchair className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
                Montagem de Móveis no {neighborhood}
              </h1>
              <p className="text-secondary text-xl font-semibold mb-2">{city} - PR</p>
              <p className="text-primary-foreground/80 text-lg mb-8">
                Montador profissional de móveis no bairro {neighborhood}. Guarda-roupas, camas, estantes, 
                escrivaninhas e muito mais com qualidade garantida.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`https://wa.me/5541997452053?text=${whatsappMessage}`}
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

        {/* Breadcrumb */}
        <nav className="bg-muted/30 py-3 border-b border-border/50">
          <div className="container">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap" itemScope itemType="https://schema.org/BreadcrumbList">
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link to="/" itemProp="item" className="hover:text-primary">
                  <span itemProp="name">Início</span>
                </Link>
                <meta itemProp="position" content="1" />
              </li>
              <span>/</span>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link to="/montagem-moveis" itemProp="item" className="hover:text-primary">
                  <span itemProp="name">Montagem de Móveis</span>
                </Link>
                <meta itemProp="position" content="2" />
              </li>
              <span>/</span>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link to={cityUrl} itemProp="item" className="hover:text-primary">
                  <span itemProp="name">{city}</span>
                </Link>
                <meta itemProp="position" content="3" />
              </li>
              <span>/</span>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <span itemProp="name">{neighborhood}</span>
                <meta itemProp="position" content="4" />
              </li>
            </ol>
          </div>
        </nav>

        {/* Services */}
        <section className="py-16 bg-background">
          <div className="container">
            <h2 id="servicos-no-bairro" className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
              Serviços de montagem no bairro {neighborhood}
            </h2>
            <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
              Atendemos o {neighborhood}, em {city}, com montagem e desmontagem completa de móveis residenciais e de escritório.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {services.map((service, index) => (
                <div key={index} className="flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50">
                  <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground">{service} no {neighborhood}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 max-w-3xl mx-auto text-center">
              <p className="text-muted-foreground mb-4">Precisa de outros serviços além de montagem no {neighborhood}?</p>
              <div className="flex flex-wrap justify-center gap-2">
                <Link to="/eletrica" className="px-4 py-2 rounded-full bg-muted hover:bg-secondary/20 text-sm border border-border/50">Eletricista no {neighborhood}</Link>
                <Link to="/hidraulica" className="px-4 py-2 rounded-full bg-muted hover:bg-secondary/20 text-sm border border-border/50">Encanador no {neighborhood}</Link>
                <Link to="/pintura" className="px-4 py-2 rounded-full bg-muted hover:bg-secondary/20 text-sm border border-border/50">Pintor no {neighborhood}</Link>
                <Link to="/marido-de-aluguel" className="px-4 py-2 rounded-full bg-muted hover:bg-secondary/20 text-sm border border-border/50">Marido de aluguel no {neighborhood}</Link>
                <Link to="/informatica" className="px-4 py-2 rounded-full bg-muted hover:bg-secondary/20 text-sm border border-border/50">Informática no {neighborhood}</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Nearby Areas */}
        {nearby.length > 0 && (
          <section id="atendemos-este-bairro" className="py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
                  Atendemos este bairro e regiões vizinhas em {city}
                </h2>
                <p className="text-center text-muted-foreground mb-8">
                  Cobrimos o {neighborhood} e demais bairros de {city} com montador profissional. Veja regiões próximas:
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {nearby.filter(b => b !== neighborhood).map((bairro) => (
                    <Link
                      key={bairro}
                      to={cityUrl}
                      title={`Montagem de móveis no ${bairro}, ${city}`}
                      className="flex items-center gap-2 bg-card rounded-xl p-4 border border-border/50 hover:border-secondary/60 hover:shadow-card transition-all"
                    >
                      <MapPin className="h-4 w-4 text-secondary flex-shrink-0" />
                      <span className="text-foreground text-sm">Montagem em {bairro}</span>
                    </Link>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <Link to={cityUrl} className="text-primary hover:underline font-medium">
                    Ver montagem de móveis em todo {city} →
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
              Móvel chegou no {neighborhood}?
            </h2>
            <p className="text-secondary-foreground/80 mb-6">Orçamento grátis pelo WhatsApp!</p>
            <a
              href={`https://wa.me/5541997452053?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="default" size="xl" className="gap-2">
                <MessageCircle className="h-5 w-5" />
                Chamar Montador
              </Button>
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default FurnitureAssemblyPageTemplate;
