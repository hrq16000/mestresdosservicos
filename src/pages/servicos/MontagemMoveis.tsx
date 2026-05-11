import { Helmet } from "react-helmet-async";
import { Armchair, MessageCircle, Check, Phone, Clock, Shield, Award, Truck, Wrench, Package, Home, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";

const MontagemMoveis = () => {
  const services = [
    { icon: Package, title: "Montagem de Móveis Novos", description: "Montamos móveis de todas as lojas: MadeiraMadeira, Mobly, Tok&Stok, Etna, Magazine Luiza, Casas Bahia, Leroy Merlin e mais." },
    { icon: Wrench, title: "Desmontagem para Mudança", description: "Desmontamos seus móveis com cuidado, identificando cada peça para facilitar a remontagem no novo endereço." },
    { icon: Home, title: "Remontagem Pós-Mudança", description: "Após a mudança, remontamos todos os móveis no novo endereço, garantindo que fiquem perfeitos como antes." },
    { icon: Building2, title: "Móveis Planejados", description: "Instalação de móveis planejados e sob medida. Cozinhas, closets, home offices e armários de todas as marcas." },
  ];

  const detailedServices = [
    "Guarda-roupas e armários",
    "Camas box e cabeceiras",
    "Beliches e bicamas",
    "Cômodas e criados-mudos",
    "Estantes e racks",
    "Mesas de jantar e escritório",
    "Cadeiras e banquetas",
    "Sofás modulados",
    "Escrivaninhas e home office",
    "Sapateiras e organizadores",
    "Berços e móveis infantis",
    "Cristaleiras e buffets",
    "Painéis para TV",
    "Nichos e prateleiras",
    "Cozinhas moduladas",
    "Armários de banheiro",
  ];

  const brands = [
    { name: "MadeiraMadeira", popular: true },
    { name: "Mobly", popular: true },
    { name: "Tok&Stok", popular: true },
    { name: "Etna", popular: true },
    { name: "IKEA", popular: true },
    { name: "Magazine Luiza", popular: false },
    { name: "Casas Bahia", popular: false },
    { name: "Ponto Frio", popular: false },
    { name: "Leroy Merlin", popular: false },
    { name: "Telhanorte", popular: false },
    { name: "Havan", popular: false },
    { name: "Meu Móvel de Madeira", popular: false },
  ];

  const benefits = [
    { icon: Clock, title: "Agilidade", description: "Montagem rápida e eficiente. Guarda-roupa em até 2 horas." },
    { icon: Shield, title: "Garantia", description: "Garantia de 90 dias em toda montagem realizada." },
    { icon: Award, title: "Experiência", description: "Montadores experientes com anos de prática." },
    { icon: Truck, title: "Atendimento", description: "Vamos até você em Curitiba e região." },
  ];

  const faqItems = [
    {
      question: "Quanto custa para montar um guarda-roupa?",
      answer: "O valor varia conforme o tamanho e complexidade. Guarda-roupas de 4 a 6 portas custam a partir de R$ 150,00. Enviamos orçamento gratuito por WhatsApp após você enviar fotos do móvel.",
    },
    {
      question: "Vocês montam móveis de qualquer loja?",
      answer: "Sim! Montamos móveis de todas as lojas: MadeiraMadeira, Mobly, Tok&Stok, Etna, Magazine Luiza, Casas Bahia, IKEA, Leroy Merlin e qualquer outra. Também montamos móveis planejados.",
    },
    {
      question: "Quanto tempo demora a montagem?",
      answer: "Depende do móvel. Um guarda-roupa médio leva de 1h30 a 3h. Uma cama box simples, cerca de 30 minutos. Mesas e cadeiras, de 15 a 30 minutos cada. Informamos o tempo estimado no orçamento.",
    },
    {
      question: "E se faltar alguma peça ou parafuso?",
      answer: "Não se preocupe! Nossos montadores levam um kit completo de parafusos, buchas e ferramentas. Se faltar algo específico do fabricante, orientamos como solicitar a reposição.",
    },
    {
      question: "Fazem desmontagem para mudança?",
      answer: "Sim! Desmontamos seus móveis com cuidado, identificando e organizando todas as peças para facilitar a remontagem. Também podemos remontar no novo endereço.",
    },
    {
      question: "Atendem aos finais de semana?",
      answer: "Atendemos de domingo a quinta-feira, das 10h às 22h. Para sábados, consulte disponibilidade pelo WhatsApp (41) 99745-2053.",
    },
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Montagem e Desmontagem de Móveis",
    "description": "Serviço profissional de montagem e desmontagem de móveis em Curitiba e região. Guarda-roupas, camas, estantes, mesas, móveis planejados.",
    "url": "https://mestredosservicos.com.br/montagem-moveis",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Curitiba",
        "addressRegion": "PR",
        "addressCountry": "BR"
      }
    },
    "areaServed": [
      { "@type": "City", "name": "Curitiba" },
      { "@type": "City", "name": "São José dos Pinhais" },
      { "@type": "City", "name": "Pinhais" },
      { "@type": "City", "name": "Colombo" },
      { "@type": "City", "name": "Araucária" },
      { "@type": "City", "name": "Campo Largo" }
    ],
    "offers": {
      "@type": "AggregateOffer",
      "lowPrice": "80",
      "highPrice": "500",
      "priceCurrency": "BRL",
      "description": "Valores variam conforme tamanho e complexidade do móvel"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Curitiba | Montador Profissional | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Montagem e desmontagem de móveis em Curitiba e região. Guarda-roupas, camas, estantes, mesas. Montador profissional. Móveis de todas as lojas. WhatsApp: (41) 99745-2053"
        />
        <link rel="canonical" href="https://mestredosservicos.com.br/montagem-moveis" />
        <meta property="og:title" content="Montagem de Móveis Curitiba | Montador Profissional" />
        <meta property="og:description" content="Montagem e desmontagem de móveis em Curitiba. Guarda-roupas, camas, estantes, móveis planejados. Orçamento grátis!" />
        <meta property="og:url" content="https://mestredosservicos.com.br/montagem-moveis" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-hero py-20 md:py-28">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <div className="w-24 h-24 mx-auto mb-8 bg-secondary/20 rounded-3xl flex items-center justify-center">
                  <Armchair className="h-12 w-12 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
                  Montagem de Móveis
                </h1>
                <p className="text-xl md:text-2xl text-secondary font-semibold mb-4">
                  Montador Profissional em Curitiba e Região
                </p>
                <p className="text-primary-foreground/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                  Montamos e desmontamos móveis de todas as lojas e marcas. Guarda-roupas, camas, estantes, mesas, móveis planejados e muito mais.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://wa.me/5541997452053?text=Olá! Preciso de montagem de móveis."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="hero" size="xl" className="w-full sm:w-auto gap-3 text-lg">
                      <MessageCircle className="h-6 w-6" />
                      Solicitar Orçamento Grátis
                    </Button>
                  </a>
                  <a href="tel:+5541997452053">
                    <Button variant="outline" size="xl" className="w-full sm:w-auto gap-3 text-lg border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                      <Phone className="h-6 w-6" />
                      (41) 99745-2053
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Main Services */}
          <section className="py-20 bg-background">
            <div className="container">
              <div className="text-center mb-16">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  Nossos Serviços de Montagem
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Do móvel novo que chegou até a mudança completa, cuidamos de tudo para você.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {services.map((service, index) => (
                  <div key={index} className="bg-card rounded-2xl p-8 border border-border/50 shadow-card hover:shadow-lg transition-shadow">
                    <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mb-6">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Detailed Services List */}
          <section className="py-20 bg-muted/50">
            <div className="container">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  Tipos de Móveis que Montamos
                </h2>
                <p className="text-muted-foreground text-lg">
                  Lista completa de móveis que montamos e desmontamos
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
                {detailedServices.map((service, index) => (
                  <div key={index} className="flex items-center gap-3 bg-card rounded-xl p-4 border border-border/50">
                    <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground text-sm font-medium">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Brands */}
          <section className="py-20 bg-background">
            <div className="container">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  Montamos Móveis de Todas as Lojas
                </h2>
                <p className="text-muted-foreground text-lg">
                  Trabalhamos com móveis de qualquer loja ou fabricante
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                {brands.map((brand, index) => (
                  <div
                    key={index}
                    className={`px-6 py-3 rounded-full border ${
                      brand.popular
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-border/50"
                    } font-medium`}
                  >
                    {brand.name}
                  </div>
                ))}
              </div>
              <p className="text-center text-muted-foreground mt-8">
                E qualquer outra loja ou marca de móveis!
              </p>
            </div>
          </section>

          {/* Benefits */}
          <section className="py-20 bg-muted/50">
            <div className="container">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  Por Que Nos Escolher?
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {benefits.map((benefit, index) => (
                  <div key={index} className="bg-card rounded-2xl p-6 text-center shadow-card border border-border/50">
                    <div className="w-14 h-14 mx-auto mb-4 bg-secondary/20 rounded-xl flex items-center justify-center">
                      <benefit.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-20 bg-background">
            <div className="container">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  Dúvidas Frequentes
                </h2>
                <p className="text-muted-foreground text-lg">
                  Respostas para as perguntas mais comuns sobre montagem de móveis
                </p>
              </div>
              <div className="max-w-3xl mx-auto space-y-6">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-card rounded-xl p-6 border border-border/50">
                    <h3 className="font-semibold text-foreground text-lg mb-3">{item.question}</h3>
                    <p className="text-muted-foreground">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Related Links */}
          <section className="py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-5xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Atendemos em Curitiba e Região
                </h2>
                
                {/* Cidades */}
                <h3 className="font-display text-lg font-semibold text-center mb-4 text-primary">Por Cidade</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                  <a href="/montagem-moveis-curitiba" className="bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Curitiba</span>
                  </a>
                  <a href="/montagem-moveis-sao-jose-dos-pinhais" className="bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">São José</span>
                  </a>
                  <a href="/montagem-moveis-pinhais" className="bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Pinhais</span>
                  </a>
                  <a href="/montagem-moveis-colombo" className="bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Colombo</span>
                  </a>
                  <a href="/montagem-moveis-araucaria" className="bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Araucária</span>
                  </a>
                  <a href="/montagem-moveis-campo-largo" className="bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Campo Largo</span>
                  </a>
                </div>
                
                {/* Bairros de Curitiba */}
                <h3 className="font-display text-lg font-semibold text-center mb-4 text-primary">Bairros de Curitiba</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 mb-8">
                  <a href="/montagem-moveis-centro-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Centro</span>
                  </a>
                  <a href="/montagem-moveis-batel-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Batel</span>
                  </a>
                  <a href="/montagem-moveis-agua-verde-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Água Verde</span>
                  </a>
                  <a href="/montagem-moveis-portao-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Portão</span>
                  </a>
                  <a href="/montagem-moveis-santa-felicidade-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Santa Felicidade</span>
                  </a>
                  <a href="/montagem-moveis-boqueirao-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Boqueirão</span>
                  </a>
                  <a href="/montagem-moveis-xaxim-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Xaxim</span>
                  </a>
                  <a href="/montagem-moveis-cajuru-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Cajuru</span>
                  </a>
                  <a href="/montagem-moveis-boa-vista-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Boa Vista</span>
                  </a>
                  <a href="/montagem-moveis-bacacheri-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Bacacheri</span>
                  </a>
                  <a href="/montagem-moveis-novo-mundo-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Novo Mundo</span>
                  </a>
                  <a href="/montagem-moveis-pinheirinho-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Pinheirinho</span>
                  </a>
                  <a href="/montagem-moveis-capao-raso-curitiba" className="bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground text-sm">Capão Raso</span>
                  </a>
                </div>

                {/* Outros Serviços */}
                <h3 className="font-display text-lg font-semibold text-center mb-4 text-primary">Outros Serviços</h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <a href="/assistencia-tecnica" className="bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Assistência Técnica</span>
                  </a>
                  <a href="/informatica" className="bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Informática</span>
                  </a>
                  <a href="/eletrica" className="bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Elétrica</span>
                  </a>
                  <a href="/hidraulica" className="bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center">
                    <span className="text-foreground font-medium">Hidráulica</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-20 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
                Móvel chegou? A gente monta!
              </h2>
              <p className="text-secondary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
                Orçamento grátis pelo WhatsApp. Envie fotos do móvel e receba o valor em minutos.
              </p>
              <a
                href="https://wa.me/5541997452053?text=Olá! Preciso de montagem de móveis. Posso enviar fotos?"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="default" size="xl" className="gap-3 text-lg">
                  <MessageCircle className="h-6 w-6" />
                  Enviar Fotos do Móvel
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

export default MontagemMoveis;
