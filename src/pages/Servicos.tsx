import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ServicesSection from "@/components/ServicesSection";
import PriceSection from "@/components/PriceSection";
import { Accessibility, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Servicos = () => {
  const acessibilidade = [
    "Instalação de barras de apoio",
    "Vasos sanitários adaptados",
    "Adaptações de banheiro",
    "Ambientes para mobilidade reduzida",
    "Execução dentro das normas NBR 9050",
  ];

  return (
    <>
      <Helmet>
        <title>Todos os Serviços | Mestre dos Serviços Curitiba</title>
        <meta
          name="description"
          content="Conheça todos os serviços oferecidos pela Mestre dos Serviços em Curitiba e região. Elétrica, hidráulica, pintura, marido de aluguel, TI e segurança."
        />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16">
            <div className="container text-center">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                Nossos Serviços
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
                Tudo que você precisa para sua casa ou empresa em um só lugar. 
                Profissionais qualificados e atendimento de excelência.
              </p>
            </div>
          </section>

          <ServicesSection />

          {/* Acessibilidade */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-4 mb-8 justify-center">
                  <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center">
                    <Accessibility className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                      Acessibilidade (NBR 9050)
                    </h2>
                    <p className="text-muted-foreground">Adaptações para pessoas com mobilidade reduzida</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {acessibilidade.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50"
                    >
                      <div className="w-2 h-2 bg-secondary rounded-full flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="text-center">
                  <a
                    href="https://wa.me/5541974752053?text=Olá! Preciso de adaptações de acessibilidade."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" size="lg" className="gap-2">
                      <MessageCircle className="h-5 w-5" />
                      Solicitar Orçamento de Acessibilidade
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <PriceSection />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Servicos;
