import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import PriceSection from "@/components/PriceSection";
import LocationsSection from "@/components/LocationsSection";
import ClientTypes from "@/components/ClientTypes";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Mestre dos Serviços | Soluções Completas para Residências, Empresas e Condomínios</title>
        <meta
          name="description"
          content="Assistência técnica, reparos rápidos e projetos completos. Elétrica, hidráulica, pintura, TI, CFTV e conserto de eletrodomésticos em Curitiba e região. A partir de R$ 99,99. WhatsApp: (41) 99745-2053"
        />
        <meta name="keywords" content="marido de aluguel, assistência técnica, eletricista, encanador, pintor, conserto geladeira, curitiba, são josé dos pinhais" />
        <link rel="canonical" href="https://mestredosservicos.com.br" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <ServicesSection />
          <ClientTypes />
          <WhyChooseUs />
          <PriceSection />
          <LocationsSection />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Index;
