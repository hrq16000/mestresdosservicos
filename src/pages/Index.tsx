import { Helmet } from "react-helmet-async";
import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScarcityBanner from "@/components/ScarcityBanner";
import TrustBadges from "@/components/TrustBadges";
import NearYouBanner from "@/components/NearYouBanner";
import HomeServicesQuickCTA from "@/components/HomeServicesQuickCTA";
import CityQuickChips from "@/components/CityQuickChips";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import HomeSymptomsBlock from "@/components/HomeSymptomsBlock";
import TrustStrip from "@/components/TrustStrip";
import InternalLinkHub from "@/components/InternalLinkHub";

// Below-the-fold: lazy-loaded to improve LCP/INP
const ClientTypes = lazy(() => import("@/components/ClientTypes"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const WhyChooseUs = lazy(() => import("@/components/WhyChooseUs"));
const HomeFAQ = lazy(() => import("@/components/HomeFAQ"));
const PriceSection = lazy(() => import("@/components/PriceSection"));
const LocationsSection = lazy(() => import("@/components/LocationsSection"));
const TopServicesByCitySection = lazy(() => import("@/components/TopServicesByCitySection"));
const SocialProofNotifications = lazy(() => import("@/components/SocialProofNotifications"));
const ExitIntentPopup = lazy(() => import("@/components/ExitIntentPopup"));

const Index = () => {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.mestredosservicos.com.br/#organization",
    "name": "Mestre dos Serviços",
    "description": "Assistência técnica, reparos rápidos e projetos completos. Elétrica, hidráulica, pintura, TI, CFTV e conserto de eletrodomésticos em Curitiba e região.",
    "url": "https://www.mestredosservicos.com.br",
    "telephone": "+5541997452053",
    "priceRange": "$$",
    "image": "https://www.mestredosservicos.com.br/logo.jpg",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Curitiba",
      "addressRegion": "PR",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-25.4284",
      "longitude": "-49.2733"
    },
    "areaServed": [
      { "@type": "City", "name": "Curitiba" },
      { "@type": "City", "name": "São José dos Pinhais" },
      { "@type": "City", "name": "Pinhais" },
      { "@type": "City", "name": "Colombo" },
      { "@type": "City", "name": "Araucária" },
      { "@type": "City", "name": "Campo Largo" }
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "12:00"
      }
    ],
    "sameAs": [
      "https://wa.me/5541997452053"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "500"
    }
  };

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Serviços Mestre dos Serviços",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "Service",
          "name": "Eletricista Profissional",
          "description": "Instalações, reparos e manutenção elétrica residencial e comercial",
          "provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
          "areaServed": "Curitiba e Região Metropolitana",
          "url": "https://www.mestredosservicos.com.br/eletrica"
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "Service",
          "name": "Encanador / Hidráulica",
          "description": "Reparos hidráulicos, desentupimentos e instalações",
          "provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
          "areaServed": "Curitiba e Região Metropolitana",
          "url": "https://www.mestredosservicos.com.br/hidraulica"
        }
      },
      {
        "@type": "ListItem",
        "position": 3,
        "item": {
          "@type": "Service",
          "name": "Pintura Residencial e Comercial",
          "description": "Pintura interna e externa, textura e acabamentos",
          "provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
          "areaServed": "Curitiba e Região Metropolitana",
          "url": "https://www.mestredosservicos.com.br/pintura"
        }
      },
      {
        "@type": "ListItem",
        "position": 4,
        "item": {
          "@type": "Service",
          "name": "Marido de Aluguel",
          "description": "Serviços rápidos de manutenção e pequenos reparos",
          "provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
          "areaServed": "Curitiba e Região Metropolitana",
          "url": "https://www.mestredosservicos.com.br/marido-de-aluguel",
          "offers": {
            "@type": "Offer",
            "price": "99.99",
            "priceCurrency": "BRL",
            "description": "A partir de R$ 99,99 por até 30 minutos"
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 5,
        "item": {
          "@type": "Service",
          "name": "Assistência Técnica",
          "description": "Conserto de geladeira, máquina de lavar, TV, ar-condicionado e eletrodomésticos",
          "provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
          "areaServed": "Curitiba e Região Metropolitana",
          "url": "https://www.mestredosservicos.com.br/assistencia-tecnica"
        }
      },
      {
        "@type": "ListItem",
        "position": 6,
        "item": {
          "@type": "Service",
          "name": "Informática e TI",
          "description": "Manutenção de computadores, redes e suporte técnico",
          "provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
          "areaServed": "Curitiba e Região Metropolitana",
          "url": "https://www.mestredosservicos.com.br/informatica"
        }
      },
      {
        "@type": "ListItem",
        "position": 7,
        "item": {
          "@type": "Service",
          "name": "CFTV e Segurança Eletrônica",
          "description": "Instalação e manutenção de câmeras de segurança e sistemas de monitoramento",
          "provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
          "areaServed": "Curitiba e Região Metropolitana",
          "url": "https://www.mestredosservicos.com.br/cftv"
        }
      },
      {
        "@type": "ListItem",
        "position": 8,
        "item": {
          "@type": "Service",
          "name": "Montagem de Móveis",
          "description": "Montagem e desmontagem de móveis residenciais e comerciais",
          "provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
          "areaServed": "Curitiba e Região Metropolitana",
          "url": "https://www.mestredosservicos.com.br/montagem-moveis"
        }
      }
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Mestre dos Serviços",
    "url": "https://www.mestredosservicos.com.br",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.mestredosservicos.com.br/?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <Helmet>
        <title>Mestre dos Serviços | Reparos em Curitiba e Região</title>
        <meta
          name="description"
          content="Elétrica, hidráulica, pintura, TI, CFTV e conserto de eletrodomésticos em Curitiba e região. A partir de R$ 99,99. WhatsApp (41) 99745-2053."
        />
        <meta name="keywords" content="marido de aluguel, assistência técnica, eletricista, encanador, pintor, conserto geladeira, curitiba, são josé dos pinhais" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br" />
        
        {/* Schema.org JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(servicesSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <Hero />
          <section className="py-6 bg-background" aria-label="Provas de confiança">
            <div className="container max-w-4xl">
              <TrustStrip />
            </div>
          </section>
          <NearYouBanner />
          <HomeSymptomsBlock />
          <HomeServicesQuickCTA />
          <CityQuickChips />
          <ScarcityBanner />
          <TrustBadges />
          <ServicesSection />
          <Suspense fallback={<div className="h-32" aria-hidden />}>
            <ClientTypes />
            <Testimonials />
            <WhyChooseUs />
            <HomeFAQ />
            <PriceSection />
            <LocationsSection />
            <TopServicesByCitySection />
          </Suspense>
          <InternalLinkHub title="Continue por aqui" />
        </main>
        <Footer />
        <WhatsAppFloat />
        <MobileStickyCTA />
        <Suspense fallback={null}>
          <SocialProofNotifications />
          <ExitIntentPopup />
        </Suspense>
      </div>
    </>
  );
};

export default Index;
