import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Home, Wrench, MapPin, Phone, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  const popularServices = [
    { name: "Eletricista", path: "/eletrica" },
    { name: "Encanador", path: "/hidraulica" },
    { name: "Pintor", path: "/pintura" },
    { name: "Marido de Aluguel", path: "/marido-de-aluguel" },
    { name: "Informática", path: "/informatica" },
    { name: "Assistência Técnica", path: "/assistencia-tecnica" },
    { name: "CFTV & Segurança", path: "/cftv" },
  ];

  const popularLocations = [
    { name: "Curitiba", path: "/curitiba" },
    { name: "São José dos Pinhais", path: "/sao-jose-dos-pinhais" },
    { name: "Pinhais", path: "/pinhais" },
    { name: "Colombo", path: "/colombo" },
    { name: "Araucária", path: "/araucaria" },
    { name: "Campo Largo", path: "/campo-largo" },
  ];

  return (
    <>
      <Helmet>
        <title>Página Não Encontrada | Mestre dos Serviços</title>
        <meta name="description" content="A página que você procura não foi encontrada. Confira nossos serviços de manutenção, assistência técnica e reparos em Curitiba e região." />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <Header />

      <main className="min-h-screen bg-gradient-to-b from-background to-muted pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-6">
              <Search className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">404</h1>
            <p className="text-xl text-muted-foreground mb-2">Página Não Encontrada</p>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              A página que você está procurando pode ter sido movida ou não existe mais. 
              Mas não se preocupe, temos muitos serviços para ajudá-lo!
            </p>

            <Link to="/">
              <Button size="lg" className="gap-2">
                <Home className="w-5 h-5" />
                Voltar para o Início
              </Button>
            </Link>
          </div>

          {/* Quick Links */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Services */}
            <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Wrench className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Nossos Serviços</h2>
              </div>
              <ul className="space-y-2">
                {popularServices.map((service) => (
                  <li key={service.path}>
                    <Link 
                      to={service.path}
                      className="text-muted-foreground hover:text-primary transition-colors block py-1"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Locations */}
            <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Locais Atendidos</h2>
              </div>
              <ul className="space-y-2">
                {popularLocations.map((location) => (
                  <li key={location.path}>
                    <Link 
                      to={location.path}
                      className="text-muted-foreground hover:text-primary transition-colors block py-1"
                    >
                      {location.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="bg-card rounded-xl p-6 shadow-lg border border-border md:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Fale Conosco</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Precisa de ajuda? Entre em contato conosco pelo WhatsApp ou visite nossa página de contato.
              </p>
              <div className="flex flex-col gap-3">
                <Link to="/contato">
                  <Button variant="outline" className="w-full">
                    Página de Contato
                  </Button>
                </Link>
                <a 
                  href="https://wa.me/5541997452053"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    WhatsApp: (41) 9 9745-2053
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* SEO Text */}
          <div className="mt-12 text-center max-w-2xl mx-auto">
            <p className="text-sm text-muted-foreground">
              Mestre dos Serviços oferece serviços de manutenção, assistência técnica, 
              eletricista, encanador, pintor, informática e CFTV em Curitiba, São José dos Pinhais, 
              Pinhais, Colombo, Araucária e Campo Largo.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default NotFound;
