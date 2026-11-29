import { Helmet } from "@/lib/helmet-compat";
import { Laptop, Smartphone, Cpu, ChevronRight, MessageCircle, Phone, CheckCircle2, Wrench, Shield, Truck } from "lucide-react";
import { Link } from "@/lib/router-compat";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import { Button } from "./ui/button";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import MidPriceCTA from "./MidPriceCTA";
import LocalServiceGallery from "./LocalServiceGallery";
import { getLocalFaqs, buildLocalFaqSchema } from "@/data/localFaqs";

interface PremiumRepairPageTemplateProps {
  city: string;
  citySlug: string;
  type: "macbook" | "iphone" | "placa-de-video";
}

const typeConfig = {
  macbook: {
    title: "Reparo MacBook",
    icon: Laptop,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    services: [
      "MacBook não liga / sem vídeo / não carrega",
      "Reparo em placa lógica",
      "Troca de teclado, bateria, tela e conectores",
      "Recuperação de dados",
      "Atualização de SSD e memória",
      "Limpeza e manutenção preventiva"
    ],
    description: "Especialistas em reparo avançado de MacBook. Diagnóstico técnico profissional e reparo em placa lógica com microsolda.",
    keywords: "reparo macbook, conserto macbook, macbook não liga, placa lógica macbook"
  },
  iphone: {
    title: "Reparo iPhone",
    icon: Smartphone,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    services: [
      "Troca de tela, bateria e conectores",
      "iPhone que não liga ou reinicia",
      "Reparo avançado em placa (microsolda)",
      "Recuperação de dados",
      "Troca de câmera e alto-falante",
      "Problemas com Touch ID / Face ID"
    ],
    description: "Do básico ao avançado. Reparo de iPhone com peças de qualidade e garantia. Microsolda para casos complexos.",
    keywords: "reparo iphone, conserto iphone, tela iphone, bateria iphone, iphone não liga"
  },
  "placa-de-video": {
    title: "Reparo Placa de Vídeo",
    icon: Cpu,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    services: [
      "GPU sem vídeo, artefatos, aquecimento",
      "Reparo em chipset, memória e VRM",
      "Reballing e reflow profissional",
      "Troca de pasta térmica e thermal pads",
      "Diagnóstico completo antes da entrega",
      "Teste de stress após reparo"
    ],
    description: "Reparo eletrônico de verdade em placas de vídeo. Não é gambiarra - é diagnóstico técnico + reparo profissional.",
    keywords: "reparo placa de vídeo, conserto gpu, placa de vídeo artefato, gpu não funciona"
  }
};

const PremiumRepairPageTemplate = ({ city, citySlug, type }: PremiumRepairPageTemplateProps) => {
  const config = typeConfig[type];
  const Icon = config.icon;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${config.title} em ${city}`,
    "description": config.description,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": city,
        "addressRegion": "PR",
        "addressCountry": "BR"
      }
    },
    "areaServed": {
      "@type": "City",
      "name": city
    },
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "priceCurrency": "BRL"
      }
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://www.mestredosservicos.com.br"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Assistência Premium",
        "item": "https://www.mestredosservicos.com.br/assistencia-premium"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": `${config.title} ${city}`,
        "item": `https://www.mestredosservicos.com.br/reparo-${type}-${citySlug}`
      }
    ]
  };

  const faqs = getLocalFaqs({ city, service: config.title });

  return (
    <>
      <Helmet>
        <title>{config.title} {city} | Reparo Especializado | Mestre dos Serviços</title>
        <meta name="description" content={`${config.title} em ${city}. ${config.description} Orçamento grátis. WhatsApp`} />
        <link rel="canonical" href={`https://www.mestredosservicos.com.br/reparo-${type}-${citySlug}`} />
        <meta name="keywords" content={`${config.keywords}, ${city.toLowerCase()}`} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(buildLocalFaqSchema(faqs))}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="premium-repair-hero bg-hero py-16 md:py-24">
            <div className="container">
              <nav className="flex items-center gap-2 text-sm text-primary-foreground/60 mb-8">
                <Link to="/" className="hover:text-secondary">Início</Link>
                <ChevronRight className="h-4 w-4" />
                <Link to="/assistencia-premium" className="hover:text-secondary">Assistência Premium</Link>
                <ChevronRight className="h-4 w-4" />
                <span className="text-secondary">{config.title} {city}</span>
              </nav>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className={`inline-flex items-center gap-2 ${config.bgColor} px-4 py-2 rounded-full mb-6`}>
                    <Icon className={`h-5 w-5 ${config.color}`} />
                    <span className={`font-semibold ${config.color}`}>Assistência Premium</span>
                  </div>
                  
                  <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                    {config.title} em {city}
                  </h1>
                  
                  <p className="text-xl text-primary-foreground/80 mb-6">
                    {config.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <WhatsAppCTAButton
                      defaultService={config.title}
                      defaultCity={city}
                      placement="hero"
                      variant="hero"
                      size="xl"
                      noticeClassName="text-primary-foreground/70"
                    />
                  </div>
                </div>

                <div className="hidden lg:flex justify-center">
                  <div className={`w-64 h-64 ${config.bgColor} rounded-3xl flex items-center justify-center`}>
                    <Icon className={`h-32 w-32 ${config.color}`} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Serviços */}
          <section className="py-16 bg-background">
            <div className="container">
              <h2 className="font-display text-3xl font-bold text-center mb-12">
                Serviços de {config.title}
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {config.services.map((service, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-card border border-border/50 rounded-xl">
                    <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Diferenciais */}
          <section className="py-16 bg-muted/30">
            <div className="container">
              <h2 className="font-display text-3xl font-bold text-center mb-12">
                Diferenciais Premium
              </h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Wrench className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Diagnóstico Técnico</h3>
                  <p className="text-muted-foreground">Análise completa do equipamento com equipamentos profissionais</p>
                </div>
                
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Garantia no Serviço</h3>
                  <p className="text-muted-foreground">Todos os reparos com garantia de até 90 dias</p>
                </div>
                
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Truck className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Coleta em Domicílio</h3>
                  <p className="text-muted-foreground">Buscamos seu equipamento na sua casa em {city}</p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA padrão de meio de página */}
          <MidPriceCTA service={config.title} city={city} />

          {/* CTA Final */}
          <section className="py-16 bg-primary">
            <div className="container text-center">
              <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">
                Precisa de {config.title}?
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Entre em contato agora e receba um orçamento gratuito. Atendemos em toda {city} e região.
              </p>
              <div className="flex justify-center">
                <WhatsAppCTAButton
                  defaultService={config.title}
                  defaultCity={city}
                  placement="final"
                  variant="hero"
                  size="xl"
                  noticeClassName="text-primary-foreground/70"
                />
              </div>
            </div>
          </section>
          <LocalServiceGallery city={city} count={4} />
          <section id="faq" className="py-16 bg-background scroll-mt-20" aria-labelledby="faq-heading">
            <div className="container max-w-3xl">
              <h2 id="faq-heading" className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                Perguntas frequentes — {config.title} em {city}
              </h2>
              <div className="space-y-3">
                {faqs.map((f) => (
                  <details key={f.q} className="group rounded-xl border border-border/60 bg-card p-4">
                    <summary className="cursor-pointer font-semibold text-foreground flex justify-between items-center">
                      {f.q}
                      <span className="text-primary transition-transform group-open:rotate-180">⌄</span>
                    </summary>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default PremiumRepairPageTemplate;
