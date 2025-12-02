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
        <title>Mestre dos Serviços | Marido de Aluguel em Curitiba e Região</title>
        <meta
          name="description"
          content="Serviços profissionais de elétrica, hidráulica, pintura, marido de aluguel, TI e segurança em Curitiba, São José dos Pinhais e região. A partir de R$ 99,99. Ligue: (41) 9745-2053"
        />
        <meta name="keywords" content="marido de aluguel, eletricista, encanador, pintor, curitiba, são josé dos pinhais, pinhais" />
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
