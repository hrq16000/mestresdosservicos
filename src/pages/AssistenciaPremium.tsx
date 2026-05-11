import { Helmet } from "react-helmet-async";
import { Laptop, Smartphone, MonitorSpeaker, Gamepad2, Cpu, MessageCircle, Phone, Check, Zap, Shield, Clock, Award, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PrecisoTecnicoBanner from "@/components/PrecisoTecnicoBanner";

const AssistenciaPremium = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Assistência Premium - MacBook, iPhone e Placa de Vídeo",
    "description": "Reparo avançado em placa para MacBook, iPhone e placas de vídeo. Microsolda, diagnóstico técnico profissional e garantia no serviço.",
    "url": "https://mestredosservicos.com.br/assistencia-premium",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053",
      "address": {
        "@type": "PostalAddress",
        "addressRegion": "PR",
        "addressCountry": "BR"
      }
    },
    "areaServed": {
      "@type": "Place",
      "name": "Curitiba e Região Metropolitana"
    },
    "serviceType": ["Reparo MacBook", "Reparo iPhone", "Reparo Placa de Vídeo", "Microsolda"]
  };

  const services = [
    {
      icon: Laptop,
      title: "MacBook (Especialistas)",
      items: [
        "Não liga / sem vídeo / não carrega",
        "Reparo em placa lógica",
        "Troca de teclado, bateria, tela e conectores",
        "Recuperação de dados",
        "Atualização de SSD e memória"
      ]
    },
    {
      icon: Smartphone,
      title: "iPhone (Do básico ao avançado)",
      items: [
        "Tela, bateria e conectores",
        "iPhone que não liga ou reinicia",
        "Reparo avançado em placa (microsolda)",
        "Face ID e Touch ID",
        "Recuperação de dados"
      ]
    },
    {
      icon: MonitorSpeaker,
      title: "Placa de Vídeo (Reparo real)",
      items: [
        "Sem vídeo, artefatos, aquecimento",
        "Reparo em chipset, memória e VRM",
        "Testes completos antes da entrega",
        "Reballing profissional",
        "Atualização de pasta térmica"
      ]
    },
    {
      icon: Gamepad2,
      title: "Videogames",
      items: [
        "PlayStation e Xbox",
        "Nintendo Switch",
        "Não liga / sem vídeo",
        "Reparo em placa",
        "Troca de componentes"
      ]
    }
  ];

  const diferenciais = [
    { icon: Zap, title: "Diagnóstico Técnico Detalhado", desc: "Análise profunda do problema" },
    { icon: Cpu, title: "Equipamentos Profissionais", desc: "Ferramentas de microsolda avançadas" },
    { icon: Shield, title: "Transparência Total", desc: "Orçamento claro e sem surpresas" },
    { icon: Award, title: "Garantia no Serviço", desc: "Qualidade garantida" },
    { icon: Clock, title: "Atendimento Rápido", desc: "Sem enrolação" },
    { icon: Truck, title: "Coleta em Domicílio", desc: "Buscamos seu equipamento" },
  ];

  const whatsappMessage = encodeURIComponent("Olá! Preciso de assistência premium para meu equipamento.");

  return (
    <>
      <Helmet>
        <title>Assistência Premium MacBook iPhone Placa de Vídeo Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Reparo avançado em placa para MacBook, iPhone e placas de vídeo em Curitiba. Microsolda profissional, diagnóstico técnico e garantia. Orçamento grátis!" />
        <link rel="canonical" href="https://mestredosservicos.com.br/assistencia-premium" />
        <meta name="keywords" content="reparo macbook curitiba, conserto iphone curitiba, reparo placa de vídeo, microsolda curitiba, assistência apple curitiba" />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container pt-6">
            <PrecisoTecnicoBanner variant="default" />
          </div>
          {/* Hero */}
          <section className="bg-gradient-to-br from-primary via-primary/90 to-primary/80 py-16 md:py-24">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <Zap className="h-4 w-4" />
                  REPARO AVANÇADO EM PLACA | NÃO É GAMBIARRA
                </div>
                <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
                  🔥 Assistência Premium
                </h1>
                <p className="text-secondary text-xl md:text-2xl font-semibold mb-2">
                  MacBook • iPhone • Placa de Vídeo
                </p>
                <p className="text-primary-foreground/80 text-lg mb-4">
                  Seu equipamento deu problema e ninguém resolveu?<br />
                  Aqui é diagnóstico real + reparo técnico profissional.
                </p>
                <div className="bg-primary-foreground/10 rounded-xl p-4 mb-8 max-w-xl mx-auto">
                  <p className="text-secondary font-bold text-lg">✅ ORÇAMENTO GRATUITO</p>
                  <p className="text-primary-foreground/70 text-sm mt-1">
                    Preços e prazos só após análise do equipamento.<br />
                    Em caso de desistência é cobrado R$ 100.
                  </p>
                </div>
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
                  <Link to="/assistencia-tecnica" itemProp="item" className="hover:text-primary">
                    <span itemProp="name">Assistência Técnica</span>
                  </Link>
                  <meta itemProp="position" content="2" />
                </li>
                <span>/</span>
                <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                  <span itemProp="name">Assistência Premium</span>
                  <meta itemProp="position" content="3" />
                </li>
              </ol>
            </div>
          </nav>

          {/* Services Grid */}
          <section className="py-16 bg-background">
            <div className="container">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
                Especialistas em Reparo Eletrônico
              </h2>
              <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                📺 TV • 📱 Celular / iPhone • 🎮 Videogame • 💻 Notebook / MacBook • 🖥️ Computadores & Placas
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {services.map((service, index) => (
                  <div key={index} className="bg-card rounded-2xl p-6 border border-border/50 shadow-card">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
                        <service.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-foreground">{service.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {service.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* General Services */}
          <section className="py-16 bg-muted/50">
            <div className="container">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                Serviços Oferecidos
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {[
                  "Reparo em placa",
                  "Troca de componentes",
                  "Manutenção preventiva",
                  "Diagnóstico técnico",
                  "Microsolda",
                  "Reballing",
                  "Recuperação de dados",
                  "Coleta em domicílio"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 bg-card rounded-xl p-4 border border-border/50">
                    <Check className="h-5 w-5 text-secondary flex-shrink-0" />
                    <span className="text-sm text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Diferenciais */}
          <section className="py-16 bg-background">
            <div className="container">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
                🧠 Diferenciais Premium
              </h2>
              <p className="text-muted-foreground text-center mb-12">
                Por que escolher a Mestre dos Serviços?
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {diferenciais.map((diff, index) => (
                  <div key={index} className="text-center">
                    <div className="w-14 h-14 mx-auto mb-3 bg-secondary/20 rounded-2xl flex items-center justify-center">
                      <diff.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{diff.title}</h3>
                    <p className="text-sm text-muted-foreground">{diff.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Coleta em Domicílio */}
          <section className="py-12 bg-primary/10">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <Truck className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h2 className="font-display text-2xl font-bold mb-2">
                  🚀 Coleta em Domicílio
                </h2>
                <p className="text-muted-foreground mb-6">
                  Buscamos seu equipamento na sua casa! Só avisar pelo WhatsApp.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Equipamento com problema?
              </h2>
              <p className="text-secondary-foreground/80 mb-2">
                🔥 Descreva o defeito para agilizar o atendimento
              </p>
              <p className="text-secondary-foreground/60 text-sm mb-6">
                Orçamento gratuito • Coleta em domicílio disponível
              </p>
              <a
                href={`https://wa.me/5541997452053?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="default" size="xl" className="gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Chamar no WhatsApp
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

export default AssistenciaPremium;
