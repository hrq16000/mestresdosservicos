import { MapPin, MessageCircle, Phone, Check, Zap, Droplets, PaintBucket, Wrench, Monitor, Camera, Armchair } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import LocalBusinessSchema from "./LocalBusinessSchema";
import type { NicheKey } from "@/data/brandsByNiche";

interface NeighborhoodLink {
  name: string;
  href: string;
}

interface LocationPageTemplateProps {
  city: string;
  neighborhoods: string[];
  metaTitle?: string;
  metaDescription?: string;
}

const LocationPageTemplate = ({
  city,
  neighborhoods,
}: LocationPageTemplateProps) => {
  const citySlug = city
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const allNiches: NicheKey[] = [
    "eletrica", "hidraulica", "pintura", "marido-aluguel",
    "informatica", "cftv", "seguranca", "interfonia", "alarmes",
    "eletronicos", "climatizacao",
  ];
  const services = [
    { icon: Zap, title: "Elétrica", href: "/eletrica" },
    { icon: Droplets, title: "Hidráulica", href: "/hidraulica" },
    { icon: PaintBucket, title: "Pintura", href: "/pintura" },
    { icon: Wrench, title: "Marido de Aluguel", href: "/marido-de-aluguel" },
    { icon: Monitor, title: "TI & Informática", href: "/informatica" },
    { icon: Camera, title: "CFTV & Segurança", href: "/cftv" },
  ];

  // Links de montagem de móveis por cidade
  const montagemMoveisLinks: Record<string, NeighborhoodLink[]> = {
    "Curitiba": [
      { name: "Centro", href: "/montagem-moveis-centro-curitiba" },
      { name: "Batel", href: "/montagem-moveis-batel-curitiba" },
      { name: "Água Verde", href: "/montagem-moveis-agua-verde-curitiba" },
      { name: "Portão", href: "/montagem-moveis-portao-curitiba" },
      { name: "Santa Felicidade", href: "/montagem-moveis-santa-felicidade-curitiba" },
      { name: "Boqueirão", href: "/montagem-moveis-boqueirao-curitiba" },
      { name: "Xaxim", href: "/montagem-moveis-xaxim-curitiba" },
      { name: "Cajuru", href: "/montagem-moveis-cajuru-curitiba" },
      { name: "Boa Vista", href: "/montagem-moveis-boa-vista-curitiba" },
      { name: "Bacacheri", href: "/montagem-moveis-bacacheri-curitiba" },
      { name: "Novo Mundo", href: "/montagem-moveis-novo-mundo-curitiba" },
      { name: "Pinheirinho", href: "/montagem-moveis-pinheirinho-curitiba" },
      { name: "Capão Raso", href: "/montagem-moveis-capao-raso-curitiba" },
      { name: "Sítio Cercado", href: "/montagem-moveis-sitio-cercado-curitiba" },
      { name: "CIC", href: "/montagem-moveis-cic-curitiba" },
      { name: "Tatuquara", href: "/montagem-moveis-tatuquara-curitiba" },
      { name: "Uberaba", href: "/montagem-moveis-uberaba-curitiba" },
      { name: "Bigorrilho", href: "/montagem-moveis-bigorrilho-curitiba" },
      { name: "Cristo Rei", href: "/montagem-moveis-cristo-rei-curitiba" },
      { name: "Mercês", href: "/montagem-moveis-merces-curitiba" },
      { name: "Jardim Botânico", href: "/montagem-moveis-jardim-botanico-curitiba" },
      { name: "Cabral", href: "/montagem-moveis-cabral-curitiba" },
      { name: "Juvevê", href: "/montagem-moveis-juveve-curitiba" },
    ],
    "São José dos Pinhais": [
      { name: "Centro", href: "/montagem-moveis-centro-sao-jose-dos-pinhais" },
      { name: "Afonso Pena", href: "/montagem-moveis-afonso-pena-sao-jose" },
      { name: "Guatupê", href: "/montagem-moveis-guatupe-sao-jose" },
      { name: "Cidade Jardim", href: "/montagem-moveis-cidade-jardim-sao-jose" },
      { name: "Boqueirão", href: "/montagem-moveis-boqueirao-sao-jose" },
      { name: "Cruzeiro", href: "/montagem-moveis-cruzeiro-sao-jose" },
      { name: "Pedro Moro", href: "/montagem-moveis-pedro-moro-sao-jose" },
      { name: "Ipê", href: "/montagem-moveis-ipe-sao-jose" },
      { name: "Colônia Rio Grande", href: "/montagem-moveis-colonia-rio-grande-sao-jose" },
      { name: "Aristocrata", href: "/montagem-moveis-aristocrata-sao-jose" },
    ],
    "Colombo": [
      { name: "Centro", href: "/montagem-moveis-centro-colombo" },
      { name: "Maracanã", href: "/montagem-moveis-maracana-colombo" },
      { name: "Atuba", href: "/montagem-moveis-atuba-colombo" },
      { name: "Roça Grande", href: "/montagem-moveis-roca-grande-colombo" },
      { name: "Osasco", href: "/montagem-moveis-osasco-colombo" },
      { name: "Palmital", href: "/montagem-moveis-palmital-colombo" },
      { name: "Guaraituba", href: "/montagem-moveis-guaraituba-colombo" },
      { name: "Alto Maracanã", href: "/montagem-moveis-alto-maracana-colombo" },
    ],
    "Pinhais": [
      { name: "Centro", href: "/montagem-moveis-centro-pinhais" },
      { name: "Vargem Grande", href: "/montagem-moveis-vargem-grande-pinhais" },
      { name: "Weissópolis", href: "/montagem-moveis-weissopolis-pinhais" },
      { name: "Emiliano Perneta", href: "/montagem-moveis-emiliano-perneta-pinhais" },
      { name: "Estância Pinhais", href: "/montagem-moveis-estancia-pinhais" },
      { name: "Maria Antonieta", href: "/montagem-moveis-maria-antonieta-pinhais" },
      { name: "Vila Tarumã", href: "/montagem-moveis-vila-taruma-pinhais" },
    ],
    "Araucária": [
      { name: "Centro", href: "/montagem-moveis-centro-araucaria" },
      { name: "Chapada", href: "/montagem-moveis-chapada-araucaria" },
      { name: "Iguaçu", href: "/montagem-moveis-iguacu-araucaria" },
      { name: "Costeira", href: "/montagem-moveis-costeira-araucaria" },
      { name: "Thomaz Coelho", href: "/montagem-moveis-thomaz-coelho-araucaria" },
      { name: "Cachoeira", href: "/montagem-moveis-cachoeira-araucaria" },
    ],
    "Campo Largo": [
      { name: "Centro", href: "/montagem-moveis-centro-campo-largo" },
      { name: "Ferraria", href: "/montagem-moveis-ferraria-campo-largo" },
      { name: "Rondinha", href: "/montagem-moveis-rondinha-campo-largo" },
      { name: "São Silvestre", href: "/montagem-moveis-sao-silvestre-campo-largo" },
      { name: "Jardim Bom Pastor", href: "/montagem-moveis-jardim-bom-pastor-campo-largo" },
    ],
  };

  const cityMontagemLinks = montagemMoveisLinks[city] || [];

  return (
    <div className="min-h-screen flex flex-col">
      <LocalBusinessSchema
        name={`Mestre dos Serviços em ${city}`}
        description={`Serviços de elétrica, hidráulica, pintura, marido de aluguel, informática, CFTV, alarmes e interfonia em ${city} e região metropolitana de Curitiba.`}
        city={city}
        url={`https://mestredosservicos.com.br/${citySlug}`}
        niches={allNiches}
      />
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-hero py-16 md:py-24">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <MapPin className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                Marido de Aluguel em {city}
              </h1>
              <p className="text-secondary text-xl font-semibold mb-4">
                Mestre dos Serviços
              </p>
              <p className="text-primary-foreground/80 text-lg mb-8">
                Serviços profissionais de elétrica, hidráulica, pintura, montagem de móveis, 
                informática e segurança eletrônica em {city} e região.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <WhatsAppCTAButton
                  defaultCity={city}
                  label="Solicitar Orçamento"
                  variant="hero"
                  size="lg"
                  noticeClassName="text-primary-foreground/70"
                />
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
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Serviços Disponíveis em {city}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {services.map((service) => (
                <Link
                  key={service.href}
                  to={service.href}
                  className="flex flex-col items-center gap-3 bg-muted/50 rounded-xl p-6 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all"
                >
                  <service.icon className="h-8 w-8 text-primary" />
                  <span className="font-medium text-foreground">{service.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Neighborhoods */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Bairros Atendidos em {city}
            </h2>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {neighborhoods.map((neighborhood, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-card rounded-lg px-4 py-2 border border-border/50"
                >
                  <Check className="h-4 w-4 text-secondary" />
                  <span className="text-sm text-foreground">{neighborhood}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Montagem de Móveis por Bairro */}
        {cityMontagemLinks.length > 0 && (
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Armchair className="h-8 w-8 text-primary" />
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-center">
                    Montagem de Móveis em {city}
                  </h2>
                </div>
                <p className="text-muted-foreground text-center mb-8">
                  Montador de móveis profissional nos principais bairros de {city}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {cityMontagemLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="flex items-center gap-2 bg-muted/50 rounded-lg px-4 py-3 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all"
                    >
                      <Armchair className="h-5 w-5 text-secondary" />
                      <span className="text-sm font-medium text-foreground">{link.name}</span>
                    </Link>
                  ))}
                </div>
                <div className="text-center mt-6">
                  <Link
                    to="/montagem-moveis"
                    className="text-primary hover:text-primary/80 font-medium underline underline-offset-4"
                  >
                    Ver todos os serviços de montagem de móveis →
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
              Precisa de um serviço em {city}?
            </h2>
            <p className="text-secondary-foreground/80 mb-6">
              Serviços a partir de <strong>R$ 99,99</strong> (até 30 minutos)
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultCity={city}
                label="Chamar no WhatsApp"
                variant="default"
                size="xl"
                noticeClassName="text-secondary-foreground/80"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default LocationPageTemplate;
